// De ids a nombres legibles
const cursosMap = {
  "html-cero": "HTML desde Cero",
  "css-pro": "CSS Profesional",
  "js-basico": "JavaScript Básico",
  "ux-fund": "UX Fundamentals",
  "responsive-design": "Responsive Design",
  "js-advanced": "JavaScript Avanzado",
  "maquetacion-web": "Maquetación Web Moderna",
  "ux-intermedio": "Diseño UX Intermedio",
  "animaciones-css": "Animaciones con CSS",
  "dom": "Manipulación del DOM"
};

// Refs
const tablaInscripciones = document.getElementById("tablaInscripciones");
const mensajeVacio = document.getElementById("mensajeVacio");
const contenidoPrincipal = document.getElementById("contenidoPrincipal");
const btnExportar = document.getElementById("btnExportar");
const canvas = document.getElementById("graficoInscripciones");
const totalInscritos = document.getElementById("totalInscritos");

// Mostrar inscripciones
let inscripciones = JSON.parse(localStorage.getItem("inscripciones")) || [];

// Función para renderizar la tabla de inscripciones
function renderizarTabla() {
  inscripciones = JSON.parse(localStorage.getItem("inscripciones")) || [];

  if (inscripciones.length === 0) {
    mensajeVacio.classList.remove("d-none");
    contenidoPrincipal.classList.add("d-none");
    return;
  }

  mensajeVacio.classList.add("d-none");
  contenidoPrincipal.classList.remove("d-none");

  tablaInscripciones.innerHTML = "";

  inscripciones.forEach((inscripcion, index) => {
    const nombreCompleto = `${inscripcion.nombre} ${inscripcion.apellidos}`;
    const nombreCurso = cursosMap[inscripcion.curso] || inscripcion.curso;
    const estado = inscripcion.estado || "Activa";
    const id = inscripcion.id || index + 1;

    const tr = document.createElement("tr");
    
    // Aplicar clase visual según estado
    if (estado === "Cancelada") {
      tr.classList.add("table-danger");
    }

    tr.innerHTML = `
      <td class="d-none d-lg-table-cell">#${id}</td>
      <td>${nombreCompleto}</td>
      <td>${nombreCurso}</td>
      <td><span class="badge bg-secondary">${inscripcion.modalidad}</span></td>
      <td>
        <span class="badge ${estado === "Activa" ? "bg-success" : "bg-danger"}">
          ${estado}
        </span>
      </td>
      <td>
        ${estado === "Activa" 
          ? `<button class="btn btn-sm btn-danger" onclick="cancelarInscripcion(${index})">
               Cancelar
             </button>`
          : `<span class="text-muted">Sin acciones</span>`
        }
      </td>
    `;

    tablaInscripciones.appendChild(tr);
  });

  // Actualizar gráfico y estadísticas
  dibujarGrafico();
}

// Función para cancelar inscripción
function cancelarInscripcion(index) {
  const confirmar = confirm("¿Estás seguro de cancelar esta inscripción?");
  
  if (!confirmar) return;

  inscripciones = JSON.parse(localStorage.getItem("inscripciones")) || [];
  inscripciones[index].estado = "Cancelada";
  localStorage.setItem("inscripciones", JSON.stringify(inscripciones));

  renderizarTabla();
  
  alert("Inscripción cancelada correctamente");
}

