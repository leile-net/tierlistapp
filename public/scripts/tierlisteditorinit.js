console.log("tierlisteditorinit.js")
const ctierliststorageid = JSON.parse(localStorage.getItem("ctierlist"))
const alltierlists = JSON.parse(localStorage.getItem("alltierlists"))
const ctierlist = alltierlists[JSON.parse(localStorage.getItem("ctierlist"))]
console.log(ctierlist)
const alltiers = ctierlist.tiers
document.getElementById("title").textContent = ctierlist.tierlistname
const allitems = ctierlist.items

console.log(JSON.stringify(ctierlist))

//BACK BUTTON
const backbtn = document.getElementById("backhomebtn")
backbtn.addEventListener('click', e =>{
    window.location.href = "index.html"
})  

//EDIT ITEM WINDOW
function edititemwindow(item){ 
    const edititemwindow = document.createElement("div")
    edititemwindow.id = "edititemwindow"

    const edititemtitle = document.createElement("div")
    edititemtitle.textContent = "edit item"
    edititemtitle.classList.add("windowtitle")
    edititemwindow.append(edititemtitle)
    edititemwindow.append(document.createElement("br"))


    const itemnamelabel = document.createElement("div")
    itemnamelabel.textContent = "item name: "
    const itemnameinput = document.createElement("input")
    itemnameinput.type = "text"
    itemnameinput.value = item.name
    edititemwindow.append(itemnamelabel)
    edititemwindow.append(itemnameinput)
    edititemwindow.append(document.createElement("br"))
    edititemwindow.append(document.createElement("br"))

    const imgurllabel = document.createElement("div")
    imgurllabel.textContent = "image url: "
    const imgurlinput = document.createElement("input")
    imgurlinput.type = "text"
    imgurlinput.value = item.img
    edititemwindow.append(imgurllabel)
    edititemwindow.append(imgurlinput)
    edititemwindow.append(document.createElement("br"))
    edititemwindow.append(document.createElement("br"))

    const commentslabel = document.createElement("div")
    commentslabel.textContent = "comments: "
    const commentsinput = document.createElement("input")
    commentsinput.type = "text"
    commentsinput.placeholder = "comments"
    commentsinput.value = item.comments
    edititemwindow.append(commentslabel)
    edititemwindow.append(commentsinput)
    edititemwindow.append(document.createElement("br"))
    edititemwindow.append(document.createElement("br"))

    const deleteitembutton = document.createElement("div")
    deleteitembutton.textContent = "delete item"
    deleteitembutton.classList.add("btn")
    deleteitembutton.addEventListener('click', e =>{
        console.log("index: ", allitems.indexOf(allitems.find(item => item.id ===item.id)))

        allitems.splice(allitems.indexOf(allitems.find(item1 => item1.id === item.id)), 1)
        //itemimg.src = (ctierlist.items.find(item => item.id = citem)).img

        ctierlist.items = allitems
        console.log('allitems after splice:' ,allitems)

        alltierlists[ctierliststorageid] = ctierlist
        localStorage.setItem("alltierlists", JSON.stringify(alltierlists))

        for (let tierid = 0; tierid <alltiers.length; tierid++){
            console.log(alltiers[tierid].tiername)
            //console.log("tier before removing: ", alltiers[tierid].items)
            if (alltiers[tierid].items.includes(item.id)){
                //console.log("AAAAAAAA")
                //console.log(alltiers[tierid].items)
                //console.log(item.id )
                alltiers[tierid].items.splice(alltiers[tierid].items.indexOf(item.id), 1)

            }

            console.log("tier after removing: ", alltiers[tierid].items)
        }
        console.log("all tiers after removing: ", alltiers)
        ctierlist.tiers = alltiers
        alltierlists[ctierliststorageid] = ctierlist
        localStorage.setItem("alltierlists", JSON.stringify(alltierlists))
        edititemwindow.remove()
        window.location.href = "tierlisteditor.html"

    })

    edititemwindow.append(deleteitembutton)
    edititemwindow.append(document.createElement("br"))

    const okbutton = document.createElement("div")
    okbutton.textContent = "ok"
    okbutton.classList.add("btn")
    edititemwindow.append(okbutton)
        
    okbutton.addEventListener ('click', e =>{
            if (itemnameinput.value && imgurlinput.value){
                const citem = item.id

                const editeditem = new Item(itemnameinput.value, imgurlinput.value, citem)
                editeditem.comments = commentsinput.value
                editeditem.tierid = item.tierid
                edititemwindow.remove()

                allitems[citem] = editeditem
                ctierlist.items = allitems
                alltierlists[ctierliststorageid] = ctierlist
                localStorage.setItem("alltierlists", JSON.stringify(alltierlists))

                window.location.href = "tierlisteditor.html"
                

            }
        })

        const cancelbutton = document.createElement("div")
        cancelbutton.textContent = "cancel"
        cancelbutton.classList.add("btn")
        edititemwindow.append(cancelbutton)
        cancelbutton.addEventListener('click', e =>{
            edititemwindow.remove()
            window.location.href = "tierlisteditor.html"

    
        })
        document.body.appendChild(edititemwindow)
    
}

