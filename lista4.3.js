var teclado = require("prompt-sync")();
var numero = parseInt(teclado("Digite um número inteiro positivo: "));
for (var i = 1; i <= numero; i++) {
    var quadrado = i * i;
    var cubo = i * i * i;
    console.log(i + " " + quadrado + " " + cubo);
}
