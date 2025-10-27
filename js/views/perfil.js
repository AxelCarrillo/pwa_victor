export default function Perfil() {
  // --- Cargar CSS dinámicamente ---
  const link = document.createElement('link');
  link.rel = 'stylesheet';
  link.href = './css/perfil.css';
  document.head.appendChild(link);

  // --- Crear contenedor principal ---
  const div = document.createElement('div');
  div.classList.add('perfil-container');

  // --- Generar o recuperar avatar aleatorio ---
  let avatarSeed = localStorage.getItem('perfilAvatarSeed');
  if (!avatarSeed) {
    avatarSeed = Math.floor(Math.random() * 1000);
    localStorage.setItem('perfilAvatarSeed', avatarSeed);
  }
  const avatarURL = `https://avatars.dicebear.com/api/bottts/${avatarSeed}.svg`;

  div.innerHTML = `
    <h2 class="perfil-title">Mi Perfil</h2>
    <p class="perfil-subtitle">Información personal y profesional.</p>

    <div class="perfil-card">
      <img src="${avatarURL}" alt="Foto de perfil" class="perfil-img">
      <div class="perfil-info">
        <p><strong>Nombre:</strong> Axel Carrillo</p>
        <p><strong>Edad:</strong> 22 años</p>
        <p><strong>Cargo:</strong> Estudiante de Tecnologías de la Información</p>
        <p><strong>Lugar de trabajo:</strong> Escuela Harvard</p>
        <p><strong>Email:</strong> axel.carrillo@example.com</p>
        <button class="perfil-button" id="editar-perfil">Editar Perfil</button>
      </div>
    </div>
  `;

  // --- Ejemplo de interacción ---
  const btnEditar = div.querySelector('#editar-perfil');
  btnEditar.addEventListener('click', () => {
    alert('Aquí podrías abrir un formulario para editar tu perfil.');
  });

  return div;
}
