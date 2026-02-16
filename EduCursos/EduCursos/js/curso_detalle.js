const coursesData = [
  {
    id: "html-cero",
    title: "HTML desde Cero",
    img: "img/html.jpg",
    desc: "Aprende la estructura de una página web con HTML5 desde lo más básico.",
    dur: "4 semanas",
    mod: "Online",
    lvl: "Básico",
    req: "Ninguno",
    program: [
      { module: "Módulo 1", content: "Introducción a HTML, etiquetas básicas, estructura." },
      { module: "Módulo 2", content: "Listas, enlaces, imágenes, tablas." },
      { module: "Módulo 3", content: "Formularios e inputs." }
    ]
  },
  {
    id: "css-pro",
    title: "CSS Profesional",
    img: "img/css.jpg",
    desc: "Domina estilos, diseño y buenas prácticas con CSS moderno.",
    dur: "6 semanas",
    mod: "Presencial",
    lvl: "Intermedio",
    req: "Conocimientos básicos de HTML",
    program: [
      { module: "Módulo 1", content: "Selectores, box model, tipografía." },
      { module: "Módulo 2", content: "Flexbox y Grid." },
      { module: "Módulo 3", content: "Responsive y animaciones." }
    ]
  },
  {
    id: "js-basico",
    title: "JavaScript Básico",
    img: "img/js.jpg",
    desc: "Variables, condiciones, ciclos y funciones para empezar en JS.",
    dur: "5 semanas",
    mod: "Online",
    lvl: "Básico",
    req: "HTML/CSS básico recomendado",
    program: [
      { module: "Módulo 1", content: "Sintaxis, variables, tipos de datos." },
      { module: "Módulo 2", content: "Condiciones, ciclos y operadores." },
      { module: "Módulo 3", content: "Funciones y eventos básicos." }
    ]
  },
  {
    id: "ux-fund",
    title: "UX Fundamentals",
    img: "img/ux.jpg",
    desc: "Bases de UX: investigación, wireframes y principios de usabilidad.",
    dur: "3 semanas",
    mod: "Presencial",
    lvl: "Básico",
    req: "Ninguno",
    program: [
      { module: "Módulo 1", content: "Qué es UX y fundamentos de usabilidad." },
      { module: "Módulo 2", content: "User personas y customer journey." },
      { module: "Módulo 3", content: "Wireframes y prototipos básicos." }
    ]
  },
  {
    id: "responsive-design",
    title: "Responsive Design",
    img: "img/responsive.jpg",
    desc: "Crea sitios que se adapten a móvil, tablet y escritorio.",
    dur: "4 semanas",
    mod: "Online",
    lvl: "Intermedio",
    req: "CSS básico",
    program: [
      { module: "Módulo 1", content: "Media queries y unidades responsivas." },
      { module: "Módulo 2", content: "Flexbox/Grid para responsive." },
      { module: "Módulo 3", content: "Buenas prácticas y testing." }
    ]
  },
  {
    id: "js-advanced",
    title: "JavaScript Avanzado",
    img: "img/js-advanced.jpg",
    desc: "Profundiza en JS: asincronía, APIs y patrones.",
    dur: "8 semanas",
    mod: "Presencial",
    lvl: "Avanzado",
    req: "JavaScript básico",
    program: [
      { module: "Módulo 1", content: "Scope, closures, this y prototypes." },
      { module: "Módulo 2", content: "Promises, async/await y fetch." },
      { module: "Módulo 3", content: "Patrones y buenas prácticas." }
    ]
  },
  {
    id: "maquetacion-web",
    title: "Maquetación Web Moderna",
    img: "img/maquetacion.jpg",
    desc: "Construye layouts modernos con técnicas actuales de frontend.",
    dur: "5 semanas",
    mod: "Online",
    lvl: "Intermedio",
    req: "HTML/CSS básico",
    program: [
      { module: "Módulo 1", content: "Estructuras semánticas y layout." },
      { module: "Módulo 2", content: "Flexbox/Grid aplicados." },
      { module: "Módulo 3", content: "Componentes reutilizables." }
    ]
  },
  {
    id: "ux-intermedio",
    title: "Diseño UX Intermedio",
    img: "img/ux-intermedio.jpg",
    desc: "Mejora tu proceso UX: tests, iteración y prototipado.",
    dur: "6 semanas",
    mod: "Online",
    lvl: "Intermedio",
    req: "UX básico",
    program: [
      { module: "Módulo 1", content: "Investigación y entrevistas." },
      { module: "Módulo 2", content: "Testing de usabilidad." },
      { module: "Módulo 3", content: "Iteración y diseño basado en datos." }
    ]
  },
  {
    id: "animaciones-css",
    title: "Animaciones con CSS",
    img: "img/animaciones.jpg",
    desc: "Transiciones y animaciones para interfaces más dinámicas.",
    dur: "3 semanas",
    mod: "Presencial",
    lvl: "Avanzado",
    req: "CSS intermedio",
    program: [
      { module: "Módulo 1", content: "Transitions y transform." },
      { module: "Módulo 2", content: "@keyframes y timing-functions." },
      { module: "Módulo 3", content: "Animaciones prácticas en UI." }
    ]
  },
  {
    id: "dom",
    title: "Manipulación del DOM",
    img: "img/dom.jpg",
    desc: "Aprende a manipular el DOM y crear interacción real con JS.",
    dur: "4 semanas",
    mod: "Online",
    lvl: "Intermedio",
    req: "JavaScript básico",
    program: [
      { module: "Módulo 1", content: "Seleccionar elementos y eventos." },
      { module: "Módulo 2", content: "Crear/editar nodos y clases." },
      { module: "Módulo 3", content: "Validaciones y mini-proyectos DOM." }
    ]
  }
];

