
let teclado = require("prompt-sync")();


let numero: number = parseInt(teclado("Digite um número inteiro positivo: "));


for (let i = 1; i <= numero; i++) {
    let quadrado = i * i;
    let cubo = i * i * i;

    console.log(i + " " + quadrado + " " + cubo);
}
