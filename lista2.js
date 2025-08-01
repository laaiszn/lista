var teclado = require('prompt-sync')();
var numero = parseInt(teclado("Digite um número inteiro: "));
if (numero < 0) {
    console.log("NEGATIVO");
}
else {
    console.log("NAO NEGATIVO");
}