//COMMENTS WINDOW
function commentswindow(item){
    const commentswindow = document.createElement("div")
    commentswindow.id = "commentswindow"

    const commentswindowtitle = document.createElement("div")
    commentswindowtitle.textContent = item.name
    commentswindowtitle.classList.add("windowtitle")
    commentswindow.append(commentswindowtitle)
    commentswindow.append(document.createElement("br"))

    const comments = document.createElement("div")
    comments.textContent = item.comments
    commentswindow.append(comments)
    commentswindow.append(document.createElement("br"))

    const edititembutton = document.createElement("div")
    edititembutton.textContent = "edit item"
    edititembutton.classList.add("btn")
    commentswindow.append(edititembutton) 
        
    edititembutton.addEventListener ('click', e =>{
        commentswindow.remove()
        edititemwindow(item)
    }) 

    const cancelbutton = document.createElement("div")
    cancelbutton.textContent = "cancel"
    cancelbutton.classList.add("btn")
    commentswindow.append(cancelbutton)
    cancelbutton.addEventListener('click', e =>{
            commentswindow.remove()
            window.location.href = "tierlisteditor.html"

    
    })



    document.body.appendChild(commentswindow)
}

//EDIT TIER WINDOW
function edittierwindow(tier){
    const edittierwindow = document.createElement("div")
    edittierwindow.id = "edittierwindow"

    const edittiertitle = document.createElement("div")
    edittiertitle.textContent = "edit tier"
    edittiertitle.classList.add("windowtitle")
    edittierwindow.append(edittiertitle)
    edittierwindow.append(document.createElement("br"))

    const tiercolorinput = document.createElement("input")
    tiercolorinput.type = "color"
    tiercolorinput.value = tier.color
    tiercolorinput.id = "tiercolorinput"
    const tiercolorinputlabel = document.createElement("label")
    tiercolorinputlabel.for = "tiercolorinput"
    tiercolorinputlabel.textContent = " select a tier color (optional)"
    edittierwindow.append(tiercolorinput)
    edittierwindow.append(tiercolorinputlabel)
    edittierwindow.append(document.createElement("br"))
    edittierwindow.append(document.createElement("br"))

    const itemnamelabel = document.createElement("div")
    itemnamelabel.textContent = "tier name: "
    const itemnameinput = document.createElement("input")
    itemnameinput.type = "text"
    itemnameinput.value = tier.tiername
    edittierwindow.append(itemnamelabel)
    edittierwindow.append(itemnameinput)
    edittierwindow.append(document.createElement("br"))
    edittierwindow.append(document.createElement("br"))

    //rank editing
    const ranklabel = document.createElement("div")
    let rankchange = 0
    ranklabel.textContent = "edit tier rank: " + rankchange
    edittierwindow.append(ranklabel)
    const rankupbutton = document.createElement("div")
    rankupbutton.textContent = "up"
    rankupbutton.classList.add("btn")
    rankupbutton.style.display = "inline-block"
    edittierwindow.append(rankupbutton)
    const rankdownbutton = document.createElement("div")
    rankdownbutton.textContent= "down"
    rankdownbutton.classList.add("btn")
    rankdownbutton.style.display = "inline-block"
    edittierwindow.append(rankdownbutton)
    rankupbutton.addEventListener('click', e =>{ //rank up clicked, subtract from tier id
        if (tier.id+rankchange-1 >=0 ){
            rankchange -= 1
            console.log(rankchange)
            if (rankchange >0){
                ranklabel.textContent = "edit tier rank: ↓" + Math.abs(rankchange)
            } else if (rankchange <0){
                ranklabel.textContent = "edit tier rank: ↑" + Math.abs(rankchange)
            } else{
                ranklabel.textContent = "edit tier rank: " + Math.abs(rankchange)
            }
        }
        
    })
    rankdownbutton.addEventListener('click', e =>{ //rank down clicked, add to tier id
        if (tier.id + rankchange +1 < alltiers.length){
            rankchange += 1
            console.log(rankchange)
            if (rankchange >0){
                ranklabel.textContent = "edit tier rank: ↓" + Math.abs(rankchange)
            } else if (rankchange <0){
                ranklabel.textContent = "edit tier rank: ↑" + Math.abs(rankchange)
            } else{
                ranklabel.textContent = "edit tier rank: " + Math.abs(rankchange)
            }
        }
        
    })
    edittierwindow.append(document.createElement("br"))
    edittierwindow.append(document.createElement("br"))

    //tier deleting
    const deletetierbutton = document.createElement("div")
    deletetierbutton.textContent = "delete tier"
    deletetierbutton.classList.add("btn")
    deletetierbutton.addEventListener('click', e =>{
        for (let i = 0; i<tier.items.length; i++){
            console.log(tier.items[i])
            allitems[allitems.indexOf(allitems.find(item => item.id === tier.items[i]))].tierid = -1
        
        }
        ctierlist.items = allitems

        alltiers.splice(tier.id, 1)
        for (let i = 0; i<alltiers.length; i++){
            alltiers[i].id = i
        }
        ctierlist.tiers = alltiers
        alltierlists[ctierliststorageid] = ctierlist
        localStorage.setItem("alltierlists", JSON.stringify(alltierlists))
        window.location.href = "tierlisteditor.html"
    })
    edittierwindow.append(deletetierbutton)
    edittierwindow.append(document.createElement("br"))
    edittierwindow.append(document.createElement("br"))

    const okbutton = document.createElement("div")
    okbutton.textContent = "ok"
    okbutton.classList.add("btn")
    okbutton.addEventListener('click', e =>{
        if (itemnameinput.value){
                if (rankchange != 0){
                    const newtierid = tier.id + rankchange
                    const editedtier = new Tier(itemnameinput.value, newtierid)
                    editedtier.items = tier.items
                    editedtier.color = tiercolorinput.value
                        
                    const newalltiers = alltiers 
                    newalltiers.splice(newalltiers.indexOf(tier), 1)
                    newalltiers.splice(newtierid, 0, editedtier)
                    
                    for (let i = 0; i<alltiers.length; i++){

                        alltiers[i] = newalltiers[i]
                    }
                }
                
                else{
                    const editedtier = new Tier(itemnameinput.value, tier.id)
                    editedtier.items = tier.items
                    editedtier.color= tiercolorinput.value

                    alltiers[tier.id] = editedtier
                }
                ctierlist.tiers = alltiers
                alltierlists[ctierliststorageid] = ctierlist
                localStorage.setItem("alltierlists", JSON.stringify(alltierlists))

                window.location.href = "tierlisteditor.html"
                

            }
    })
    edittierwindow.append(okbutton)

    const cancelbutton = document.createElement("div")
    cancelbutton.textContent = "cancel"
    cancelbutton.classList.add("btn")
    cancelbutton.addEventListener('click', e =>{
        edittierwindow.remove()
        window.location.href = "tierlisteditor.html"
    })
    edittierwindow.append(cancelbutton)

    document.body.appendChild(edittierwindow)

}

