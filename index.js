const { registrar, leer } = require("./operaciones");

const argumentos = process.argv;
const operacion = argumentos[2];

if (operacion === "registrar") {
  const nombre = argumentos[3];
  const edad = argumentos[4];
  const animal = argumentos[5];
  const color = argumentos[6];
  const enfermedad = argumentos[7];

  registrar(nombre, edad, animal, color, enfermedad);
}

if (operacion === "leer") {
  leer();
}
