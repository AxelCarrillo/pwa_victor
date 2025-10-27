export async function showView(viewName) {
  const content = document.getElementById('content');
  content.innerHTML = ''; // Limpiar contenido actual

  try {
    // Import dinámico de la vista
    const module = await import(`./views/${viewName}.js`);

    // Verificar que la vista exporte una función
    if (typeof module.default === 'function') {
      content.appendChild(module.default());
    } else {
      content.innerHTML = `<p>Error: La vista "${viewName}" no exporta una función por defecto.</p>`;
    }
  } catch (err) {
    console.error(err);
    content.innerHTML = `<p>No se pudo cargar la vista "${viewName}".</p>`;
  }
}