//ADD TIER BUTTON
const addtierbtn = document.getElementById("addtierbtn")
addtierbtn.addEventListener('click', e =>{
        const createtierwindow = document.createElement("div")
        createtierwindow.id = "createtierwindow"

        const createtiertitle = document.createElement("div")
        createtiertitle.textContent = "create a new tier"
        createtiertitle.classList.add("windowtitle")
        createtierwindow.append(createtiertitle)
        createtierwindow.append(document.createElement("br"))

        const tiernameinput = document.createElement("input")
        tiernameinput.type = "text"
        tiernameinput.placeholder = "tier name"
        createtierwindow.append(tiernameinput)
        createtierwindow.append(document.createElement("br"))
        createtierwindow.append(document.createElement("br"))

        const tiercolorinput = document.createElement("input")
        tiercolorinput.type = "color"
        tiercolorinput.value = "#ffffff"
        tiercolorinput.id = "tiercolorinput"
        const tiercolorinputlabel = document.createElement("label")
        tiercolorinputlabel.for = "tiercolorinput"
        tiercolorinputlabel.textContent = " select a tier color (optional)"
        createtierwindow.append(tiercolorinput)
        createtierwindow.append(tiercolorinputlabel)
        createtierwindow.append(document.createElement("br"))
        createtierwindow.append(document.createElement("br"))

        const okbutton = document.createElement("div")
        okbutton.textContent = "ok"
        okbutton.classList.add("btn")
        createtierwindow.append(okbutton)
        
        okbutton.addEventListener ('click', e =>{
            if (tiernameinput.value){

                const newtier = new Tier(tiernameinput.value, ctierlist.tiers.length)
                if (tiercolorinput.value != "#ffffff"){
                    newtier.color = tiercolorinput.value
                } else{
                    newtier.color = "transparent"
                }
                ctierlist.tiers.push(newtier)
                console.log(ctierlist)
                alltierlists[ctierliststorageid] = ctierlist
                localStorage.setItem("alltierlists", JSON.stringify(alltierlists))
                createtierwindow.remove()
                window.location.href = "tierlisteditor.html"
                

            }
        })

        const cancelbutton = document.createElement("div")
        cancelbutton.textContent = "cancel"
        cancelbutton.classList.add("btn")
        createtierwindow.append(cancelbutton)
        cancelbutton.addEventListener('click', e =>{
            createtierwindow.remove()
        })
        document.body.appendChild(createtierwindow)
})

