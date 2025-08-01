let teclado = require('prompt-sync')();

let a = parseInt(teclado(`Digite o primeiro número inteiro: `), 10);
let b = parseInt(teclado(`Digite o segundo número inteiro: `), 10);

let soma = a + b;
console.log(`A soma de ${a} e ${b} é: ${soma}`);

