var teclado = require('prompt-sync')();
var alcool = 0;
var gasolina = 0;
var diesel = 0;
var codigo = parseInt(teclado("Digite o código (1-Álcool, 2-Gasolina, 3-Diesel, 4-Fim): "));
while (codigo != 4) {
    if (codigo == 1) {
        alcool++;
    }
    else if (codigo == 2) {
        gasolina++;
    }
    else if (codigo == 3) {
        diesel++;
    }
    codigo = parseInt(teclado("Digite o código (1-Álcool, 2-Gasolina, 3-Diesel, 4-Fim): "));
}
console.log("MUITO OBRIGADO");
console.log("Alcool: " + alcool);
console.log("Gasolina: " + gasolina);
console.log("Diesel: " + diesel);
