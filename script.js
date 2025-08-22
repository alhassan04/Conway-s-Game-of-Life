console.log("script.js loaded");

const gridEl = document.getElementById("grid");
const runBtn = document.getElementById("run-btn");

console.log("Grid element:", gridEl);
console.log("Run button:", runBtn);

const gridSize = 25;

// 2D array to track grid state: 0 = off, 1 = on
let gridState = Array.from({ length: gridSize }, () => Array(gridSize).fill(0));
let newGridState = Array.from({ length: gridSize }, () =>
  Array(gridSize).fill(0)
);

// Create grid cells
for (let i = 0; i < gridSize * gridSize; i++) {
  const cell = document.createElement("div");
  cell.classList.add("cell");

  const row = Math.floor(i / gridSize);
  const col = i % gridSize;

  cell.addEventListener("click", () => {
    const isOn = cell.classList.toggle("on");
    gridState[row][col] = isOn ? 1 : 0;
  });

  gridEl.appendChild(cell);
}

// Run button
let running = false;
let intervalId = null;

runBtn.addEventListener("click", () => {
  if (!running) {
    // START
    running = true;
    runBtn.textContent = "Stop";
    intervalId = setInterval(stepGame, 300); // run every 300ms
  } else {
    // STOP
    running = false;
    runBtn.textContent = "Run";
    clearInterval(intervalId);
  }
});

const dx = [-1, -1, -1, 0, 0, 1, 1, 1];
const dy = [-1, 0, 1, -1, 1, -1, 0, 1];
function stepGame() {
  for (let r = 0; r < gridSize; r++) {
    for (let c = 0; c < gridSize; c++) {
      let n = 0;
      for (let i = 0; i < 8; i++) {
        const nr = r + dx[i];
        const nc = c + dy[i];
        if (nr < 0 || nr >= gridSize || nc < 0 || nc >= gridSize) continue;
        n += gridState[nr][nc];
        // console.log(r + ' ' + c + ' ' + i + ' ' + n)
      }
      newGridState[r][c] = 0;
      if (n == 2 && gridState[r][c]) newGridState[r][c] = 1;
      if (n == 3) newGridState[r][c] = 1;
      if (n >= 4) newGridState[r][c] = 0;
    }
  }

  for (let r = 0; r < gridSize; r++) {
    for (let c = 0; c < gridSize; c++) {
      gridState[r][c] = newGridState[r][c];
      const index = r * gridSize + c;
      const cell = gridEl.children[index];
      cell.classList.toggle("on", gridState[r][c] === 1);
    }
  }
};

