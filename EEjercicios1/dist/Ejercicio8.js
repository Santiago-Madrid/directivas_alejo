"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
function filtrarUsuarios(usuarios) {
    return usuarios.filter(usuario => usuario.edad <= 18 &&
        usuario.activo === false &&
        usuario.rol == "visitante");
}
const usuarios = [
    { nombre: "Ana", edad: 20, activo: true, rol: "admin" },
    { nombre: "Luis", edad: 17, activo: true, rol: "editor" },
    { nombre: "Carlos", edad: 25, activo: false, rol: "editor" },
    { nombre: "Marta", edad: 30, activo: true, rol: "visitante" },
    { nombre: "Sofía", edad: 22, activo: true, rol: "editor" }
];
const resultado = filtrarUsuarios(usuarios);
console.log(resultado);
