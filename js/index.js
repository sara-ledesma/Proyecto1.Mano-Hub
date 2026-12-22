'use strict';


/* PROJECTS SLIDER */

//QUÉ QUIERO QUE OCURRA:

//CARROUSSEL BASE
    //galería horizontal de tarjetas (Card-a)
    //controlada manualmente por flechas (prev y next), tanto para alente como para atrás
    //controlada automáticamente, con rotación infinita (loop), en base a un temporizador de 7s
    //visualización del control automático a través de una barra horizontal blanca:
        //que cuando según se cumplen los 7s, la barra llena el 100% de su width    
        //y que cuando se reinicia el temporizador (0s) porque se ha pasado a la siguiente tarjeta, la barra también se reinicia (width: 0%)
        //de este mismo modo, cuando la flecha prev o next se active: el temporizador y la barra se reiniciarán

//CONCLUSIÓN:
    //carroussel horizontal con controles (prev y next) --> circulación horizontal derecha o izquierda infinita
    //animación automática rotativa (loop) con temporizador para visualizar cada tarjeta por 7s --> circulación horizontal derecha infinita
    //barra horizontal que representa en tiempo real el estado del temporizador (si 7s = width: 100%; si 0s = width: 0%;) --> prioriza la circulación automática, y tamibén responde a la manual (completar + reset)


let img = 0

const projects = document.querySelector(`.Portfolio-projects`)
const carrousselImg = projects.querySelectorAll(`.Carroussel-img`)
const carrousselWrapper = projects.querySelector(`.Carroussel-wrapper`)
const pageNext = projects.querySelector(`.Page-btn--next`)
const pagePrev = projects.querySelector(`.Page-btn--prev`)
const pageSpanActual = projects.querySelector(`.Page-span--actual`)
const pageSpanTotal = projects.querySelector(`.Page-span--total`)
const statusBar = projects.querySelector(`.Status-bar`)

console.log({projects,carrousselImg,carrousselWrapper,pageNext,pagePrev,pageSpanActual,pageSpanTotal,statusBar})

carrousselWrapper.style.width = `${100 * carrousselImg.length}%`
carrousselWrapper.style.gridTemplateColumns = `repeat(${carrousselImg.length}, 1fr)`
pageSpanTotal.innerHTML = carrousselImg.length
statusBar.classList.add(`isTransform`)

const carrousselNext = ()=>{
    statusBar.classList.remove(`isTransform`)
    img++
 
    if(img >= carrousselImg.length){
        img = 0
    }
    carrousselWrapper.style.translate = `-${img * (100 / carrousselImg.length)}%`
    pageSpanActual.innerHTML = img + 1
    setTimeout(()=>{
        statusBar.classList.add(`isTransform`)
    }, 100)
}

const carrousselPrev = ()=>{
    statusBar.classList.remove(`isTransform`)
    img--
 
    if(img < 0){
        img = carrousselImg.length - 1
    }
    carrousselWrapper.style.translate = `-${img * (100 / carrousselImg.length)}%`
    pageSpanActual.innerHTML = img + 1
    setTimeout(()=>{
        statusBar.classList.add(`isTransform`)
    }, 0)
}

pageNext.addEventListener(`click`, carrousselNext)
pagePrev.addEventListener(`click`, carrousselPrev)


let intervalo = setInterval(carrousselNext, 7000)

projects.addEventListener(`mouseover`, ()=>{
    clearInterval(intervalo)
})

projects.addEventListener(`mouseout`, ()=>{
    intervalo = setInterval(carrousselNext, 7000)
})