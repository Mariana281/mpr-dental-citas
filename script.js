function registrarPaciente(){

let nombre=document.getElementById("nombre").value

localStorage.setItem("paciente",nombre)

window.location.href="paciente.html"

}

if(document.getElementById("bienvenida")){

let nombre=localStorage.getItem("paciente")

document.getElementById("bienvenida").innerHTML="Bienvenido "+nombre

}

function agendar(){

let servicio=document.getElementById("servicio").value
let fecha=document.getElementById("fecha").value
let hora=document.getElementById("hora").value
let paciente=localStorage.getItem("paciente")

let citas=JSON.parse(localStorage.getItem("citas"))||[]

citas.push({paciente,servicio,fecha,hora})

localStorage.setItem("citas",JSON.stringify(citas))

document.getElementById("mensaje").innerHTML="Cita registrada correctamente"

}

function loginDoctor(){

let user=document.getElementById("user").value
let pass=document.getElementById("pass").value

if(user==="doctor" && pass==="1234"){

window.location.href="doctor.html"

}else{

alert("Usuario o contraseña incorrectos")

}

}

if(document.getElementById("listaCitas")){

let citas=JSON.parse(localStorage.getItem("citas"))||[]

let lista=document.getElementById("listaCitas")

let limpieza=0
let ortodoncia=0

citas.forEach((cita,index)=>{

let li=document.createElement("li")

li.innerHTML=cita.paciente+" | "+cita.servicio+" | "+cita.fecha+" | "+cita.hora+
" <button onclick='eliminar("+index+")'>Eliminar</button>"

lista.appendChild(li)

if(cita.servicio==="Limpieza dental") limpieza++
if(cita.servicio==="Ortodoncia") ortodoncia++

})

document.getElementById("totalCitas").innerHTML=citas.length
document.getElementById("limpieza").innerHTML=limpieza
document.getElementById("ortodoncia").innerHTML=ortodoncia

}

function eliminar(index){

let citas=JSON.parse(localStorage.getItem("citas"))||[]

citas.splice(index,1)

localStorage.setItem("citas",JSON.stringify(citas))

location.reload()

}

function cerrarSesion(){

window.location.href="index.html"

}