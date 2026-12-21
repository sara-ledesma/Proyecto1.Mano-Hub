'use strict'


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


// !! ALTERNATIVA:
    //simple carroussel de control manual a base de botones prev y next, sin temporizador ni barra de estado/tiempo del mismo.


let img = 0

const carrousselImg = document.querySelectorAll(`.Carroussel-img`)
const carrousselWrapper = document.querySelector(`.Carroussel-wrapper`)
const pageNext = document.querySelector(`.Page-btn--next`)
const pagePrev = document.querySelector(`.Page-btn--prev`)
const pageSpanActual = document.querySelector(`.Page-span--actual`)
const pageSpanTotal = document.querySelector(`.Page-span--total`)
const statusBar = document.querySelector(`.Status-bar`)
console.log({carrousselImg,carrousselWrapper,pageNext,pagePrev,pageSpanActual,pageSpanTotal,statusBar})

carrousselWrapper.style.width = `${100 * carrousselImg.length}%`
carrousselWrapper.style.gridTemplateColumns = `repeat(${carrousselImg.length}, 1fr)`

pageSpanTotal.innerHTML = carrousselImg.length

const carrousselNext = ()=>{
    img++
 
    if(img >= carrousselImg.length){
        img = 0
    }
    carrousselWrapper.style.translate = `-${img * (100 / carrousselImg.length)}%`
    pageSpanActual.innerHTML = img + 1
    statusBar.style.transform = `scaleX(100%)`
}

pageNext.addEventListener(`click`, carrousselNext)
setInterval(carrousselNext, 7000)

const carrousselPrev = ()=>{
    img--
 
    if(img < 0){
        img = carrousselImg.length
    }
    carrousselWrapper.style.translate = `${100 / carrousselImg.length}%`
    pageSpanActual.innerHTML = img
    statusBar.style.width = `0%`
    statusBar.style.transition = `all .1s linear`
}

pagePrev.addEventListener(`click`, carrousselPrev)
setInterval(carrousselNext, 7000)