/**
 * Meet and Coffee - Scripts de Interactividad
 * 
 * Este archivo implementa:
 * 1. Transformación automática de títulos tradicionales a Tooltips de Bootstrap 5.
 * 2. Validación de formulario e inyección de contenido interactivo de éxito dentro del Modal de registro.
 * 3. Cierre automático del Navbar colapsable en teléfonos al seleccionar una sección.
 */

document.addEventListener('DOMContentLoaded', () => {
  'use strict';

  // === 1. Convertir Títulos a Tooltips de Bootstrap 5 ===
  const socialLinks = document.querySelectorAll('.footer-social-link');
  socialLinks.forEach((link) => {
    if (link.getAttribute('title')) {
      link.setAttribute('data-bs-toggle', 'tooltip');
    }
  });

  const tooltipTriggerList = document.querySelectorAll('[data-bs-toggle="tooltip"]');
  const tooltipList = [...tooltipTriggerList].map(tooltipTriggerEl => new bootstrap.Tooltip(tooltipTriggerEl));

  // === 2. Formulario de Registro en la Charla (En Modal) ===
  const registerForm = document.getElementById('registerForm');
  const modalRegisterContent = document.getElementById('modalRegisterContent');

  if (registerForm && modalRegisterContent) {
    // Guardar el HTML original del formulario para poder restaurarlo si se vuelve a abrir
    const originalModalHTML = modalRegisterContent.innerHTML;

    registerForm.addEventListener('submit', (event) => {
      event.preventDefault();
      event.stopPropagation();

      if (registerForm.checkValidity()) {
        const userName = document.getElementById('regName').value.trim();
        const userEmail = document.getElementById('regEmail').value.trim();

        // Reemplazar el contenido del modal por un mensaje de éxito estético
        modalRegisterContent.innerHTML = `
          <div class="text-center py-4">
            <i class="fa-solid fa-circle-check text-success fa-4x mb-3"></i>
            <h4 class="fw-bold text-success mb-2">¡Inscripción Exitosa!</h4>
            <p class="mb-4 text-muted">
              Hola <strong>${userName}</strong>, hemos reservado tu cupo para la charla.<br>
              Te hemos enviado los accesos a tu correo:<br>
              <strong class="text-danger">${userEmail}</strong>
            </p>
            <button type="button" class="btn btn-dark px-4" data-bs-dismiss="modal">Entendido</button>
          </div>
        `;
      } else {
        registerForm.classList.add('was-validated');
      }
    }, false);

    // Escuchar el evento de cierre de modal para resetear su contenido al estado inicial
    const registerModalEl = document.getElementById('registerModal');
    if (registerModalEl) {
      registerModalEl.addEventListener('hidden.bs.modal', () => {
        modalRegisterContent.innerHTML = originalModalHTML;
        // Volver a vincular el escuchador de submit al nuevo formulario renderizado
        const newForm = document.getElementById('registerForm');
        if (newForm) {
          newForm.addEventListener('submit', (event) => {
            event.preventDefault();
            event.stopPropagation();
            if (newForm.checkValidity()) {
              const userName = document.getElementById('regName').value.trim();
              const userEmail = document.getElementById('regEmail').value.trim();
              modalRegisterContent.innerHTML = `
                <div class="text-center py-4">
                  <i class="fa-solid fa-circle-check text-success fa-4x mb-3"></i>
                  <h4 class="fw-bold text-success mb-2">¡Inscripción Exitosa!</h4>
                  <p class="mb-4 text-muted">
                    Hola <strong>${userName}</strong>, hemos reservado tu cupo para la charla.<br>
                    Te hemos enviado los accesos a tu correo:<br>
                    <strong class="text-danger">${userEmail}</strong>
                  </p>
                  <button type="button" class="btn btn-dark px-4" data-bs-dismiss="modal">Entendido</button>
                </div>
              `;
            } else {
              newForm.classList.add('was-validated');
            }
          });
        }
      });
    }
  }

  // === 3. Cierre Automático del Navbar Colapsable en Móviles ===
  const navLinks = document.querySelectorAll('.navbar-nav .nav-link');
  const navbarCollapseEl = document.getElementById('navbarNav');

  if (navbarCollapseEl && navLinks.length > 0) {
    const collapseInstance = bootstrap.Collapse.getOrCreateInstance(navbarCollapseEl, {
      toggle: false
    });

    navLinks.forEach((link) => {
      link.addEventListener('click', () => {
        if (navbarCollapseEl.classList.contains('show')) {
          collapseInstance.hide();
        }
      });
    });
  }
});
