type categorias = "tareas" | "quices" | "examen";

type calificacion = {
    estudianteId: number;
    materia: string;
    categoria: categorias;
    nota : number; 
}

function calcularPromedio(promedio: calificacion[], estudianteId: number){
    const suma = {
    tareas: 0,
    quices: 0,
    examen: 0
  };

  const conteo = {
    tareas: 0,
    quices: 0,
    examen: 0
  };

  for (const cal of promedio) {
      if (cal.estudianteId === estudianteId) {
          suma[cal.categoria] += cal.nota;
          conteo[cal.categoria]++;
      }
  }

  return {
    tareas: conteo.tareas ? suma.tareas / conteo.tareas : 0,
    quices: conteo.quices ? suma.quices / conteo.quices : 0,
    examen: conteo.examen ? suma.examen / conteo.examen : 0
  };
} 

const datos: calificacion[] = [
  { estudianteId: 1, materia: "Math", categoria: "quices", nota: 4 },
  { estudianteId: 1, materia: "Math", categoria: "quices", nota: 3 },
  { estudianteId: 1, materia: "Math", categoria: "tareas", nota: 5 },
  { estudianteId: 1, materia: "Math", categoria: "examen", nota: 4 },
  { estudianteId: 2, materia: "Math", categoria: "tareas", nota: 2 }
];

const resultado = calcularPromedio(datos,2);

console.log(resultado);

