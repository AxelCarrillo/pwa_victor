export default function Tracking() {
  // --- Cargar CSS dinámicamente ---
  const link = document.createElement('link');
  link.rel = 'stylesheet';
  link.href = './css/tracking.css';
  document.head.appendChild(link);

  // --- Crear contenedor principal ---
  const div = document.createElement('div');
  div.classList.add('tracking-container');

  div.innerHTML = `
    <h2 class="tracking-title">Seguimiento de Entregas</h2>
    <p class="tracking-subtitle">Visualiza el estado de todas tus entregas en tiempo real.</p>
    <br><br>
    <div class="tracking-cards" id="tracking-cards"></div>
  `;

  const cardContainer = div.querySelector('#tracking-cards');

  // --- Datos de ejemplo aleatorios ---
  const estados = ['En tránsito', 'Entregado', 'Pendiente', 'Cancelado', 'Retrasado'];
  const nombres = ['Luis Pérez', 'Ana Gómez', 'Carlos Ruiz', 'María López', 'José Martínez'];
  const calles = ['Av. Reforma 123', 'Calle Juárez 45', 'Av. Insurgentes 678', 'Calle Hidalgo 90', 'Av. Universidad 101'];

  // --- Generar 10 entregas aleatorias ---
  for (let i = 1; i <= 10; i++) {
    const destinatario = nombres[Math.floor(Math.random() * nombres.length)];
    const direccion = calles[Math.floor(Math.random() * calles.length)];
    const estado = estados[Math.floor(Math.random() * estados.length)];
    const fecha = `2025-10-${Math.floor(Math.random() * 30 + 1)}`;
    const hora = `${Math.floor(Math.random() * 24).toString().padStart(2,'0')}:${Math.floor(Math.random() * 60).toString().padStart(2,'0')}`;
    const comentarios = estado === 'Entregado' ? 'Entrega completada con éxito' : 'Pendiente de seguimiento';

    const card = document.createElement('div');
    card.classList.add('tracking-card');
    card.innerHTML = `
      <h3>Entrega #${i}</h3>
      <p><strong>Destinatario:</strong> ${destinatario}</p>
      <p><strong>Dirección:</strong> ${direccion}</p>
      <p><strong>Estado:</strong> ${estado}</p>
      <p><strong>Fecha:</strong> ${fecha}</p>
      <p><strong>Hora:</strong> ${hora}</p>
      <p><strong>Comentarios:</strong> ${comentarios}</p>
      <button class="tracking-button">Ver Detalles</button>
    `;
    cardContainer.appendChild(card);
  }

  // --- Interacción de botones ---
  const buttons = div.querySelectorAll('.tracking-button');
  buttons.forEach((btn, index) => {
    btn.addEventListener('click', () => {
      alert(`Detalles de la entrega #${index + 1}`);
    });
  });

  return div;
}
