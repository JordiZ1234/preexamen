let btn = document.querySelector("#btn")
let resultado = document.querySelector("#resultado")
let limpiar = document.querySelector("#limpiar")
let selector = document.querySelector("#selector-año")
let insertar = document.querySelector("#insertar")
let alumnos = document.querySelector("#alumnos")
let input = document.querySelector("#input")
let inputImagen = document.querySelector("#inputImagen")
let div = document.querySelector("#div")
let guitarrasdisponibles = document.querySelector("#guitarrasdisponibles")
let inputG = document.querySelector("#inputG")
let selectACEL = document.querySelector("#selectACEL")
let inG = document.querySelector("#inG")
let inputModelo = document.querySelector("#inputModelo")
let inputPrecio = document.querySelector("#inputPrecio")

const guitarras = [
  {
    id: 1,
    marca: "Fender",
    modelo: "Stratocaster",
    tipo: "Eléctrica",
    precio: 1200
  },
  {
    id: 2,
    marca: "Gibson",
    modelo: "Les Paul",
    tipo: "Eléctrica",
    precio: 1800
  },
  {
    id: 3,
    marca: "Yamaha",
    modelo: "FG800",
    tipo: "Acústica",
    precio: 250
  },
 {
    id: 4,
    marca: "Fender",
    modelo: "Telecaster",
    tipo: "Eléctrica",
    precio: 1200
  },
 ];


function mostrar(){
    console.log("boton pulsado")
    resultado.innerHTML=("Texto desde JS")
    resultado.classList.add("divContenido")
}
btn.addEventListener("click", mostrar)

function limpieza(){
    resultado.classList.remove("divContenido")
    resultado.innerHTML=("")
}

limpiar.addEventListener("click", limpieza)


function nombre(){
    if(selector.value == "SMX2"){
        alumnos.innerHTML = (input.value + " SMX2")
    } else if (selector.value == "DAW2"){
        alumnos.innerHTML = (input.value + " DAW2")
    }
    div.innerHTML = `<img src="${inputImagen.value}" alt="">`
}

insertar.addEventListener("click", nombre)


function pintarGuitarras(){
    for(let i = 0; i < guitarras.length; i++){
        guitarrasdisponibles.innerHTML += `<div class = "guitarras">${guitarras[i].id}</div>` 
        guitarrasdisponibles.innerHTML += `<div class = "guitarras">${guitarras[i].marca}</div>` 
        guitarrasdisponibles.innerHTML += `<div class = "guitarras">${guitarras[i].modelo}</div>`  
        guitarrasdisponibles.innerHTML += `<div class = "guitarras">${guitarras[i].tipo}</div>` 
        guitarrasdisponibles.innerHTML += `<div class = "guitarras">${guitarras[i].precio}</div>` 
    }
}


pintarGuitarras(pintarGuitarras)


function añadir(){
    guitarras.push({ id: length + 1, marca: inputG.value, modelo: inputModelo.value, tipo: selectACEL.value, precio: Number(inputPrecio.value), })
    guitarrasdisponibles.innerHTML = ""
    for(let i = 0; i < guitarras.length; i++){
        guitarrasdisponibles.innerHTML += `<div class = "guitarras">${guitarras[i].id}</div>` 
        guitarrasdisponibles.innerHTML += `<div class = "guitarras">${guitarras[i].marca}</div>` 
        guitarrasdisponibles.innerHTML += `<div class = "guitarras">${guitarras[i].modelo}</div>`  
        guitarrasdisponibles.innerHTML += `<div class = "guitarras">${guitarras[i].tipo}</div>` 
        guitarrasdisponibles.innerHTML += `<div class = "guitarras">${guitarras[i].precio}</div>` 
    }

}

inG.addEventListener("click", añadir)