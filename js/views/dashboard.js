
export default function Dashboard() {
  // Cargar CSS dinámicamente
  const link = document.createElement('link');
  link.rel = 'stylesheet';
  link.href = './css/dashboard.css'; // ajusta la ruta si es necesario
  document.head.appendChild(link);

  const container = document.createElement('div');
  container.classList.add('dashboard-container');


  container.innerHTML = `
    <h2>Dashboard</h2>

    <div class="cards-container">
      <div class="card">
        <div class="card-icon">📦</div>
        <div class="card-info">
          <h3>Pedidos Totales</h3>
          <p class="number">124</p>
        </div>
      </div>
      <div class="card">
        <div class="card-icon">🛵</div>
        <div class="card-info">
          <h3>Entregas Hoy</h3>
          <p class="number">38</p>
        </div>
      </div>
      <div class="card">
        <div class="card-icon">⏳</div>
        <div class="card-info">
          <h3>Pedidos Pendientes</h3>
          <p class="number">12</p>
        </div>
      </div>
    </div>

    <div class="recent-section">
      <h3>Pedidos Recientes</h3>
      <ul class="recent-list">
        <li>Pedido #101 - Enviado</li>
        <li>Pedido #102 - Pendiente</li>
        <li>Pedido #103 - Enviado</li>
        <li>Pedido #104 - Cancelado</li>
      </ul>
    </div>
  `;

  return container;
}
