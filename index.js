import  Tabla  from "./Tabla.js";

const TITATOLISTA = [" ", "✖️", " ", " ", " ", " ", " ", " ", "⭕"]
let lepes = 0
new Tabla(TITATOLISTA, szuloElem);

window.addEventListener("katt", (event)=>{
    console.log(event.detail);
    TITATOLISTA[event.detail]= " "
    new Tabla(TITATOLISTA, szuloElem);
})