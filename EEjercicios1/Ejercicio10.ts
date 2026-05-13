type Pago =
    | {
        metodo: "tarjeta";
        numeroTarjeta: string;
        cvv: string
    }
    | {
        metodo: "transferencia";
        banco: string;
        numeroCuenta: string
    }
    | {
        metodo: "efectivo"
    };

function validarPago(pago: Pago): boolean {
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

const pago1: Pago = { metodo: "tarjeta", numeroTarjeta: "1234", cvv: "123" };
const pago2: Pago = { metodo: "efectivo" };
const pago3: Pago = { metodo: "transferencia", banco: "Banco XYZ", numeroCuenta: "5678" };


console.log(validarPago(pago1));
console.log(validarPago(pago2));
console.log(validarPago(pago3));