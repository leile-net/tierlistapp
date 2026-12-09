console.log("svgexport.js")
// uses the global `ctierlist` from tierlisteditorinit.js
// the layout copies the app's css: main.css (fonts, windows, .btn) and tierlisteditor.css (.tierscontainer grid)

const SVG_NS = "http://www.w3.org/2000/svg"
const SVG_FONT = "'Times New Roman', Times, serif"
const LINE_H = 18.4 //normal line height of 16px Times New Roman

function svgEl(name, attrs, text){
    const e = document.createElementNS(SVG_NS, name)
    for (const key in (attrs || {})){
        e.setAttribute(key, attrs[key])
    }
    if (text !== undefined){
        e.textContent = text //textContent escapes special characters for us
    }
    return e
}

//measuring text so wrapping and box sizes match what the browser does in the app
const measurecontext = document.createElement("canvas").getContext("2d")
function textwidth(text){
    measurecontext.font = "16px " + SVG_FONT
    return measurecontext.measureText(text).width
}

function wraptext(text, maxwidth){
    const lines = []
    let line = ""
    text.split(/\s+/).filter(Boolean).forEach(word => {
        const test = line ? line + " " + word : word
        if (line && textwidth(test) > maxwidth){
            lines.push(line)
            line = word
        } else {
            line = test
        }
    })
    lines.push(line)
    return lines
}

//turns an image url into a data url so the svg is self contained.
//if the site blocks the request (CORS), falls back to linking the original url
const imagecache = new Map()
function imagetodataurl(url){
    if (!imagecache.has(url)){
        imagecache.set(url,
            fetch(url)
                .then(res => {
                    if (!res.ok) throw new Error("bad response")
                    return res.blob()
                })
                .then(blob => new Promise((resolve, reject) => {
                    const reader = new FileReader()
                    reader.onload = () => resolve(reader.result)
                    reader.onerror = reject
                    reader.readAsDataURL(blob)
                }))
                .catch(() => url)
        )
    }
    return imagecache.get(url)
}

function imagesize(src){
    return new Promise(resolve => {
        const img = new Image()
        img.onload = () => resolve({w: img.naturalWidth || 100, h: img.naturalHeight || 100})
        img.onerror = () => resolve({w: 100, h: 100})
        img.src = src
    })
}

//size of one item box: img (max 100x100, never upscaled) + name in a <p> (16px margins) + 5px padding + 1px border
function itembox(item, size, availwidth){
    const scale = Math.min(1, 100 / size.w, 100 / size.h)
    const imgw = size.w * scale
    const imgh = size.h * scale
    const lines = wraptext(item.name, availwidth - 16)
    const textw = Math.max.apply(null, lines.map(line => textwidth(line)))
    const innerw = Math.max(imgw, textw)
    return {
        item: item, imgw: imgw, imgh: imgh, lines: lines, innerw: innerw,
        w: innerw + 12,
        h: imgh + 4 + 16 + lines.length * LINE_H + 16 + 12
    }
}

//inline-block items wrapping like they do inside .tiercontentdiv (2px margin on every item)
function flowitems(boxes, availwidth){
    const lines = []
    let line = {boxes: [], w: 0, h: 0}
    boxes.forEach(box => {
        if (line.boxes.length > 0 && line.w + box.w + 4 > availwidth){
            lines.push(line)
            line = {boxes: [], w: 0, h: 0}
        }
        line.boxes.push(box)
        line.w += box.w + 4
        line.h = Math.max(line.h, box.h + 4)
    })
    if (line.boxes.length > 0) lines.push(line)
    return lines
}

function drawitem(svg, box, x, y, src){
    const item = box.item
    const g = svgEl("g", {"class": "item", "data-name": item.name, "data-comments": item.comments || ""})
    g.append(svgEl("title", {}, item.name))
    g.append(svgEl("rect", {x: x + 0.5, y: y + 0.5, width: box.w - 1, height: box.h - 1, fill: "#ffffff", stroke: "#000000", "stroke-width": 1}))
    g.append(svgEl("image", {x: x + 6, y: y + 6, width: box.imgw, height: box.imgh, href: src}))
    const texttop = y + 6 + box.imgh + 4 + 16
    box.lines.forEach((line, i) => {
        g.append(svgEl("text", {
            x: x + 6 + box.innerw / 2, y: texttop + 14.5 + i * LINE_H,
            "text-anchor": "middle", "font-size": 16, fill: "#000000"
        }, line))
    })
    svg.append(g)
}

