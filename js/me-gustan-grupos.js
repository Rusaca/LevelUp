'use strict';

// La selección se conserva en sessionStorage mientras dure esta pestaña.
const claveFavoritos = 'levelup-grupos-favoritos';
const botonesMeGusta = [...document.querySelectorAll('[data-me-gusta-grupo]')];
const gruposConocidos = new Set(botonesMeGusta.map(boton => boton.dataset.meGustaGrupo));
const listaFavoritos = document.getElementById('grupos-favoritos');
const estadoFavoritos = document.getElementById('estado-favoritos');
let gruposFavoritos = new Set();

function mostrarFavoritos() {
  botonesMeGusta.forEach(boton => {
    const seleccionado = gruposFavoritos.has(boton.dataset.meGustaGrupo);
    const nombre = boton.closest('article').querySelector('h2').textContent;
    boton.setAttribute('aria-pressed', String(seleccionado));
    boton.setAttribute('aria-label', `${seleccionado ? 'Quitar de Mis grupos' : 'Añadir a Mis grupos'}: ${nombre}`);
    boton.title = seleccionado ? 'Quitar de Mis grupos' : 'Añadir a Mis grupos';
  });
  if (listaFavoritos) {
    listaFavoritos.querySelectorAll('[data-id-grupo]').forEach(item => {
      item.hidden = !gruposFavoritos.has(item.dataset.idGrupo);
    });
    document.getElementById('sin-grupos-favoritos').hidden = gruposFavoritos.size > 0;
  }
}

function cargarFavoritos() {
  try {
    const guardado = JSON.parse(sessionStorage.getItem(claveFavoritos) || '[]');
    gruposFavoritos = new Set(Array.isArray(guardado) ? guardado.filter(id => gruposConocidos.has(id)) : []);
  } catch {
    gruposFavoritos = new Set();
  }
  mostrarFavoritos();
}

botonesMeGusta.forEach(boton => {
  boton.addEventListener('click', () => {
    const id = boton.dataset.meGustaGrupo;
    const siguiente = new Set(gruposFavoritos);
    siguiente.has(id) ? siguiente.delete(id) : siguiente.add(id);
    try {
      sessionStorage.setItem(claveFavoritos, JSON.stringify([...siguiente]));
    } catch {
      estadoFavoritos.classList.remove('visually-hidden');
      estadoFavoritos.textContent = 'No se ha podido guardar la selección en esta pestaña. Permite el almacenamiento de sesión o abre el proyecto con Live Server.';
      return;
    }
    gruposFavoritos = siguiente;
    const nombre = boton.closest('article').querySelector('h2').textContent;
    mostrarFavoritos();
    estadoFavoritos.classList.add('visually-hidden');
    estadoFavoritos.textContent = `${nombre}: ${siguiente.has(id) ? 'añadido a' : 'eliminado de'} Mis grupos.`;
    if (listaFavoritos && !siguiente.has(id)) {
      const siguienteBoton = botonesMeGusta.find(candidato => siguiente.has(candidato.dataset.meGustaGrupo));
      (siguienteBoton || document.querySelector('#mis-grupos a')).focus();
    }
  });
});

cargarFavoritos();
// Actualiza los corazones también al volver con Atrás/Adelante del navegador.
window.addEventListener('pageshow', cargarFavoritos);
