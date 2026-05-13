type Rol = "admin" | "editor" | "visitante";

type Usuario = {
  nombre: string;
  edad: number;
  activo: boolean;
  rol: Rol;
};

function filtrarUsuarios(usuarios: Usuario[]): Usuario[] {
  return usuarios.filter(usuario =>
    usuario.edad <= 18 &&
    usuario.activo === false &&
    usuario.rol == "visitante"
  );
}

const usuarios: Usuario[] = [
  { nombre: "Ana", edad: 20, activo: true, rol: "admin" },
  { nombre: "Luis", edad: 17, activo: true, rol: "editor" },
  { nombre: "Carlos", edad: 25, activo: false, rol: "editor" },
  { nombre: "Marta", edad: 30, activo: true, rol: "visitante" },
  { nombre: "Sofía", edad: 22, activo: true, rol: "editor" }
];

const resultado = filtrarUsuarios(usuarios);

console.log(resultado); 