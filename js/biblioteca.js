'use strict'


/* HEADER Y MEGAMENU ***********/

//1. Cuando hago CLICK en CUALQUIER .Header-menu-link

    //TODOS .Header-menu-link le REMOVE isActive
    //.Header-menu-link con MISMO INDEX le ADD isActive

    //.Header--close le ADD isActive

    //.Header-megamenu le ADD isOpen

    //TODOS .Megamenu-section le REMOVE isVisible
    //.Megamenu-section con MISMO INDEX le ADD isVisible

// handler: abrirMegamenu
/* links.forEach((_,i)=>{
    links[i].addEventListener(`click`, (e)=>{

        links.forEach((_,j)=>{
            links[j].classList.remove(`isVisible`)
        })
        links[i].classList.add(`isActive`)

        cross.classList.add(`isActive`)

        megamenu.classList.add(`isOpen`)

        sections.forEach((_,k)=>{
            sections[k].classList.remove(`isVisible`)
        })
        sections[i].classList.add(`isVisible`)
    })
}) */

// handler: quitarActivos
/* links.forEach((_,i)=>{
        links[i].classList.remove(`isActive`)
    })

    sections.forEach((_,i)=>{
        sections[i].classList.remove(`isVisible`)
    })
*/

//2. Cuando hago CLICK en .Header--close

    //TODOS .Header-menu-link le REMOVE isActive

    //.Header-main-menu le REMOVE isOpen

    //.Header--close le REMOVE isActive

    //.Header-megamenu le REMOVE isOpen

    //TODOS .Megamenu-section le REMOVE isVisible
    //.Megamenu-section con MISMO INDEX le ADD isVisible

    //.Header--hambur le ADD isActive

// handler: cerrarMegamenu
/* cross.addEventListener(`click`, (e)=>{

    links.forEach((_,j)=>{
        links[j].classList.remove(`isVisible`)
    })

    sections.forEach((_,k)=>{
        sections[k].classList.remove(`isVisible`)
    })

    cross.classList.remove(`isActive`)

    megamenu.classList.remove(`isOpen`)

}) */

//3. Cuando hago CLICK en .Header--hambur

    //.Header-main-menu le ADD isOpen

    //abrirMegamenu

    //.Header--hambur le REMOVE isActive

// handler: shrinkMegamenu
/* hambur.addEventListener(`click`, (e)=>{

    linksMenu.classList.add(`isOpen`)

    abrirMegamenu

    cross.classList.add(`isActive`)

    hambur.classList.remove(`isActive`)
}) */

//4. Cuando hago CLICK en CUALQUIER .Header--back

    //TODOS .Header-menu-link le REMOVE isActive
    //.Header-menu-link con MISMO INDEX le ADD isActive

    //TODOS .Megamenu-section le REMOVE isVisible
    //.Megamenu-section con MISMO INDEX le ADD isVisible


/* backs.forEach((_,i)=>{
    backs[i].addEventListener(`click`, ()=>{
        
        links.forEach((_,i)=>{
            links[i].classList.remove(`isActive`)
        })

        sections.forEach((_,i)=>{
            sections[i].classList.remove(`isVisible`)
        })
    })
}) */


/* SOLUCIÓN **********/

/* ((header)=>{ */ // IIFE not working?? + DOCLE CLICK FOR ACTIVATING EACH BUTTON/SCRIPT, BUT IF NOT DOBLE = NOT WORKING; WHY??
const header = document.querySelector(`.Header`)
const links = header.querySelectorAll(`.Header-menu-link`)
const linksMenu = header.querySelector(`.Header-main-menu`)
const cross = header.querySelector(`.Header--close`)
const hambur = header.querySelector(`.Header--hambur`)
const megamenu = header.querySelector(`.Header-megamenu`)
const sections = header.querySelectorAll(`.Megamenu-section`)
const backs = header.querySelectorAll(`.Header--back`)

const quitarActivos = ()=>{

    links.forEach((_,i)=>{
        links[i].classList.remove(`isActive`)
    })

    sections.forEach((_,i)=>{
        sections[i].classList.remove(`isVisible`)
    })
}

const abrirMegamenu = ()=>{

    links.forEach((_,i)=>{
        links[i].addEventListener(`click`, ()=>{

            quitarActivos()
        
            links[i].classList.add(`isActive`)
        
            cross.classList.add(`isActive`)
        
            megamenu.classList.add(`isOpen`)

            sections[i].classList.add(`isVisible`)
        })
    })
}

const cerrarMegamenu = ()=>{

    cross.addEventListener(`click`, ()=>{

        quitarActivos()

        linksMenu.classList.remove(`isOpen`)

        cross.classList.remove(`isActive`)

        megamenu.classList.remove(`isOpen`)

        hambur.classList.add(`isActive`)
    })
}

const shrinkMegamenu = ()=>{

    hambur.addEventListener(`click`, (e)=>{

        linksMenu.classList.add(`isOpen`)

        abrirMegamenu()

        cross.classList.add(`isActive`)

        hambur.classList.remove(`isActive`)
    })
}

links.forEach((_,i)=>{
    links[i].addEventListener(`click`, abrirMegamenu)})

cross.addEventListener(`click`, cerrarMegamenu)

hambur.addEventListener(`click`, shrinkMegamenu)

backs.forEach((_,i)=>{
    backs[i].addEventListener(`click`, quitarActivos)})
/* })(); */