// leer id
const params = new URLSearchParams(window.location.search);
const courseId = params.get("id");

// refs
const courseImg = document.getElementById("courseImg");
const courseTitle = document.getElementById("courseTitle");
const courseDesc = document.getElementById("courseDesc");
const courseDur = document.getElementById("courseDur");
const courseMod = document.getElementById("courseMod");
const courseLvl = document.getElementById("courseLvl");
const courseReq = document.getElementById("courseReq");
const programAccordion = document.getElementById("programAccordion");
const btnWishlist = document.getElementById("btnWishlist");
const msg = document.getElementById("msg");

// buscar curso
const course = coursesData.find(c => c.id === courseId);

if (!course) {
  courseTitle.textContent = "Curso no encontrado";
  courseDesc.textContent = "Regresa al catálogo y selecciona un curso válido.";
  btnWishlist.disabled = true;
  programAccordion.innerHTML = "";
} else {
  // pintar datos
  courseImg.src = course.img;
  courseTitle.textContent = course.title;
  courseDesc.textContent = course.desc;
  courseDur.textContent = course.dur;
  courseMod.textContent = course.mod;
  courseLvl.textContent = course.lvl;
  courseReq.textContent = course.req;

  // acordeón Bootstrap 5
  programAccordion.innerHTML = course.program.map((m, index) => `
    <div class="accordion-item">
      <h2 class="accordion-header" id="heading${index}">
        <button class="accordion-button ${index === 0 ? "" : "collapsed"}" type="button"
          data-bs-toggle="collapse" data-bs-target="#collapse${index}"
          aria-expanded="${index === 0 ? "true" : "false"}" aria-controls="collapse${index}">
          ${m.module}
        </button>
      </h2>
      <div id="collapse${index}" class="accordion-collapse collapse ${index === 0 ? "show" : ""}"
        aria-labelledby="heading${index}" data-bs-parent="#programAccordion">
        <div class="accordion-body">
          ${m.content}
        </div>
      </div>
    </div>
  `).join("");
}

// wishlist
btnWishlist.addEventListener("click", () => {
  if (!course) return;

  const wishlist = JSON.parse(localStorage.getItem("wishlist")) || [];
  const exists = wishlist.some(c => c.id === course.id);

  if (exists) {
    msg.innerHTML = `<div class="alert alert-warning mb-0">Este curso ya está en tu wishlist.</div>`;
    return;
  }

  wishlist.push({
    id: course.id,
    title: course.title,
    dur: course.dur,
    mod: course.mod,
    lvl: course.lvl,
    img: course.img
  });

  localStorage.setItem("wishlist", JSON.stringify(wishlist));
  msg.innerHTML = `<div class="alert alert-success mb-0">Curso agregado a wishlist</div>`;
});

