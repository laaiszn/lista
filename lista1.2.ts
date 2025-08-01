let teclado = require('prompt-sync')();

let raio = parseFloat(teclado("Digite o valor do raio do círculo: "));
let pi = 3.14159;

let area = pi * (raio * raio);

console.log("A=" + area);
