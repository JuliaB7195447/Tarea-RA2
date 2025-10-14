/*
Crea un documento html que solicite un nombre, la edad y escriba en el documento el mensaje:
"Hola ____, tienes ____ años, eres ---(mayor/menor) de edad.
*/

let nombre = prompt("Introduce tu nombre:");
let edad = parseInt(prompt("Introduce tu edad:"));
let mensaje = "";

if(edad >= 18) {
    mensaje = `Hola ${nombre}, tienes ${edad} años, eres mayor de edad.`;
}else if(edad > 0){
    mensaje = `Hola ${nombre}, tienes ${edad} años, eres menor de edad.`;
}else{
    mensaje = "Tu edad no puede ser igual o menor a 0. Introducela de nuevo.";
}

document.getElementById("resultado").innerHTML = mensaje;