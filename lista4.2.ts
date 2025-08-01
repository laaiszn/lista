let teclado = require('prompt-sync')();

let n = parseInt(teclado("Digite um número: "));

for (let i = 1; i <= n; i++) {
    if (n % i === 0) {
        console.log(i);
    }
}
