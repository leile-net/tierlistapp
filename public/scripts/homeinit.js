console.log("homeinit.js")
//localStorage.setItem("alltierlists", JSON.stringify([{"tierlistname":"222","tiers":[{"tiername":"s","color":"","items":[],"id":0},{"tiername":"a","color":"","items":[],"id":1},{"tiername":"b","color":"","items":[],"id":2},{"tiername":"c","color":"","items":[],"id":3},{"tiername":"d","color":"","items":[],"id":4}],"items":[{"name":"1111","img":"https://i.pinimg.com/control1/736x/c7/4c/78/c74c782fc2b04b86baf196389c8255f9.jpg","id":0,"comments":"abcd","tierid":-1},{"name":"22222","img":"https://i.pinimg.com/control1/736x/c7/4c/78/c74c782fc2b04b86baf196389c8255f9.jpg","id":1,"comments":"xyz","tierid":-1},{"name":"7329823","img":"https://i.pinimg.com/control1/736x/c7/4c/78/c74c782fc2b04b86baf196389c8255f9.jpg","id":2,"comments":"333","tierid":-1}]}]))
//localStorage.setItem("alltierlists", JSON.stringify([{"tierlistname":"aps by fun","tiers":[{"tiername":"S","color":"","items":[12,4],"id":0},{"tiername":"A","color":"","items":[2,7,13],"id":1},{"tiername":"B","color":"","items":[6,8,10],"id":2},{"tiername":"C","color":"","items":[1,3,9],"id":3},{"tiername":"D","color":"","items":[14,5],"id":4},{"tiername":"F","color":"","items":[0,11],"id":5}],"items":[{"name":"apush","img":"https://ssl.gstatic.com/ui/v1/icons/mail/rfr/logo_gmail_lockup_default_2x_r7.png","id":0,"comments":"pretty much as bad as it gets, essays are annoying & teacher was lowk out to get me. at least it was digital","tierid":5},{"name":"ap mando","img":"https://ssl.gstatic.com/ui/v1/icons/mail/rfr/logo_gmail_lockup_default_2x_r7.png","id":1,"comments":"mid rank for a mid ap. class was a lot of work and sometimes ragebait but ap was ezpz.","tierid":3},{"name":"ap calc ab","img":"https://ssl.gstatic.com/ui/v1/icons/mail/rfr/logo_gmail_lockup_default_2x_r7.png","id":2,"comments":"may have been too ezpz, ok interesting at first","tierid":1},{"name":"ap bio","img":"https://ssl.gstatic.com/ui/v1/icons/mail/rfr/logo_gmail_lockup_default_2x_r7.png","id":3,"comments":"honestly doesnt cover a lot but at least the contents fun imo. exam itself brings the rank down a lot bc it involves handwriting long ahh frqs which was a pain in the ass","tierid":3},{"name":"cmech","img":"https://ssl.gstatic.com/ui/v1/icons/mail/rfr/logo_gmail_lockup_default_2x_r7.png","id":4,"comments":"pretty ezpz & decently fun to do. whyd they make the test 3 hours tho","tierid":0},{"name":"whap","img":"https://ssl.gstatic.com/ui/v1/icons/mail/rfr/logo_gmail_lockup_default_2x_r7.png","id":5,"comments":"was debating on whether this should be higher than stats. essays were annoying but at least the teacher was not out to get me. also wasnt impossibly hard. its just not interesting and did i mention essays are annoying","tierid":4},{"name":"ap cs a","img":"https://ssl.gstatic.com/ui/v1/icons/mail/rfr/logo_gmail_lockup_default_2x_r7.png","id":6,"comments":"way to ezpz + teacher lowk made it even more boring im sorry jefferson","tierid":2},{"name":"ap calc bc","img":"https://ssl.gstatic.com/ui/v1/icons/mail/rfr/logo_gmail_lockup_default_2x_r7.png","id":7,"comments":"class was out to get you fs but ezpz exam & the contents not boring, was not my least favorite class","tierid":1},{"name":"ap lit","img":"https://ssl.gstatic.com/ui/v1/icons/mail/rfr/logo_gmail_lockup_default_2x_r7.png","id":8,"comments":"pain in the ASS exam to take but vans the goat so my experience was aight aside from the exam and practicing for the exam","tierid":2},{"name":"ap macro","img":"https://ssl.gstatic.com/ui/v1/icons/mail/rfr/logo_gmail_lockup_default_2x_r7.png","id":9,"comments":"honestly decent once you get the hang of it aka realizing that all roads go back to loanable funds.  + walkers the goat so that helps. was kind of a butt experience at first tho","tierid":3},{"name":"ap micro","img":"https://ssl.gstatic.com/ui/v1/icons/mail/rfr/logo_gmail_lockup_default_2x_r7.png","id":10,"comments":"goat walker made this very easy to get & decently fun & low effort. not uninteresting imo","tierid":2},{"name":"ap lang","img":"https://ssl.gstatic.com/ui/v1/icons/mail/rfr/logo_gmail_lockup_default_2x_r7.png","id":11,"comments":"pointless class, im pretty sure not even the teachers know what the students are supposed to get from this. genuinely just testing if ur literate. + my teacher was kind of butt but i cant even tell if its because theres genuinely nothing to this class or because its a skill issue","tierid":5},{"name":"em","img":"https://ssl.gstatic.com/ui/v1/icons/mail/rfr/logo_gmail_lockup_default_2x_r7.png","id":12,"comments":"pretty easy & also interesting","tierid":0},{"name":"ap chem","img":"https://ssl.gstatic.com/ui/v1/icons/mail/rfr/logo_gmail_lockup_default_2x_r7.png","id":13,"comments":"solid A. not exactly in love with the class but good teacher + content is decently interesting + the exam style is aight aside from being >3hrs long. not a lot of writing invovled except the lab reports were kind of stress inducing. ","tierid":1},{"name":"ap stats","img":"https://ssl.gstatic.com/ui/v1/icons/mail/rfr/logo_gmail_lockup_default_2x_r7.png","id":14,"comments":"solid D rating. long ahh handwritten smooth brained frqs + the entire class is extremely smooth brained overall. sometimes the contents interesting but the questions/exam is just so smooth brained and handwritten this cannot be any higher.","tierid":4}]}]))
//localStorage.setItem("alltierlists", JSON.stringify([]))

