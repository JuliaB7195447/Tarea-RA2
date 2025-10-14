/*
Crea un documento html que solicite al usuario tres números por separado,
y se escriba en el documento cual de los números introducidos es menor.
*/

let num1 = parseInt(prompt("Introduce 1º número:"));
let num2 = parseInt(prompt("Introduce 2º número:"));
let num3 = parseInt(prompt("Introduce 3º número:"));
let menor;

if (num1 <= num2 && num1 <= num3){
    menor = num1;
}else if (num2 <= num1 && num2 <= num3){
    menor = num2;
}else {
    menor = num3;  
}

mensaje = `El número menor es: ${menor}`;

document.getElementById("resultado").innerHTML = mensaje;