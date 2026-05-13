type types = "texto" | "numero" | "email";


type CampoFormulario = {
    nombre: string;
    type: types;
    valor: string | number;
}

const campos: CampoFormulario[] = [
  { nombre: "nombre", type: "texto", valor: "Juan" },
  { nombre: "edad", type: "numero", valor: 25}, 
  { nombre: "correo", type: "email", valor: "correo@mal." }, 
  { nombre: "activo", type: "numero", valor: 10 } 
];

const resultado = validarCampos(campos);

console.log("Campos inválidos:", resultado);
function validarCampos(campos: CampoFormulario[]): string[] {

    const invalidos: string[] = [];

    for (const campo of campos) {
        const { nombre, type, valor } = campo;

        let esValido = true;

        switch (type) {
            case "texto":
                esValido = typeof valor === "string" && valor.trim().length > 0;
                break;

            case "numero":
                esValido = typeof valor === "number";
                break;

            case "email":
                if (typeof valor === "string" && valor.includes("@") && valor.includes(".")) {
                    esValido = true;
                } else {
                    esValido = false;
                }
                break;
        }

        if (!esValido) {
            invalidos.push(nombre);
        }
    }

    return invalidos;
}