const alltierlists = []
if (localStorage.getItem("alltierlists") === null || localStorage.getItem("alltierlists").length == 0 ) {
} else{
    const storedalltierlists = JSON.parse(localStorage.getItem("alltierlists"))
    for (let i = 0; i<storedalltierlists.length; i++){
        alltierlists.push(storedalltierlists[i])
    }
} 



function edittierlistwindow (tierlist){
    const edittierlistwindow = document.createElement("div")
    edittierlistwindow.id = "edittierlistwindow"
    
    const edittierlistwindowtitle = document.createElement("div")
    edittierlistwindowtitle.textContent = "edit tierlist"
    edittierlistwindowtitle.classList.add("windowtitle")
    edittierlistwindow.append(edittierlistwindowtitle)
    edittierlistwindow.append(document.createElement("br"))

    const tierlistnamelabel = document.createElement("div")
    tierlistnamelabel.textContent = "tierlist name"
    edittierlistwindow.append(tierlistnamelabel)

    const tierlistnameinput = document.createElement("input")
    tierlistnameinput.type = "text"
    tierlistnameinput.value = tierlist.tierlistname
    edittierlistwindow.append(tierlistnameinput)
    edittierlistwindow.append(document.createElement("br"))
    edittierlistwindow.append(document.createElement("br"))

    const deletetierlistbutton = document.createElement("div")
    deletetierlistbutton.classList.add("btn")
    deletetierlistbutton.textContent = "delete tier list"
    deletetierlistbutton.addEventListener('click', e =>{
        alltierlists.splice(alltierlists.indexOf(tierlist), 1)
        localStorage.setItem("alltierlists", JSON.stringify(alltierlists))
        window.location.href = "index.html"
    })
    edittierlistwindow.append(deletetierlistbutton)
    edittierlistwindow.append(document.createElement("br"))

    const okbutton = document.createElement("div")
    okbutton.classList.add("btn")
    okbutton.textContent = "ok"
    okbutton.addEventListener('click', e =>{
        const editedtierlist = new Tierlist(tierlistnameinput.value)
        editedtierlist.tiers = tierlist.tiers
        editedtierlist.items = tierlist.items
        alltierlists[alltierlists.indexOf(tierlist)] = editedtierlist
        localStorage.setItem("alltierlists", JSON.stringify(alltierlists))
        window.location.href = "index.html"
    })
    edittierlistwindow.append(okbutton)

    const cancelbutton = document.createElement("div")
    cancelbutton.classList.add("btn")
    cancelbutton.textContent = "cancel"
    cancelbutton.addEventListener('click', e =>{
        edittierlistwindow.remove()
        window.location.href = "index.html"
    })
    edittierlistwindow.append(cancelbutton)
    edittierlistwindow.append(document.createElement("br"))
    edittierlistwindow.append(document.createElement("br"))
    document.body.appendChild(edittierlistwindow)


}

