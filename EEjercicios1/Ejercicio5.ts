type TipoCambio = "nombre" | "correo" | "password";

type CambioUsuario = {
  tipo: TipoCambio;
};

const cambios: CambioUsuario[] = [
  { tipo: "nombre" },
  { tipo: "correo" },
  { tipo: "password" },
  { tipo: "password" },
  { tipo: "correo" },
  { tipo: "correo" }
];

const resultado = resumirCambios(cambios);

console.log(resultado);

function resumirCambios(cambios: CambioUsuario[]) {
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