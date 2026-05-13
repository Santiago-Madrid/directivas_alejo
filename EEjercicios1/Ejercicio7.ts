type Categoria = "alimentos" | "tecnologa" | "papeleria";

type Producto = {
  id: number;
  nombre: string;
  cantidad: number;
  categoria: Categoria;
};

function tieneBajoStock(producto: Producto): boolean {
  switch (producto.categoria) {
    case "alimentos":
      return producto.cantidad < 20;

    case "tecnologa":
      return producto.cantidad < 5;

    case "papeleria":
      return producto.cantidad < 50;
  }
}


const productos: Producto[] = [
  { id: 1, nombre: "Pan", cantidad: 10, categoria: "alimentos" },
  { id: 2, nombre: "compu", cantidad: 3, categoria: "tecnologa" },
  { id: 3, nombre: "Cuadernos", cantidad: 60, categoria: "papeleria" }
];

for (const producto of productos) {
  const bajoStock = tieneBajoStock(producto);

  console.log(producto.nombre, "¿bajo stock?", bajoStock);
}