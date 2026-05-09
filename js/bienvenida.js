// PARA PANTALLA DE BIENVENIDA DE INDEX.HTML
function irATemas() {
  const bienvenida = document.getElementById("bienvenida");
  const temas = document.getElementById("temas");

  bienvenida.classList.add("salida");

  setTimeout(() => {
    bienvenida.classList.remove("activa"); // 👈 quitar activa
    temas.classList.add("activa");
  }, 400); // igual al transition del CSS
}