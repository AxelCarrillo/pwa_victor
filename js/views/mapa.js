export default function Mapa() {
  // --- Cargar CSS de Leaflet ---
  const leafletCSS = document.createElement('link');
  leafletCSS.rel = 'stylesheet';
  leafletCSS.href = 'https://unpkg.com/leaflet/dist/leaflet.css';
  document.head.appendChild(leafletCSS);

  // --- Cargar tu CSS local ---
  const localCSS = document.createElement('link');
  localCSS.rel = 'stylesheet';
  localCSS.href = './css/mapa.css'; // asegúrate de que la ruta sea correcta
  document.head.appendChild(localCSS);

  // --- Cargar JS de Leaflet ---
  const script = document.createElement('script');
  script.src = 'https://unpkg.com/leaflet/dist/leaflet.js';
  script.onload = initMap;
  document.body.appendChild(script);

  // --- Contenedor principal ---
  const container = document.createElement('div');
  container.classList.add('mapa-container');
  container.innerHTML = `
    <h2 class="mapa-title">Mapa de Ubicaciones</h2>
    <div id="map"></div>
  `;

  // --- Inicializar mapa ---
  function initMap() {
    const map = L.map('map').setView([19.4326, -99.1332], 13); // CDMX
    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution: '&copy; OpenStreetMap contributors'
    }).addTo(map);

    L.marker([19.4326, -99.1332])
      .addTo(map)
      .bindPopup('Ubicación principal')
      .openPopup();
  }

  return container;
}
