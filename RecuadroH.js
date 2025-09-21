// RecuadroH.js: historial visual de resultados de matrices

const MAX_HISTORY = 3;
let history = [];

export function addToHistory(resultMatrix) {
  // Guarda una copia profunda del resultado
  history.unshift(resultMatrix.map(row => row.slice()));
  if (history.length > MAX_HISTORY) history.length = MAX_HISTORY;
  renderHistory();
}

export function renderHistory() {
  const container = document.getElementById('matrix-history');
  container.innerHTML = '';
  history.forEach((matrix, idx) => {
    const histDiv = document.createElement('div');
    histDiv.className = 'history-matrix';
    histDiv.style.opacity = 1 - idx * 0.25;
    histDiv.innerHTML = matrixToHTML(matrix);
    container.appendChild(histDiv);
  });
}

function matrixToHTML(matrix) {
  return '<div class="history-matrix-grid">' +
    matrix.map(row =>
      row.map(val => `<span class='history-cell'>${val}</span>`).join('')
    ).join('') +
    '</div>';
}

// Llamar a addToHistory(resultMatrix) cada vez que se calcule un nuevo resultado
