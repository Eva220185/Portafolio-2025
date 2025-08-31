// ---- Mezclar certificados aleatoriamente ----
function shuffleCertificados() {
  const container = document.getElementById("certificadosContainer");
  if (!container) return;

  const tarjetas = Array.from(container.querySelectorAll(".certificado-card"));

  // Mezclar aleatoriamente (Fisher-Yates)
  for (let i = tarjetas.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [tarjetas[i], tarjetas[j]] = [tarjetas[j], tarjetas[i]];
  }

  // Limpiar y volver a agregar en orden aleatorio
  container.innerHTML = "";
  tarjetas.forEach(card => container.appendChild(card));
}

// Ejecutar al cargar
window.addEventListener("load", () => {
  shuffleCertificados();
  // Reorganizar cada 2 segundos (puedes ajustar el tiempo)
  setInterval(shuffleCertificados, 2000);
});


// ---- Funcionalidad de comentarios ----
document.addEventListener('DOMContentLoaded', function () {
  const formulario = document.getElementById('comentarioForm');
  const contenedorComentarios = document.getElementById('comentarios');

  if (!formulario || !contenedorComentarios) return;

  // Mostrar comentario en DOM
  function mostrarComentarioEnDOM(nombre, comentario, fecha) {
    const nuevoComentarioDiv = document.createElement('div');
    nuevoComentarioDiv.classList.add('comentario');
    nuevoComentarioDiv.innerHTML = `
      <p><strong>${nombre}:</strong> <small>${fecha}</small></p>
      <p>${comentario}</p>
      <hr>
    `;
    contenedorComentarios.prepend(nuevoComentarioDiv);
  }

  // Cargar comentarios desde localStorage
  function cargarComentarios() {
    const comentariosGuardados = JSON.parse(localStorage.getItem('misComentarios')) || [];
    comentariosGuardados.forEach(comentario => {
      mostrarComentarioEnDOM(comentario.nombre, comentario.texto, comentario.fecha);
    });
  }

  // Guardar comentario en localStorage
  function guardarComentario(comentarioObj) {
    const comentariosGuardados = JSON.parse(localStorage.getItem('misComentarios')) || [];
    comentariosGuardados.push(comentarioObj);
    localStorage.setItem('misComentarios', JSON.stringify(comentariosGuardados));
  }

  // Inicializar comentarios
  cargarComentarios();

  // Evento submit
  formulario.addEventListener('submit', function (event) {
    event.preventDefault();

    const nombre = document.getElementById('nombre').value.trim();
    const comentarioTexto = document.getElementById('comentario').value.trim();
    const fechaActual = new Date().toLocaleString('es-AR');

    if (nombre === '' || comentarioTexto === '') {
      alert('Por favor completá todos los campos.');
      return;
    }

    // Validación de seguridad
    const regex = /^[a-zA-ZÀ-ÿ0-9\s.,]+$/;
    if (!regex.test(comentarioTexto)) {
      alert('Solo se permiten letras, números, espacios, puntos y comas en el comentario.');
      return;
    }

    // Confirmación
    if (confirm("Su comentario será enviado. ¿Desea continuar?")) {
      const nuevoComentarioObj = {
        nombre: nombre,
        texto: comentarioTexto,
        fecha: fechaActual
      };

      guardarComentario(nuevoComentarioObj);
      mostrarComentarioEnDOM(nombre, comentarioTexto, fechaActual);
      formulario.reset();
    }
  });
});


// ---- Reproducción automática del video cuando aparece ----
document.addEventListener("DOMContentLoaded", () => {
  const container = document.querySelector(".video-container");
  const video = document.getElementById("miVideo");
  if (!container || !video) return;

  video.muted = true;
  video.setAttribute("playsinline","");

  const io = new IntersectionObserver((entries, obs) => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        container.classList.add("visible");
        const p = video.play();
        if (p && typeof p.catch === "function") p.catch(() => {});
        obs.disconnect();
      }
    });
  }, { threshold: 0.25 });

  io.observe(container);
});


// ---- Animación aleatoria de logos de herramientas ----
document.addEventListener("DOMContentLoaded", () => {
  const container = document.querySelector(".herramientas-logos");
  if (!container) return;

  const logos = Array.from(container.children);

  function mezclarLogos() {
    const mezclados = logos.slice().sort(() => Math.random() - 0.5);

    // Fade out
    container.classList.add("fade-out");

    setTimeout(() => {
      container.innerHTML = "";
      mezclados.forEach(el => container.appendChild(el));

      // Fade in
      container.classList.remove("fade-out");
      container.classList.add("fade-in");

      setTimeout(() => container.classList.remove("fade-in"), 1000);
    }, 600);
  }

  setInterval(mezclarLogos, 3000);
});
