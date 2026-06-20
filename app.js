function actualizarDatos() {
  const nombre = document.getElementById("inputNombre").value;
  const carne = document.getElementById("inputCarne").value;
  const fecha = document.getElementById("inputFecha").value;

  if (nombre) {
    document.getElementById("nombre").textContent = nombre;
  }

  if (carne) {
    document.getElementById("carne").textContent = carne;
  }

  if (fecha) {
    document.getElementById("fecha").textContent = fecha;
  }
}

module.exports = { actualizarDatos };