function createtierlist(button){

    if (!button) return;
    button.addEventListener('click', e => {
        const createtierlistwindow = document.createElement("div")
        createtierlistwindow.id = "createtierlistwindow"

        const createtierlistwindowtitle = document.createElement("div")
        createtierlistwindowtitle.textContent = "Create a new tierlist"
        createtierlistwindowtitle.classList.add("windowtitle")
        createtierlistwindow.append(createtierlistwindowtitle)
        createtierlistwindow.append(document.createElement("br"))

        const tierlistnameinput = document.createElement("input")
        tierlistnameinput.type = "text"
        tierlistnameinput.placeholder = "tierlist name"
        createtierlistwindow.append(tierlistnameinput)

        createtierlistwindow.append(document.createElement("br"))


        const okbutton = document.createElement("div")
        okbutton.textContent = "ok"
        okbutton.classList.add("btn")
        createtierlistwindow.append(okbutton)
        
        okbutton.addEventListener ('click', e =>{
            if (tierlistnameinput.value){

                const newtierlist = new Tierlist(tierlistnameinput.value)
                alltierlists.push(newtierlist)
                console.log(alltierlists)
                localStorage.setItem("alltierlists", JSON.stringify(alltierlists))
                createtierlistwindow.remove()
                window.location.href = "index.html"
                //displaytierlists(alltierlists)

            }
        })

        const cancelbutton = document.createElement("div")
        cancelbutton.textContent = "cancel"
        cancelbutton.classList.add("btn")
        createtierlistwindow.append(cancelbutton)
        cancelbutton.addEventListener('click', e =>{
            createtierlistwindow.remove()
        })

        document.body.appendChild(createtierlistwindow)
    })
    document.body.appendChild(document.createElement("br"))

}

function displaytierlists(alltierlists){
    for (let i = 0; i< alltierlists.length; i++ ){
        var tierlist = alltierlists[i]
        var ctierlistdiv = document.createElement("div")
        ctierlistdiv.classList.add("btn")
        ctierlistdiv.textContent = tierlist.tierlistname 
        ctierlistdiv.id = String(i)
        document.body.appendChild(ctierlistdiv)
        document.body.appendChild(document.createElement("br"))

        ctierlistdiv.addEventListener('click', e =>{
            localStorage.setItem("ctierlist", JSON.stringify(i))
            console.log(JSON.parse(localStorage.getItem("ctierlist")))
            window.location.href = "./tierlisteditor.html"

        })

        ctierlistdiv.addEventListener('contextmenu', e =>{
            edittierlistwindow(tierlist)
        })
    }
}

function howtouse(button){
    button.addEventListener('click', e =>{
        const howtousewindow = document.createElement("div")
        howtousewindow.classList.add("window")
        
        const howtousetitle = document.createElement("div")
        howtousetitle.textContent = "how to use"
        howtousetitle.classList.add("windowtitle")
        howtousewindow.append(howtousetitle)
        howtousewindow.append(document.createElement("br"))

        const howtouse = document.createElement("div")
        howtouse.innerHTML = " - use create tier list button in top right to create a tier list <br> - single click a tierlist to edit it <br> - right click a tierlist to rename or delete"
        howtousewindow.append(howtouse)
        howtousewindow.append(document.createElement("br"))

        const closebutton = document.createElement("div")
        closebutton.classList.add("btn")
        closebutton.textContent = "close"
        closebutton.addEventListener('click', e =>{
            howtousewindow.remove()
        })
        howtousewindow.append(closebutton)

        document.body.appendChild(howtousewindow)
    })
}

function importtierlist(button){
    button.addEventListener('click', e =>{
        const exportwindow = document.createElement("div")
        exportwindow.style.maxWidth = "40vw"
        exportwindow.style.maxHeight = "40vh"
        exportwindow.classList.add("window")

        const exporttitle = document.createElement("div")
        exporttitle.textContent = "import tierlist"
        exporttitle.classList.add("windowtitle")
        exportwindow.append(exporttitle)
        exportwindow.append(document.createElement("br"))

        const exportlabel = document.createElement("div")
        exportlabel.textContent = "paste your tierlist JSON here: "
        exportwindow.append(exportlabel)
        exportwindow.append(document.createElement("br"))

        const exportjson = document.createElement("textarea")
        exportjson.value = ""
        exportjson.style.width = "90%"
        exportjson.rows = "3"
        exportwindow.append(exportjson)

        const okbtn = document.createElement("div")
        okbtn.classList.add("btn")
        okbtn.textContent = "ok"
        okbtn.addEventListener('click', e =>{
            try{
                const newtierlist = JSON.parse(exportjson.value)
                alltierlists.push(newtierlist)
                localStorage.setItem("alltierlists", JSON.stringify(alltierlists))
                exportwindow.remove()
                window.location.href = "index.html"
            } catch (error){
                alert('invalid tierlist JSON')
            }
            
        })
        exportwindow.append(okbtn)
        const cancelbtn = document.createElement("div")
        cancelbtn.classList.add("btn")
        cancelbtn.textContent = "cancel"
        cancelbtn.addEventListener('click', e =>{
            exportwindow.remove()
        })
        exportwindow.append(cancelbtn)
        document.body.appendChild(exportwindow)
    })
}

console.log(alltierlists)
const createtierlistbutton = document.getElementById("createtierlistbtn")
createtierlist(createtierlistbutton)
displaytierlists(alltierlists)

const howtousebtn = document.getElementById("howtousebtn")
howtouse(howtousebtn)

const importbtn = document.getElementById("importbtn")
importtierlist(importbtn)