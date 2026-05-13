"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
function validarPago(pago) {
    switch (pago.metodo) {
        case "tarjeta":
            return !!(pago.numeroTarjeta && pago.cvv);
        case "transferencia":
            return !!(pago.banco && pago.numeroCuenta);
        case "efectivo":
            return true;
        default:
            return false;
    }
}
const pago1 = { metodo: "tarjeta", numeroTarjeta: "1234", cvv: "123" };
const pago2 = { metodo: "efectivo" };
const pago3 = { metodo: "transferencia", banco: "Banco XYZ", numeroCuenta: "5678" };
console.log(validarPago(pago1));
console.log(validarPago(pago2));
console.log(validarPago(pago3));
