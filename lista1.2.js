var teclado = require('prompt-sync')();
var raio = parseFloat(teclado("Digite o valor do raio do círculo: "));
var pi = 3.14159;
var area = pi * (raio * raio);
console.log("A=" + area);
