document.addEventListener("DOMContentLoaded", function () {

  const form = document.getElementById("formInscripcion");
  const mensaje = document.getElementById("mensaje");
  const selectCurso = document.getElementById("curso");
  const selectModalidad = document.getElementById("modalidad");
  const mensajeWishlistVacia = document.getElementById("mensajeWishlistVacia");

  const wishlist = JSON.parse(localStorage.getItem("wishlist")) || [];

  // Si la wishlist está vacía, mostrar mensaje y ocultar formulario
  if (wishlist.length === 0) {

    mensajeWishlistVacia.innerHTML = `
      <div class="alert alert-warning text-center">
        Debes agregar cursos a tu wishlist antes de poder inscribirte.
        <br><br>
        <a href="index.html" class="btn btn-outline-primary">
          Ir al Catálogo
        </a>
      </div>
    `;

    form.style.display = "none";
    return;
  }

  // Cargar el select con los cursos de la wishlist
  selectCurso.innerHTML = '<option value="" id="opcionDefault">Seleccionar curso</option>';

  wishlist.forEach(curso => {
    const option = document.createElement("option");

    if (typeof curso === "object") {
      option.value = curso.id || curso.title;
      option.textContent = curso.title || curso.id;
      // Guardar la modalidad en un atributo data
      option.setAttribute("data-modalidad", curso.mod || "");
    } else {
      option.value = curso;
      option.textContent = curso;
    }

    selectCurso.appendChild(option);
  });

  // Actualizar modalidad cuando se selecciona un curso
  selectCurso.addEventListener("change", function() {
    const selectedOption = this.options[this.selectedIndex];
    const modalidad = selectedOption.getAttribute("data-modalidad");
    const opcionDefault = this.querySelector("#opcionDefault");

    if (this.value !== "" && opcionDefault) {
      // Deshabilitar la opción "Seleccionar curso" una vez que se elige un curso
      opcionDefault.disabled = true;
    }

    if (modalidad) {
      // Establecer la modalidad y deshabilitar el select
      selectModalidad.value = modalidad;
      selectModalidad.disabled = true;
      selectModalidad.classList.add("bg-light");
    } else {
      // Si no hay curso seleccionado, habilitar el select
      selectModalidad.value = "";
      selectModalidad.disabled = false;
      selectModalidad.classList.remove("bg-light");
    }
  });

  // Envío del formulario
  form.addEventListener("submit", function (e) {
    e.preventDefault();

    // Habilitar temporalmente el select de modalidad para validación
    const modalidadEstabaBloqueada = selectModalidad.disabled;
    if (modalidadEstabaBloqueada) {
      selectModalidad.disabled = false;
    }

    if (!form.checkValidity()) {
      form.classList.add("was-validated");
      // Volver a bloquear si estaba bloqueada
      if (modalidadEstabaBloqueada) {
        selectModalidad.disabled = true;
      }
      return;
    }

    const inscripcion = {
      id: Date.now(),
      nombre: document.getElementById("nombre").value.trim(),
      apellidos: document.getElementById("apellidos").value.trim(),
      email: document.getElementById("email").value.trim(),
      curso: document.getElementById("curso").value,
      modalidad: document.getElementById("modalidad").value,
      comentarios: document.getElementById("comentarios").value.trim(),
      fecha: new Date().toLocaleString(),
      estado: "Activa"
    };

    const inscripciones = JSON.parse(localStorage.getItem("inscripciones")) || [];
    inscripciones.push(inscripcion);
    localStorage.setItem("inscripciones", JSON.stringify(inscripciones));

    mensaje.innerHTML = `
      <div class="alert alert-success">
        Inscripción guardada correctamente ✔
      </div>
    `;

    form.reset();
    form.classList.remove("was-validated");
    
    // Resetear el estado de la modalidad
    selectModalidad.disabled = false;
    selectModalidad.classList.remove("bg-light");
    
    // Habilitar nuevamente la opción "Seleccionar curso"
    const opcionDefault = selectCurso.querySelector("#opcionDefault");
    if (opcionDefault) {
      opcionDefault.disabled = false;
    }
  });

});
