const { actualizarDatos } = require("./app");

test("Debe actualizar el nombre, carne y fecha ingresados por el usuario", () => {
  document.body.innerHTML = `
    <span id="nombre">Cristian Alexander Claudio Del Valle</span>
    <span id="carne">0904-19-4013</span>
    <span id="fecha">20/06/2026</span>

    <input id="inputNombre" value="Ingeniero Victor">
    <input id="inputCarne" value="2026001">
    <input id="inputFecha" value="2026-06-20">
  `;

  actualizarDatos();

  expect(document.getElementById("nombre").textContent).toBe("Ingeniero Victor");
  expect(document.getElementById("carne").textContent).toBe("2026001");
  expect(document.getElementById("fecha").textContent).toBe("2026-06-20");
});