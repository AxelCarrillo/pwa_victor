export default function Gestion() {
  // --- Cargar CSS dinámicamente ---
  const link = document.createElement('link');
  link.rel = 'stylesheet';
  link.href = './css/gestion.css'; // asegúrate que la ruta sea correcta
  document.head.appendChild(link);

  // --- Crear contenedor principal ---
  const div = document.createElement('div');
  div.classList.add('gestion-container');

  div.innerHTML = `
    <h2 class="gestion-title">Gestión</h2>
    <p class="gestion-subtitle">Administrar pedidos y usuarios de manera eficiente.</p>

    <div class="gestion-cards">
      <div class="gestion-card">
        <h3>Pedidos</h3>
        <p>Revisar, actualizar o eliminar pedidos existentes.</p>
        <button class="gestion-button" id="btn-pedidos">Ir a Pedidos</button>
      </div>
      <div class="gestion-card">
        <h3>Usuarios</h3>
        <p>Ver detalles, agregar nuevos usuarios o gestionar roles.</p>
        <button class="gestion-button" id="btn-usuarios">Ir a Usuarios</button>
      </div>
    </div>
  `;

  // --- Ejemplo de interacción con botones ---
  const btnPedidos = div.querySelector('#btn-pedidos');
  const btnUsuarios = div.querySelector('#btn-usuarios');

  btnPedidos.addEventListener('click', () => {
    alert('Aquí puedes ir a la sección de Pedidos.');
  });

  btnUsuarios.addEventListener('click', () => {
    alert('Aquí puedes ir a la sección de Usuarios.');
  });

  return div;
}
