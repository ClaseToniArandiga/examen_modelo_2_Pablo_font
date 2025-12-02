// main.js
// Control de Series - Gestión dinámica de la interfaz
// Autor: Pablo Font

// Array principal para almacenar las series
let seriesList = [];

// Elementos del DOM
// Selección de elementos según la nueva estructura y clases
const statsPending = document.querySelector('.pending .value'); // contador de pendientes
const statsViewed = document.querySelector('.viewed .value');   // contador de vistas
const seriesListSection = document.querySelector('.list');      // contenedor de series
const addSeriesForm = document.querySelector('.form form');     // formulario de alta

// Renderiza la lista de series en el DOM
function renderSeries() {
  // Limpia la sección de la lista
  seriesListSection.innerHTML = '';

  // Recorre el array en orden normal para mostrar las nuevas arriba a la izquierda
  seriesList.forEach((serie, index) => {
    // Contenedor principal de la tarjeta

    const cardDiv = document.createElement('div');
    cardDiv.className = `card ${serie.status === 'Vista' ? 'viewed' : 'pending'}`;

    // Header de la tarjeta
    const headerDiv = document.createElement('div');
    headerDiv.className = 'header';
    const title = document.createElement('h2');
    title.textContent = serie.title;
    const statusSpan = document.createElement('span');
    statusSpan.className = 'status';
    statusSpan.textContent = serie.status;
    headerDiv.appendChild(title);
    headerDiv.appendChild(statusSpan);
    cardDiv.appendChild(headerDiv);

    // Plataforma
    const platformSpan = document.createElement('span');
    platformSpan.className = 'platform';
    platformSpan.textContent = serie.platform;
    cardDiv.appendChild(platformSpan);

    // Valoración si está vista
    if (serie.status === 'Vista' && serie.rating) {
      const ratingDiv = document.createElement('div');
      ratingDiv.className = 'rating';
      ratingDiv.textContent = '★'.repeat(serie.rating);
      cardDiv.appendChild(ratingDiv);
    }

    // Botón para marcar como vista si está pendiente
    if (serie.status === 'Pendiente') {
      const markView = document.createElement('a');
      markView.href = '#';
      markView.className = 'view';
      markView.textContent = 'Marcar vista';
      markView.addEventListener('click', function(e) {
        e.preventDefault();
        markAsViewed(index);
      });
      cardDiv.appendChild(markView);
    }

    // Botón eliminar
    const deleteBtn = document.createElement('button');
    deleteBtn.className = 'delete';
    deleteBtn.textContent = 'Eliminar';
    deleteBtn.addEventListener('click', function() {
      deleteSerie(index);
    });
    cardDiv.appendChild(deleteBtn);

    // Añade la tarjeta al DOM respetando el orden del array
    seriesListSection.appendChild(cardDiv);
  });

  updateStats();
}

// Actualiza los contadores de pendientes y vistas
function updateStats() {
  const pendientes = seriesList.filter(serie => serie.status === 'Pendiente').length;
  const vistas = seriesList.filter(serie => serie.status === 'Vista').length;
  statsPending.textContent = pendientes;
  statsViewed.textContent = vistas;
}

// Elimina una serie del array y actualiza la vista
function deleteSerie(index) {
  seriesList.splice(index, 1);
  renderSeries();
}

// Marca una serie como vista y pide valoración
function markAsViewed(index) {
  const rating = prompt('¿Qué valoración le das? (1-5)');
  const ratingNum = parseInt(rating);
  if (ratingNum >= 1 && ratingNum <= 5) {
    seriesList[index].status = 'Vista';
    seriesList[index].rating = ratingNum;
    renderSeries();
  } else {
    alert('Valoración inválida. Debe ser un número entre 1 y 5.');
  }
}

// Maneja el envío del formulario para añadir una nueva serie
addSeriesForm.addEventListener('submit', function(e) {
  e.preventDefault();
  const title = document.getElementById('titulo').value.trim();
  const platform = document.getElementById('plataforma').value;
  const status = document.getElementById('estado').value;
  const rating = document.getElementById('valoracion').value;

  if (!title) {
    alert('El título es obligatorio.');
    return;
  }

  // Si es vista, la valoración debe ser válida
  let ratingNum = null;
  if (status === 'Vista') {
    ratingNum = parseInt(rating);
    if (!(ratingNum >= 1 && ratingNum <= 5)) {
      alert('Valoración inválida. Debe ser un número entre 1 y 5.');
      return;
    }
  }

  // Añade la serie al array
  seriesList.unshift({
    title,
    platform,
    status,
    rating: ratingNum
  });

  // Limpia el formulario
  addSeriesForm.reset();
  renderSeries();
});

// Inicializa la interfaz al cargar
renderSeries();