//ADD ITEM BUTTON
const additembtn = document.getElementById("additembtn")
additembtn.addEventListener('click', e =>{
    const createtierwindow = document.createElement("div")
    createtierwindow.id = "createtierwindow"

    const createtiertitle = document.createElement("div")
    createtiertitle.textContent = "create a new item"
    createtiertitle.classList.add("windowtitle")
    createtierwindow.append(createtiertitle)
    createtierwindow.append(document.createElement("br"))

    const tiernameinput = document.createElement("input")
    tiernameinput.type = "text"
    tiernameinput.placeholder = "item name"
    createtierwindow.append(tiernameinput)
    createtierwindow.append(document.createElement("br"))
    createtierwindow.append(document.createElement("br"))

    const imgurlinput = document.createElement("input")
    imgurlinput.type = "text"
    imgurlinput.placeholder = "image url"
    createtierwindow.append(imgurlinput)
    createtierwindow.append(document.createElement("br"))
    createtierwindow.append(document.createElement("br"))

    const commentsinput = document.createElement("input")
    commentsinput.type = "text"
    commentsinput.placeholder = "comments"
    createtierwindow.append(commentsinput)

    createtierwindow.append(document.createElement("br"))
    createtierwindow.append(document.createElement("br"))

    const okbutton = document.createElement("div")
    okbutton.textContent = "ok"
    okbutton.classList.add("btn")
    createtierwindow.append(okbutton)
    console.log("allitems.length: ", allitems.length)

    okbutton.addEventListener ('click', e =>{
            if (tiernameinput.value && imgurlinput.value){
                const newitem = new Item(tiernameinput.value, imgurlinput.value, 0)
                if (allitems.length > 0){
                    const allitemids = []
                    for (let i = 0; i<allitems.length; i++){
                        allitemids.push(allitems[i].id)
                        console.log('allitemids: ', allitemids)

                    }
                    console.log("max id: ",Math.max(allitemids)+1 )
                    newitem.id = Math.max.apply(null, allitemids) + 1 
                }
            
                if (commentsinput.value){
                    newitem.comments = commentsinput.value
                }
                ctierlist.items.push(newitem)
                console.log(ctierlist)
                alltierlists[ctierliststorageid] = ctierlist
                localStorage.setItem("alltierlists", JSON.stringify(alltierlists))
                createtierwindow.remove()
                window.location.href = "tierlisteditor.html"

            }
        })

        const cancelbutton = document.createElement("div")
        cancelbutton.textContent = "cancel"
        cancelbutton.classList.add("btn")
        createtierwindow.append(cancelbutton)
        cancelbutton.addEventListener('click', e =>{
            createtierwindow.remove()
        })
        document.body.appendChild(createtierwindow)

})

