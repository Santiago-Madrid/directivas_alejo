"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
function convertirUnidades(valor, desde, hacia) {
    const aMetros = {
        cm: 0.01,
        m: 1,
        km: 1000,
    };
    return (valor * aMetros[desde]) / aMetros[hacia];
}
const resultado1 = convertirUnidades(500, "cm", "m");
const resultado2 = convertirUnidades(2.5, "km", "m");
const resultado3 = convertirUnidades(1, "m", "cm");
const resultado4 = convertirUnidades(100, "m", "km");
console.log(resultado1);
console.log(resultado2);
console.log(resultado3);
console.log(resultado4);
