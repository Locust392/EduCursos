// contacto.js - Validación del formulario de contacto

document.addEventListener('DOMContentLoaded', function() {
  const form = document.getElementById('contactForm');
  const nombre = document.getElementById('nombre');
  const email = document.getElementById('email');
  const mensaje = document.getElementById('mensaje');

  // Validación en tiempo real al salir de cada campo
  nombre.addEventListener('blur', () => validateField(nombre));
  email.addEventListener('blur', () => validateEmail());
  mensaje.addEventListener('blur', () => validateField(mensaje));

  // Prevenir números en el campo nombre
  nombre.addEventListener('input', function(e) {
    // Remover cualquier carácter que no sea letra o espacio
    this.value = this.value.replace(/[^A-Za-zÀ-ÿ\s]/g, '');
    
    // Remover la clase de error si está escribiendo
    if (this.classList.contains('is-invalid')) {
      this.classList.remove('is-invalid');
    }
  });

  // Función para validar campos de texto
  function validateField(field) {
    if (field.value.trim() === '') {
      field.classList.add('is-invalid');
      field.classList.remove('is-valid');
      return false;
    } else {
      field.classList.remove('is-invalid');
      field.classList.add('is-valid');
      return true;
    }
  }

  // Función para validar email
  function validateEmail() {
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    
    if (email.value.trim() === '' || !emailPattern.test(email.value)) {
      email.classList.add('is-invalid');
      email.classList.remove('is-valid');
      return false;
    } else {
      email.classList.remove('is-invalid');
      email.classList.add('is-valid');
      return true;
    }
  }

  // Envío del formulario
  form.addEventListener('submit', function(e) {
    e.preventDefault();

    // Validar todos los campos
    const isNombreValid = validateField(nombre);
    const isEmailValid = validateEmail();
    const isMensajeValid = validateField(mensaje);

    // Si todo es válido, mostrar alert de éxito
    if (isNombreValid && isEmailValid && isMensajeValid) {
      // Mostrar alert de éxito
      alert('¡Mensaje enviado con éxito! Gracias por contactarnos. Te responderemos pronto.');
      
      // Limpiar el formulario
      form.reset();
      
      // Remover las clases de validación
      nombre.classList.remove('is-valid', 'is-invalid');
      email.classList.remove('is-valid', 'is-invalid');
      mensaje.classList.remove('is-valid', 'is-invalid');
    } else {
      // Si hay errores, mostrar alert informativo
      alert('Por favor completa todos los campos correctamente.');
    }
  });

  // Limpiar validaciones al escribir (solo para email y mensaje)
  email.addEventListener('input', function() {
    if (this.classList.contains('is-invalid')) {
      this.classList.remove('is-invalid');
    }
  });
  
  mensaje.addEventListener('input', function() {
    if (this.classList.contains('is-invalid')) {
      this.classList.remove('is-invalid');
    }
  });
});
