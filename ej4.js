/*
Escribe un documento html que permita ir introduciendo una serie indeterminada de números mientras su suma no supere 100. Cuando esto ocurra, se debe mostrar el total acumulado y el contador de cuantos números se han introducido
*/

let suma = 0;
let contador = 0;


while( suma <= 100) {
    let num = parseInt(prompt("Introduce un número:"));
    suma += num;
    contador++;
}

let mensaje = `Se ha introducido ${contador} números. Su suma es: ${suma}.`

document.getElementById("resultado").innerHTML = mensaje;

contador = 0;       // reinicia el contador