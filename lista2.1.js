var teclado = require('prompt-sync')();
var horaInicial = parseInt(teclado("Hora inicial: "));
var horaFinal = parseInt(teclado("Hora final: "));
var duracao;
if (horaInicial < horaFinal) {
    duracao = horaFinal - horaInicial;
}
else if (horaInicial > horaFinal) {
    duracao = 24 - horaInicial + horaFinal;
}
else {
    duracao = 24;
}
console.log("O JOGO DUROU " + duracao + " HORA(S)");
