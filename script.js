const gridEl = document.getElementById('grid');
let gridSize = 25;
let cells = [];
let running = false;
let intervalId = null;

function buildGrid(size) {
  gridSize = size;
  gridEl.innerHTML = '';
  cells = [];

  gridEl.style.gridTemplateColumns = `repeat(${size}, 1fr)`;
  gridEl.style.gridTemplateRows = `repeat(${size}, 1fr)`;

  for (let i = 0; i < size * size; i++) {
    const cell = document.createElement('div');
    cell.classList.add('cell');
    cell.dataset.state = '0';
    cell.addEventListener('click', toggleCell);
    gridEl.appendChild(cell);
    cells.push(cell);
  }
}

function toggleCell(e) {
  const cell = e.target;
  const current = cell.dataset.state;
  cell.dataset.state = current === '1' ? '0' : '1';
}

function getNeighborCount(index) {
  const row = Math.floor(index / gridSize);
  const col = index % gridSize;
  let count = 0;

  for (let r = -1; r <= 1; r++) {
    for (let c = -1; c <= 1; c++) {
      if (r === 0 && c === 0) continue;
      const newRow = row + r;
      const newCol = col + c;
      if (
        newRow >= 0 && newRow < gridSize &&
        newCol >= 0 && newCol < gridSize
      ) {
        const neighborIndex = newRow * gridSize + newCol;
        if (cells[neighborIndex].dataset.state === '1') {
          count++;
        }
      }
    }
  }
  return count;
}

function step() {
  const newStates = [];
  cells.forEach((cell, i) => {
    const alive = cell.dataset.state === '1';
    const neighbors = getNeighborCount(i);

    if (alive && (neighbors < 2 || neighbors > 3)) {
      newStates[i] = '0';
    } else if (!alive && neighbors === 3) {
      newStates[i] = '1';
    } else {
      newStates[i] = cell.dataset.state;
    }
  });

  newStates.forEach((state, i) => {
    cells[i].dataset.state = state;
  });
}

document.getElementById('start-btn').addEventListener('click', () => {
  if (!running) {
    running = true;
    intervalId = setInterval(step, 200);
  }
});

document.getElementById('stop-btn').addEventListener('click', () => {
  running = false;
  clearInterval(intervalId);
});

document.getElementById('clear-btn').addEventListener('click', () => {
  running = false;
  clearInterval(intervalId);
  cells.forEach(cell => {
    cell.dataset.state = '0';
  });
});

document.getElementById('set-size-btn').addEventListener('click', () => {
  const newSize = parseInt(document.getElementById('size-input').value, 10);
  if (Number.isInteger(newSize) && newSize >= 5 && newSize <= 100) {
    buildGrid(newSize);
  } else {
    alert('Please choose a size between 5 and 100');
  }
});

// Init
buildGrid(gridSize);