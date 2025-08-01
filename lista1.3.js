var teclado = require("prompt-sync")();
var A = parseInt(teclado("Digite o valor de A: "));
var B = parseInt(teclado("Digite o valor de B: "));
var C = parseInt(teclado("Digite o valor de C: "));
var D = parseInt(teclado("Digite o valor de D: "));
var diferenca = (A * B) - (C * D);
console.log("DIFERENCA = " + diferenca);
