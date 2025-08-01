let teclado = require('prompt-sync')();

let horaInicial = parseInt(teclado("Hora inicial: "));
let horaFinal = parseInt(teclado("Hora final: "));

let duracao;

if (horaInicial < horaFinal) {
    duracao = horaFinal - horaInicial;
} else if (horaInicial > horaFinal) {
    duracao = 24 - horaInicial + horaFinal;
} else {
    duracao = 24;
}

console.log("O JOGO DUROU " + duracao + " HORA(S)");