//this function is copied into the svg file as its script, so it must not use anything from the app.
//click (or right click) an item to open its comments in a window styled like the app's #commentswindow
function svginteractivity(){
    var svgns = "http://www.w3.org/2000/svg"
    var root = document.documentElement
    var pagew = root.viewBox.baseVal.width
    var pageh = root.viewBox.baseVal.height
    var lh = 18.4
    var selected = null
    var popup = null

    function el(name, attrs, text){
        var e = document.createElementNS(svgns, name)
        for (var key in attrs) e.setAttribute(key, attrs[key])
        if (text !== undefined) e.textContent = text
        return e
    }

    function closepopup(){
        if (popup){
            root.removeChild(popup)
            popup = null
        }
        if (selected){
            selected.classList.remove("selected")
            selected = null
        }
    }

    function wrap(text, maxwidth, probe){
        var lines = []
        var line = ""
        text.split(/\s+/).forEach(function(word){
            var test = line ? line + " " + word : word
            probe.textContent = test
            if (line && probe.getComputedTextLength() > maxwidth){
                lines.push(line)
                line = word
            } else {
                line = test
            }
        })
        if (line) lines.push(line)
        return lines
    }

    function openpopup(g){
        closepopup()
        selected = g
        g.classList.add("selected")

        var box = g.getBBox()
        var pw = Math.min(420, pagew - 20)
        popup = el("g", {})
        var probe = el("text", {"font-size": 16, visibility: "hidden"})
        popup.appendChild(probe)
        root.appendChild(popup)

        var name = g.getAttribute("data-name")
        if (name.length > 38) name = name.slice(0, 37) + "…"
        var comments = g.getAttribute("data-comments") || ""
        var lines = comments ? wrap(comments, pw - 38, probe) : []
        probe.textContent = "close"
        var btnw = probe.getComputedTextLength() + 8
        popup.removeChild(probe)

        var ph = 19 + 21 + lh + lines.length * lh + lh + 36.4 + 19
        var x0 = Math.max(10, Math.min(box.x, pagew - pw - 10))
        var y0 = box.y + box.height + 8
        if (y0 + ph > pageh - 10) y0 = Math.max(10, box.y - ph - 8)

        //4px double black border on lightyellow
        popup.appendChild(el("rect", {x: x0, y: y0, width: pw, height: ph, fill: "#000000"}))
        popup.appendChild(el("rect", {x: x0 + 1.33, y: y0 + 1.33, width: pw - 2.66, height: ph - 2.66, fill: "#ffffe0"}))
        popup.appendChild(el("rect", {x: x0 + 2.67, y: y0 + 2.67, width: pw - 5.34, height: ph - 5.34, fill: "#000000"}))
        popup.appendChild(el("rect", {x: x0 + 4, y: y0 + 4, width: pw - 8, height: ph - 8, fill: "#ffffe0"}))

        popup.appendChild(el("text", {x: x0 + 19, y: y0 + 35, "font-size": 18, "font-weight": "bold", fill: "#000000"}, name))
        lines.forEach(function(line, i){
            popup.appendChild(el("text", {x: x0 + 19, y: y0 + 19 + 21 + lh + 14.5 + i * lh, "font-size": 16, fill: "#000000"}, line))
        })

        var btntop = y0 + 19 + 21 + lh + lines.length * lh + lh + 5
        var btn = el("g", {"class": "btn"})
        btn.appendChild(el("rect", {x: x0 + 24, y: btntop, width: btnw, height: 26.4, rx: 3, fill: "#ffffff", stroke: "#000000", "stroke-width": 1}))
        btn.appendChild(el("text", {x: x0 + 28, y: btntop + 18.5, "font-size": 16, fill: "#000000"}, "close"))
        btn.addEventListener("click", function(e){
            e.stopPropagation()
            closepopup()
        })
        popup.appendChild(btn)
    }

    document.querySelectorAll(".item").forEach(function(g){
        g.addEventListener("click", function(){
            if (selected === g) closepopup()
            else openpopup(g)
        })
        g.addEventListener("contextmenu", function(e){
            e.preventDefault()
            openpopup(g)
        })
    })
}

