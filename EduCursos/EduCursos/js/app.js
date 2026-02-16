const searchInput = document.getElementById("searchInput");
const filterButtons = document.querySelectorAll(".filter-btn");
const courses = document.querySelectorAll(".course-card");

let currentFilter = "all";

function applySearchAndFilter() {
  const searchValue = (searchInput.value || "").toLowerCase().trim();

  courses.forEach((course) => {
    const title = course.querySelector(".card-title")?.textContent.toLowerCase() || "";
    const category = course.getAttribute("data-category") || "";

    const matchSearch = title.includes(searchValue);
    const matchFilter = currentFilter === "all" ? true : category === currentFilter;

    // Usar d-none (Bootstrap) para ocultar sin romper el layout del grid
    if (matchSearch && matchFilter) {
      course.classList.remove("d-none");
    } else {
      course.classList.add("d-none");
    }
  });
}

// BUSCADOR
searchInput.addEventListener("input", applySearchAndFilter);

// FILTROS
filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    currentFilter = button.getAttribute("data-filter");

    // UI: marcar activo
    filterButtons.forEach((b) => b.classList.remove("active"));
    button.classList.add("active");

    applySearchAndFilter();
  });
});

// Inicial
applySearchAndFilter();
