'use strict'

/* DUDAS :: RESPUESTAS
    Animaciones e interacciones: 
        - Paginación automática
        - Status bar (reacciona a la navegación y/o la controla por tiempo)
        - Control de navegación (flechas concretas y slider libre al mismo tiempo)
    --> JS aquí, ej. + CLASES FUTURAS

    Me resulta más fácil hacer un corte de @media para 1200px por el menú algunos otros elementos, según el diseño original, y luego los estándar de 768px (tablet y móvil horizontal) y 480px (móvil). ¿Son muchos cortes de screen o así también es una buena práctica?
    --> Rediseñar con responsive de lados por padding: escritorio.W 120px/tablet.H 80px/tablet.V movil.H 40px/movil.V 16px

    ¿Cómo evitar partir las palabras en guiones?: estuve buscando y por ahora encontré que  "word-break: keep-all;" y "text-wrap: balance;" deberían funcionar, pero no lo hacen.
    --> Quitar hyphen ... en reset body !! PERO tenr cuidado con desborde y barra lateral en menores pantallas
    
    ¿El botón Back-top se puede dejar con el href="#", que ya así mismo vuelve siempre en la página que se encuentra al principio del todo directamente, que es su única función? ¿O hace falta hacerlo con JS? 
    --> Crear div dentro de main de cada pag. display: none; con #Back-top y linkar en href del botón
    
    ¿Sería mala praxis esconder algunos elementos en otros dispositivos? Por ejemplo: en ordenador, el Megamenú tiene una featured image en cada sección, pero en móvil no creo que "quepa" o que sea "necesaria", entonces estaba pensando en esconderla solo ahí. 
    --> Mejor evitarlo. Si lo que se esconde es puramente decorativo y no aporta información... se puede valorar. !!NORMAL tener scroll en side-menu en móvil
    
    No se me ven los .svg y estuve buscando también como arreglarlo, pero no encuentro una solución clara. He revisado los archivos y el css y no debería haber problema, pero siguen sin verse :( ¿Alguna idea del problema?
    --> Poner directamente el texto-fuente de cada .svg, con sus propiedades en HTML, y en css la clase acomoda !!BIEN para editar al gusto.
    
    ¿Es necesario tener un formulario en el proyecto final?
    --> ???
*/




/* HEADER Y MEGAMENU */

//Cuando hago CLICK en CUALQUIER .Header-menu-link

    //TODOS .Header-menu-link le REMOVE isActive
    //.Header-menu-link con MISMO INDEX le ADD isActive

    //.Header--close le ADD isActive

    //.Header-megamenu le ADD isOpen

    //TODOS .Megamenu-section le REMOVE isVisible
    //.Megamenu-section con MISMO INDEX le ADD isVisible


//Cuando hago CLICK en .Header--close

    //TODOS .Header-menu-link le REMOVE isActive

    //.Header--close le REMOVE isActive

    //.Header-megamenu le REMOVE isOpen



const links = document.querySelectorAll(`.Header-menu-link`)
const cross = document.querySelector(`.Header--close`)
const megamenu = document.querySelector(`.Header-megamenu`)
const sections = document.querySelectorAll(`.Megamenu-section`)
console.log({links,cross,megamenu,sections})


links.forEach((_,i)=>{
    links[i].addEventListener(`click`, (e)=>{

        links.forEach((_,i)=>{
            links[i].classList.remove(`isActive`)
        })
        links[i].classList.add(`isActive`)

        cross.classList.add(`isActive`)

        megamenu.classList.add(`isOpen`)

        sections.forEach((_,i)=>{
            sections[i].classList.remove(`isVisible`)
        })
        sections[i].classList.add(`isVisible`)
    })
})

cross.addEventListener(`click`, (e)=>{

    links.forEach((_,i)=>{
        links[i].classList.remove(`isActive`)
    })

    cross.classList.remove(`isActive`)

    megamenu.classList.remove(`isOpen`)

})



/* Hero slider, Projects slider, Promo slider & Works slider */

//Escribir...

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
    statusBar.style.transform = `scaleX(${img * (100 / carrousselImg.length)}%)`
}

pageNext.addEventListener(`click`, carrousselNext)
setInterval(carrousselNext, 7000)

/* const carrousselPrev = ()=>{
    img--
 
    if(img <= carrousselImg.length){
        img = carrousselImg.length
    }
    carrousselWrapper.style.translate = `${img * (100 / carrousselImg.length)}%`
    pageSpanActual.innerHTML = img - 1
    statusBar.style.transform = `scaleX(0)`
}

pagePrev.addEventListener(`click`, carrousselPrev)
setInterval(carrousselPrev, 0)
 */