async function buildtierlistsvg(){
    const pagew = 1000
    const margin = 8 //body margin
    const border = 3 //.tierscontainer border-style: solid (medium)
    const containerw = pagew - margin * 2
    const innerw = containerw - border * 2
    const labelw = innerw * 0.25 //grid-template-columns: 25% 75%
    const contentw = innerw * 0.75
    const contentavail = contentw - 20 //10px padding each side
    const tiersstart = 56

    const sources = new Map()
    const sizes = new Map()
    await Promise.all(ctierlist.items.map(async item => {
        const src = await imagetodataurl(item.img)
        sources.set(item.id, src)
        sizes.set(item.id, await imagesize(src))
    }))

    const rows = ctierlist.tiers.map(tier => {
        const items = tier.items.map(id => ctierlist.items.find(item => item.id === id)).filter(Boolean)
        const lines = flowitems(items.map(item => itembox(item, sizes.get(item.id), contentavail)), contentavail)
        const labellines = wraptext(tier.tiername, labelw - 20)
        const contentheight = 20 + lines.reduce((sum, line) => sum + line.h, 0)
        const labelheight = 20 + labellines.length * LINE_H
        return {tier: tier, lines: lines, labellines: labellines, height: Math.max(contentheight, labelheight)}
    })

    //items not placed in a tier yet: the app shows them in a 4 column grid (.itemscontainer) under the tiers
    const unranked = ctierlist.items.filter(item => item.tierid === -1).map(item => itembox(item, sizes.get(item.id), containerw - 40 - 4))
    const colwidths = [0, 0, 0, 0]
    const rowheights = []
    unranked.forEach((box, i) => {
        const c = i % 4
        const r = Math.floor(i / 4)
        colwidths[c] = Math.max(colwidths[c], box.w + 4)
        rowheights[r] = Math.max(rowheights[r] || 0, box.h + 4)
    })
    const gridheight = unranked.length > 0 ? 40 + rowheights.reduce((a, b) => a + b, 0) : 0

    const tiersheight = rows.reduce((sum, row) => sum + row.height + border * 2, 0)
    const height = tiersstart + tiersheight + gridheight + margin

    const svg = svgEl("svg", {viewBox: "0 0 " + pagew + " " + height, width: pagew, height: height})
    svg.append(svgEl("style", {}, `
        text { font-family: ${SVG_FONT}; }
        .item { cursor: pointer; }
        .item.selected { transform: scale(1.1); transform-box: fill-box; transform-origin: center; }
        .btn { cursor: pointer; }
        .btn:hover { transform: scale(1.1); transform-box: fill-box; transform-origin: center; }
    `))
    svg.append(svgEl("rect", {x: 0, y: 0, width: pagew, height: height, fill: "#ffffff"}))

    //title: .windowtitle (bold) at 25px
    svg.append(svgEl("text", {x: margin, y: 30, "font-size": 25, "font-weight": "bold", fill: "#000000"}, ctierlist.tierlistname))
    svg.append(svgEl("text", {x: pagew - margin, y: 30, "font-size": 14, "text-anchor": "end", fill: "#000000"}, "click an item to view its comments"))

    let y = tiersstart
    rows.forEach(row => {
        const outerh = row.height + border * 2

        //tier title: tier color background, centered text, 10px padding
        svg.append(svgEl("rect", {x: margin + border, y: y + border, width: labelw, height: row.height, fill: row.tier.color || "none"}))
        row.labellines.forEach((line, i) => {
            svg.append(svgEl("text", {
                x: margin + border + labelw / 2, y: y + border + 10 + 14.5 + i * LINE_H,
                "text-anchor": "middle", "font-size": 16, fill: "#000000"
            }, line))
        })
        svg.append(svgEl("rect", {x: margin + 1.5, y: y + 1.5, width: containerw - 3, height: outerh - 3, fill: "none", stroke: "#000000", "stroke-width": border}))

        //items: content column, 10px padding, inline-blocks aligned along the bottom of each line
        let linetop = y + border + 10
        row.lines.forEach(line => {
            let cursor = margin + border + labelw + 10
            line.boxes.forEach(box => {
                drawitem(svg, box, cursor + 2, linetop + 2 + (line.h - 4 - box.h), sources.get(box.item.id))
                cursor += box.w + 4
            })
            linetop += line.h
        })
        y += outerh
    })

    if (unranked.length > 0){
        const colx = [0, 0, 0, 0]
        for (let c = 1; c < 4; c++){
            colx[c] = colx[c - 1] + colwidths[c - 1]
        }
        const rowtop = []
        let top = y + 20
        rowheights.forEach((h, r) => {
            rowtop[r] = top
            top += h
        })
        unranked.forEach((box, i) => {
            drawitem(svg, box, margin + 20 + colx[i % 4] + 2, rowtop[Math.floor(i / 4)] + 2, sources.get(box.item.id))
        })
    }

    svg.append(svgEl("script", {type: "text/javascript"}, "(" + svginteractivity.toString() + ")()"))
    return svg
}

async function downloadtierlistsvg(){
    const svg = await buildtierlistsvg()
    const svgstring = new XMLSerializer().serializeToString(svg)
    const blob = new Blob([svgstring], {type: "image/svg+xml"})
    const url = URL.createObjectURL(blob)

    const link = document.createElement("a")
    link.href = url
    link.download = (ctierlist.tierlistname || "tierlist").replace(/[\\/:*?"<>|]+/g, "_") + ".svg"
    document.body.appendChild(link)
    link.click()
    link.remove()
    URL.revokeObjectURL(url)
}

const downloadsvgbtn = document.getElementById("downloadsvgbtn")
downloadsvgbtn.addEventListener('click', downloadtierlistsvg)