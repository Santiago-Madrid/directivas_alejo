"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
function (transacciones) {
    return transacciones.reduce((acc, cur) => {
        if (cur.tipo === "ingreso") {
            acc.ingreso += cur.monto;
        }
        else {
            acc.egreso += cur.monto;
        }
        return acc;
    }, { ingreso: 0, egreso: 0 });
}
