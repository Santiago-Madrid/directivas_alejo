"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const cambios = [
    { tipo: "nombre" },
    { tipo: "correo" },
    { tipo: "password" },
    { tipo: "password" },
    { tipo: "correo" },
    { tipo: "correo" }
];
const resultado = resumirCambios(cambios);
console.log(resultado);
function resumirCambios(cambios) {
    const resumen = {
        nombre: 0,
        correo: 0,
        password: 0
    };
    for (const cambio of cambios) {
        switch (cambio.tipo) {
            case "nombre":
                resumen.nombre++;
                break;
            case "correo":
                resumen.correo++;
                break;
            case "password":
                resumen.password++;
                break;
        }
    }
    return resumen;
}
