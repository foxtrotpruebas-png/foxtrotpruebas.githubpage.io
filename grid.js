

// Matrices iniciales (2x2)
let matrices = {
	A: [ [1,0], [0,1] ],
	B: [ [1,0], [0,1] ],
	C: [ [1,0], [0,1] ]
};

function identityMatrix(n) {
	return Array.from({length: n}, (_, i) =>
		Array.from({length: n}, (_, j) => i === j ? 1 : 0)
	);
}

function multiplyMatrices(A, B) {
	const n = A.length, m = B[0].length, p = B.length;
	const C = Array.from({length: n}, () => Array(m).fill(0));
	for (let i = 0; i < n; i++)
		for (let j = 0; j < m; j++)
			for (let k = 0; k < p; k++)
				C[i][j] += (A[i][k] || 0) * (B[k][j] || 0);
	return C;
}

function renderMatrix(id, matrix, editable) {
	const container = document.getElementById(id);
	container.innerHTML = '';
	if (!Array.isArray(matrix) || matrix.length === 0) {
		// Si la matriz está vacía, mostrar una celda vacía
		const input = document.createElement('input');
		input.type = 'text';
		input.value = '';
		input.disabled = !editable;
		container.appendChild(input);
		return;
	}
	matrix.forEach((row, i) => {
		if (!Array.isArray(row) || row.length === 0) {
			const input = document.createElement('input');
			input.type = 'text';
			input.value = '';
			input.disabled = !editable;
			container.appendChild(input);
			return;
		}
		row.forEach((val, j) => {
			const input = document.createElement('input');
			input.type = 'text';
			input.value = (val !== undefined && val !== null) ? val : '';
			if (editable) {
				input.addEventListener('input', e => {
					matrix[i][j] = e.target.value;
				});
			} else {
				input.disabled = true;
			}
			container.appendChild(input);
		});
	});
}

function updateAll() {
	renderMatrix('matrixA', matrices.A, true);
	renderMatrix('matrixB', matrices.B, true);
	renderMatrix('matrixC', matrices.C, false);
}


// --- Historial de resultados ---
const MAX_HISTORY = 3;
let history = [];

function deepCopyMatrix(matrix) {
	return matrix.map(row => row.slice());
}

function addToHistory(resultMatrix) {
	// Guarda una copia profunda de A, B y C
	history.unshift({
		A: deepCopyMatrix(matrices.A),
		B: deepCopyMatrix(matrices.B),
		C: deepCopyMatrix(resultMatrix)
	});
	if (history.length > MAX_HISTORY) history.length = MAX_HISTORY;
	renderHistory();
}

function renderHistory() {
	const container = document.getElementById('matrix-history');
	if (!container) return;
	container.innerHTML = '';
	history.forEach((item, idx) => {
		const histDiv = document.createElement('div');
		histDiv.className = 'history-matrix';
		histDiv.style.opacity = 1 - idx * 0.25;
		histDiv.innerHTML = `
			<div class="history-matrix-op">
				<span class="matrix-bracket">[</span>${matrixToHTML(item.A)}<span class="matrix-bracket">]</span>
				<span class="matrix-operator">×</span>
				<span class="matrix-bracket">[</span>${matrixToHTML(item.B)}<span class="matrix-bracket">]</span>
				<span class="matrix-operator">=</span>
				<span class="matrix-bracket">[</span>${matrixToHTML(item.C)}<span class="matrix-bracket">]</span>
			</div>
		`;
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

window.addEventListener('DOMContentLoaded', () => {
	updateAll();
	renderHistory();

	document.getElementById('matrix-form').addEventListener('submit', e => {
		e.preventDefault();

		// Convertir entradas a números reales
		matrices.A = matrices.A.map(row =>
			row.map(v => parseFloat((v + '').replace(',', '.')) || 0)
		);
		matrices.B = matrices.B.map(row =>
			row.map(v => parseFloat((v + '').replace(',', '.')) || 0)
		);

		// Recalcular
		matrices.C = multiplyMatrices(matrices.A, matrices.B);
		addToHistory(matrices.C);

		updateAll();
	});
});
