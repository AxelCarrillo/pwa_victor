import { showView } from './js/router.js';
import './js/sw-register.js';

// Agregar evento a todos los botones de navegación
document.querySelectorAll('nav button').forEach(btn => {
  btn.addEventListener('click', () => {
    const view = btn.dataset.view;
    showView(view); // Llama a router.js para mostrar la vista
  });
});

// Mostrar dashboard por defecto al cargar
showView('dashboard');
