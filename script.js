let boton = document.getElementById("botonJuego")
let area = document.getElementById("areaJuego")
let contador = document.getElementById("contador")

let btnJugar = document.getElementById("btnJugar")

let nivelSelect = document.getElementById("nivel")
let nombreInput = document.getElementById("nombre")

let modalResultado = document.getElementById("modalResultado")
let mensajeResultado = document.getElementById("mensajeResultado")
let cerrarResultado = document.getElementById("cerrarResultado")

let modalDecision = document.getElementById("modalDecision")
let mensajeDecision = document.getElementById("mensajeDecision")

let btnContinuar = document.getElementById("btnContinuar")
let btnRendirse = document.getElementById("btnRendirse")

let intentos = 0
let maxIntentos = 0
let nombreJugador = ""

function configurarNivel(){

let nivel = nivelSelect.value

if(nivel==="facil") maxIntentos=7
if(nivel==="intermedio") maxIntentos=20
if(nivel==="dificil") maxIntentos=40

}

/* CUENTA REGRESIVA */

function iniciarCuenta(){

let numero=3

contador.innerText=numero

let intervalo=setInterval(()=>{

numero--

contador.innerText=numero

if(numero===0){

clearInterval(intervalo)

contador.innerText=""

boton.style.display="block"

boton.classList.add("respirar")

}

},1000)

}

/* ESTILO MAS ELEGANTE */

function cambiarEstilo(){

let colores=[
"#ff5252",
"#ff6f00",
"#ff4081",
"#7c4dff",
"#00c853",
"#2979ff"
]

if(Math.random()<0.25){

let tamaño = Math.random()*40 + 90

boton.style.width=tamaño+"px"
boton.style.height=tamaño+"px"

}

if(Math.random()<0.3){

let color = colores[Math.floor(Math.random()*colores.length)]

boton.style.background=`radial-gradient(circle at 30% 30%, ${color}, #5c0000)`

}

if(Math.random()<0.25){

boton.classList.add("burla")

setTimeout(()=>{
boton.classList.remove("burla")
},400)

}

}

/* MOVER BOTON */

function moverBoton(){

let ancho=area.clientWidth
let alto=area.clientHeight

let x=Math.random()*(ancho-150)
let y=Math.random()*(alto-150)

boton.style.left=x+"px"
boton.style.top=y+"px"

cambiarEstilo()

}

/* ESCAPE DEL CURSOR */

area.addEventListener("mousemove",(e)=>{

let rect=boton.getBoundingClientRect()

let distanciaX=Math.abs(e.clientX-rect.left)
let distanciaY=Math.abs(e.clientY-rect.top)

if(distanciaX<130 && distanciaY<130){

moverBoton()

}

})

/* CELULAR */

area.addEventListener("touchmove",()=>{

moverBoton()

})

/* RESULTADO */

function mostrarResultado(texto){

mensajeResultado.innerText=texto

modalResultado.style.display="flex"

}

cerrarResultado.onclick=()=>{

location.reload()

}

/* DECISION */

function preguntarDecision(texto){

mensajeDecision.innerText=texto

modalDecision.style.display="flex"

}

/* INTENTO */

function intento(){

if(intentos>=maxIntentos){

mostrarResultado(nombreJugador+" GANASTE!")

return

}

intentos++

if(maxIntentos===20 && intentos===15){

preguntarDecision(nombreJugador+" ¿Seguro que queres seguir?")
return

}

if(maxIntentos===40 && intentos===30){

preguntarDecision(nombreJugador+" ¿Seguro que queres seguir?")
return

}

moverBoton()

}

btnContinuar.onclick=()=>{

modalDecision.style.display="none"
moverBoton()

}

btnRendirse.onclick=()=>{

modalDecision.style.display="none"
mostrarResultado(nombreJugador+" PERDISTE")

}

boton.addEventListener("mouseenter",intento)
boton.addEventListener("touchstart",intento)

btnJugar.onclick=()=>{

nombreJugador=nombreInput.value

if(nombreJugador===""){

alert("Ingresa tu nombre")
return

}

configurarNivel()

document.querySelector(".pantallaInicio").style.display="none"

area.style.display="block"

iniciarCuenta()

}