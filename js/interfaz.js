'use strict';
const botonTema = document.querySelector('.boton-tema');
function actualizarTema() {
  const temaClaro = document.documentElement.dataset.bsTheme === 'light';
  botonTema.textContent = temaClaro ? 'Modo oscuro' : 'Modo claro';
  botonTema.setAttribute('aria-pressed', String(temaClaro));
  botonTema.setAttribute('aria-label', temaClaro ? 'Activar modo oscuro' : 'Activar modo claro');
}
actualizarTema();
botonTema.addEventListener('click', () => {
  const tema = document.documentElement.dataset.bsTheme === 'light' ? 'dark' : 'light';
  document.documentElement.dataset.bsTheme = tema;
  actualizarTema();
});
document.querySelector('.boton-menu').addEventListener('click', (event) => {
  const menuAbierto = document.querySelector('.menu-principal').classList.toggle('abierto');
  event.currentTarget.setAttribute('aria-expanded', String(menuAbierto));
});

const formularioAcceso = document.querySelector('#formulario-acceso');
if (formularioAcceso) {
  const campoNombre = document.querySelector('#nombre');
  const contenedorNombre = document.querySelector('#campo-nombre');
  const mensajeAcceso = document.querySelector('#mensaje-acceso');

  formularioAcceso.addEventListener('submit', (evento) => {
    evento.preventDefault();

    const esRegistro = evento.submitter.value === 'register';
    campoNombre.required = esRegistro;
    contenedorNombre.hidden = !esRegistro;
    document.querySelector('#contrasena').autocomplete = esRegistro ? 'new-password' : 'current-password';
    mensajeAcceso.textContent = '';

    if (!formularioAcceso.reportValidity()) return;

    mensajeAcceso.className = 'alert alert-info mb-0';
    mensajeAcceso.textContent = esRegistro
      ? 'Los datos son válidos. El registro todavía no está conectado.'
      : 'Los datos son válidos. El inicio de sesión no está conectado.';
  });
}
