var teclado = require('prompt-sync')();
var x = parseInt(teclado("Digite um número entre 1 e 1000: "));
for (var i = 1; i <= x; i++) {
    if (i % 2 !== 0) {
        console.log(i);
    }
}