//DISPLAY TIERS
const alltiercontentdivs = []
function displaytiers(alltiers){
    console.log("displaying tiers")
    for (let i = 0; i<alltiers.length; i++){ //for each tier
        const ctierscontainer = document.createElement("div")
        ctierscontainer.classList.add("tierscontainer")
        const ctier = alltiers[i]
        const ctiertitlediv = document.createElement("div")
        ctiertitlediv.classList.add("tiertitlediv")
        ctiertitlediv.textContent = ctier.tiername //creates tier div in container
        ctiertitlediv.style.backgroundColor = ctier.color
        ctiertitlediv.style.padding = "10px"
        ctiertitlediv.addEventListener('contextmenu', e =>{
            edittierwindow(ctier)
        })

        const ctiercontentdiv = document.createElement("div")
        ctiercontentdiv.style.padding = "10px"

        ctiercontentdiv.classList.add("tiercontentdiv") //creates content div for this tier in container
        for (let j = 0; j<ctier.items.length; j++){ //for all items in this tier
            console.log(ctier)
            const citem = ctier.items[j]
            //console.log(j)

            const citemdiv = document.createElement("div") //displaying this item in tier container
            const itemimg = document.createElement("img")
            console.log(citem)
            console.log((ctierlist.items.find(item => item.id === citem)))
            itemimg.src = (ctierlist.items.find(item => item.id === citem)).img
            itemimg.style = "max-width:100px; max-height: 100px; text-align:center;"
            citemdiv.append(itemimg)
            const itemtitle = document.createElement("p")
            itemtitle.textContent = (ctierlist.items.find(item => item.id === citem)).name
            itemtitle.style = "text-align: center;"
            citemdiv.append(itemtitle)
            citemdiv.style = "display: inline-block; margin: 2px; padding: 5px; border: solid 1px black;"
            
            ctiercontentdiv.append(citemdiv) 

            citemdiv.addEventListener('click', e =>{ //CLICK TO PICK UP & DBLCLICK TO PUT DOWN ITEM IN TIER
                 citemdiv.style.transform = "scale(1.1)"
                 
                 for (let k = 0; k<alltiercontentdivs.length; k++){ //for all tier content divs, k = tier id
                    
                        const ctiercontentdiv = alltiercontentdivs[k]

                        ctiercontentdiv.addEventListener('dblclick', e =>{
                        
                        const citemobj = allitems[allitems.indexOf((allitems.find(item => item.id === citem)))]
                        const newctieritemslist = [] //remove item from its current tier the hard way
                        for (let n = 0; n<alltiers[citemobj.tierid].items.length; n++){
                            if (alltiers[citemobj.tierid].items[n] != citem){
                                newctieritemslist.push(alltiers[citemobj.tierid].items[n])
                            }
                        }
                        alltiers[citemobj.tierid].items = newctieritemslist
                       
                        alltiers[k].items.push(citem)
                        /*const testlist = [1, 2, 3, 4, 5]
                        console.log(testlist.indexOf(2))
                        console.log(testlist) */


                        
                        allitems[allitems.indexOf((allitems.find(item => item.id === citem)))].tierid = k
                        ctierlist.items = allitems
                        alltierlists[ctierliststorageid] = ctierlist
                        localStorage.setItem("alltierlists", JSON.stringify(alltierlists))
                        window.location.href = "./tierlisteditor.html"
                        
                        
                    })
                 }
                 const itemscontainer = document.getElementById("itemscontainer")
                 itemscontainer.addEventListener("dblclick", e =>{
                        const citemobj = allitems[allitems.indexOf((allitems.find(item => item.id === citem)))] 
                        const newctieritemslist = [] //remove item from its current tier the hard way
                        for (let n = 0; n<alltiers[citemobj.tierid].items.length; n++){
                            if (alltiers[citemobj.tierid].items[n] != citem){
                                newctieritemslist.push(alltiers[citemobj.tierid].items[n])
                            }
                        }
                        alltiers[citemobj.tierid].items = newctieritemslist
                       
                        /*const testlist = [1, 2, 3, 4, 5]
                        console.log(testlist.indexOf(2))
                        console.log(testlist) */


                        
                        allitems[allitems.indexOf((allitems.find(item => item.id === citem)))].tierid = -1
                        ctierlist.items = allitems
                        alltierlists[ctierliststorageid] = ctierlist
                        localStorage.setItem("alltierlists", JSON.stringify(alltierlists))
                        window.location.href = "./tierlisteditor.html"
                        
                    
                 })
            })

            citemdiv.addEventListener('contextmenu', e =>{ //RIGHT CLICK TO VIEW COMMENTS & EDIT ITEM
                //commentswindow(allitems[citem])
                commentswindow(allitems[allitems.indexOf((allitems.find(item => item.id === citem)))] )


            })

        }
        
        ctierscontainer.append(ctiertitlediv)
        ctierscontainer.append(ctiercontentdiv)
        document.body.appendChild(ctierscontainer)
        alltiercontentdivs.push(ctiercontentdiv)

    }
}

