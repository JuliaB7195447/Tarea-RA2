/*
Crea un documento html que solicite al usuario un número y se escriba en el documento la suma de los números del 1 al número introducido (por ejemplo si introduce un 4, escribirá en el documento "La suma de los números del 1 al 4 es 10"). Comprueba previamente que han introducido un número y no una letra, para ello investiga el uso de la función isNaN, y muestra un error en este caso.
*/


let numero = prompt("Introduce un número:");
let mensaje ="";
let suma = 0;

if (isNaN(numero)){
    mensaje = "No se ha introducido un número.";
}else {
    for(let i = 1; i<=numero; i++){
        suma += i;
    }
    mensaje = `La suma de los números de 1 a ${numero} es: ${suma}.`
}

document.getElementById("resultado").innerHTML = mensaje;