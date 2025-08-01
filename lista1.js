var teclado = require('prompt-sync')();
var a = parseInt(teclado("Digite o primeiro n\u00FAmero inteiro: "), 10);
var b = parseInt(teclado("Digite o segundo n\u00FAmero inteiro: "), 10);
var soma = a + b;
console.log("A soma de ".concat(a, " e ").concat(b, " \u00E9: ").concat(soma));