function displayitems(){
    console.log("displaying items")
    const itemscontainer = document.createElement("div")
    itemscontainer.classList.add("itemscontainer")
    itemscontainer.id = "itemscontainer"
    for (let i = 0; i<allitems.length; i++){
        const citem = allitems[i]
        if (citem.tierid == -1){
            const citemdiv = document.createElement("div")
            const itemimg = document.createElement("img")
            itemimg.src = citem.img
            itemimg.style = "max-width:100px; max-height: 100px; text-align:center;"
            citemdiv.append(itemimg)
            const itemtitle = document.createElement("p")
            itemtitle.textContent = citem.name
            itemtitle.style = "text-align: center;"
            citemdiv.append(itemtitle)
            citemdiv.style = "display: inline-block; margin: 2px; padding: 5px; border: solid 1px black;"


            //CLICK TO PICK UP AND DBLCLICK TO PUT DOWN FREE ITEM
            citemdiv.addEventListener('click', e =>{
                 citemdiv.style.transform = "scale(1.1)"
                 for (let i = 0; i<alltiercontentdivs.length; i++){
                    const ctiercontentdiv = alltiercontentdivs[i]
                    ctiercontentdiv.addEventListener('dblclick', e =>{ //DBLCLICK TO SWITCH TIERS
                        alltiers[i].items.push(citem.id)
                        citem.tierid = alltiers[i].id
                        console.log(citem.tierid)
                        allitems[citem.id] = citem
                        ctierlist.items = allitems 
                        alltierlists[JSON.parse(localStorage.getItem("ctierlist"))] = ctierlist
                        localStorage.setItem("alltierlists", JSON.stringify(alltierlists))
                        window.location.href = "./tierlisteditor.html"
                    })
                 }
            })

            citemdiv.addEventListener('contextmenu', e =>{ //RIGHT CLICK TO VIEW COMMENTS & EDIT ITEM
                //console.log(allitems)
                commentswindow(allitems[allitems.indexOf((allitems.find(item => item.id === citem.id)))] )
            })

            itemscontainer.append(citemdiv)
        }
        
    }
    document.body.appendChild(itemscontainer)
}

//HOW TO
function howtousetierlisteditor(button){
    button.addEventListener('click', e =>{
        const howtousewindow = document.createElement("div")
        howtousewindow.classList.add("window")
        
        const howtousetitle = document.createElement("div")
        howtousetitle.textContent = "how to use"
        howtousetitle.classList.add("windowtitle")
        howtousewindow.append(howtousetitle)
        howtousewindow.append(document.createElement("br"))

        const howtouse = document.createElement("div")
        howtouse.innerHTML = " - use buttons in top right to create tiers and items <br> - single click an item(s) to pick up & double click a tier to drop it there <br> - right click an item to view comments and edit the item <br> - right click a tier to edit it"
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

//EXPORT
function exporttierlist(button){
    button.addEventListener('click', e =>{
        const exportwindow = document.createElement("div")
        exportwindow.style.maxWidth = "40vw"
        exportwindow.style.maxHeight = "40vh"
        exportwindow.classList.add("window")

        const exporttitle = document.createElement("div")
        exporttitle.textContent = "export tierlist"
        exporttitle.classList.add("windowtitle")
        exportwindow.append(exporttitle)
        exportwindow.append(document.createElement("br"))

        const exportlabel = document.createElement("div")
        exportlabel.textContent = "copy the following tierlist JSON to your clipboard: "
        exportwindow.append(exportlabel)
        exportwindow.append(document.createElement("br"))

        const exportjson = document.createElement("textarea")
        exportjson.value = JSON.stringify(ctierlist)
        exportjson.style.width = "90%"
        exportjson.rows = "3"
        exportwindow.append(exportjson)

        const okbtn = document.createElement("div")
        okbtn.classList.add("btn")
        okbtn.textContent = "close"
        okbtn.addEventListener('click', e =>{
            exportwindow.remove()
        })
        exportwindow.append(okbtn)

        document.body.appendChild(exportwindow)
    })
}

displaytiers(alltiers)
displayitems()

const howtousebtn = document.getElementById("howtousebtn")
howtousetierlisteditor(howtousebtn)

const exportbtn = document.getElementById("exportbtn")
exporttierlist(exportbtn)