// Función para exportar a TXT
function exportarTXT() {
  inscripciones = JSON.parse(localStorage.getItem("inscripciones")) || [];

  if (inscripciones.length === 0) {
    alert("No hay inscripciones para exportar.");
    return;
  }

  let contenido = "===========================================\n";
  contenido += "      LISTADO DE INSCRIPCIONES - EDUCURSOS\n";
  contenido += "===========================================\n";
  contenido += `Fecha de exportación: ${new Date().toLocaleString()}\n`;
  contenido += `Total de inscripciones: ${inscripciones.length}\n`;
  contenido += "===========================================\n\n";

  inscripciones.forEach((ins, index) => {
    const nombreCompleto = `${ins.nombre} ${ins.apellidos}`;
    const nombreCurso = cursosMap[ins.curso] || ins.curso;
    const estado = ins.estado || "Activa";
    const id = ins.id || index + 1;

    contenido += `ID: ${id}\n`;
    contenido += `Alumno: ${nombreCompleto}\n`;
    contenido += `Email: ${ins.email}\n`;
    contenido += `Curso: ${nombreCurso}\n`;
    contenido += `Modalidad: ${ins.modalidad}\n`;
    contenido += `Estado: ${estado}\n`;
    contenido += `Fecha de inscripción: ${ins.fecha}\n`;
    
    if (ins.comentarios) {
      contenido += `Comentarios: ${ins.comentarios}\n`;
    }
    
    contenido += "-------------------------------------------\n\n";
  });

  // Crear y descargar archivo
  const blob = new Blob([contenido], { type: "text/plain;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = "inscripciones.txt";
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);

  alert("Archivo inscripciones.txt descargado correctamente");
}

// Función para dibujar gráfico de inscripciones activas
function dibujarGrafico() {
  inscripciones = JSON.parse(localStorage.getItem("inscripciones")) || [];

  // Contar inscripciones por curso (solo Activas)
  const conteo = {};
  inscripciones.forEach((ins) => {
    if (ins.estado === "Activa" || !ins.estado) {
      const nombreCurso = cursosMap[ins.curso] || ins.curso;
      conteo[nombreCurso] = (conteo[nombreCurso] || 0) + 1;
    }
  });

  const cursos = Object.keys(conteo);
  const valores = Object.values(conteo);
  const totalActivas = valores.reduce((sum, val) => sum + val, 0);

  // Actualizar contador
  totalInscritos.textContent = `Total de inscripciones activas: ${totalActivas}`;

  // Si no hay datos
  if (cursos.length === 0) {
    const ctx = canvas.getContext("2d");
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.font = "16px Arial";
    ctx.fillStyle = "#999";
    ctx.textAlign = "center";
    ctx.fillText("No hay inscripciones activas", canvas.width / 2, canvas.height / 2);
    return;
  }

  // Configuración del gráfico
  const ctx = canvas.getContext("2d");
  const anchoCanvas = canvas.width;
  const altoCanvas = canvas.height;
  const margen = { top: 50, right: 30, bottom: 100, left: 50 };
  const anchoBarra = (anchoCanvas - margen.left - margen.right) / cursos.length - 10;
  const altoGrafico = altoCanvas - margen.top - margen.bottom;
  const valorMax = Math.max(...valores);

  // Limpiar canvas
  ctx.clearRect(0, 0, anchoCanvas, altoCanvas);
  
  // Fondo blanco
  ctx.fillStyle = "#ffffff";
  ctx.fillRect(0, 0, anchoCanvas, altoCanvas);

  // Título con fondo
  ctx.fillStyle = "#17a2b8";
  ctx.fillRect(0, 0, anchoCanvas, 50);
  
  ctx.font = "bold 16px Arial";
  ctx.fillStyle = "#ffffff";
  ctx.textAlign = "center";
  ctx.fillText("Inscripciones Activas por Curso", anchoCanvas / 2, 30);

  // Dibujar ejes
  ctx.strokeStyle = "#333";
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(margen.left, margen.top);
  ctx.lineTo(margen.left, altoCanvas - margen.bottom);
  ctx.lineTo(anchoCanvas - margen.right, altoCanvas - margen.bottom);
  ctx.stroke();

  // Dibujar barras
  cursos.forEach((curso, index) => {
    const x = margen.left + index * (anchoBarra + 10) + 10;
    const altura = (valores[index] / valorMax) * altoGrafico;
    const y = altoCanvas - margen.bottom - altura;

    // Color de barra
    const colores = ["#3b82f6", "#ef4444", "#10b981", "#f59e0b", "#8b5cf6", "#ec4899", "#06b6d4", "#84cc16"];
    ctx.fillStyle = colores[index % colores.length];

    // Dibujar barra
    ctx.fillRect(x, y, anchoBarra, altura);

    // Borde de barra
    ctx.strokeStyle = "#333";
    ctx.lineWidth = 1;
    ctx.strokeRect(x, y, anchoBarra, altura);

    // Valor encima de la barra
    ctx.font = "bold 14px Arial";
    ctx.fillStyle = "#333";
    ctx.textAlign = "center";
    ctx.fillText(valores[index], x + anchoBarra / 2, y - 5);

    // Etiqueta del curso
    ctx.save();
    ctx.translate(x + anchoBarra / 2, altoCanvas - margen.bottom + 15);
    ctx.rotate(-Math.PI / 4);
    ctx.font = "10px Arial";
    ctx.fillStyle = "#333";
    ctx.textAlign = "right";
    ctx.fillText(curso, 0, 0);
    ctx.restore();
  });

  // Líneas de referencia
  ctx.strokeStyle = "#ddd";
  ctx.lineWidth = 1;
  for (let i = 1; i <= valorMax; i++) {
    const y = altoCanvas - margen.bottom - (i / valorMax) * altoGrafico;
    ctx.beginPath();
    ctx.moveTo(margen.left, y);
    ctx.lineTo(anchoCanvas - margen.right, y);
    ctx.stroke();

    // Etiqueta del eje Y
    ctx.font = "11px Arial";
    ctx.fillStyle = "#333";
    ctx.textAlign = "right";
    ctx.fillText(i, margen.left - 10, y + 4);
  }
}

// Excuchar exportar a TXT
btnExportar.addEventListener("click", exportarTXT);

renderizarTabla();
