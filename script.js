const container = document.querySelector("#container");
const resizeBtn = document.querySelector("#resize-btn");
const GRID_SIZE_PX = 960;

function createGrid(squaresPerSide) {
    // Hapus isi grid lama sebelum membuat yang baru
    container.innerHTML = "";

    const totalSquares = squaresPerSide * squaresPerSide;
    const squareSize = GRID_SIZE_PX / squaresPerSide;

    for (let i = 0; i < totalSquares; i++) {
        const square = document.createElement("div");
        square.classList.add("grid-square");
        square.style.width = `${squareSize}px`;
        square.style.height = `${squareSize}px`;

        square.addEventListener("mouseenter", () => {
            square.classList.add("painted");
        });

        container.appendChild(square);
    }
}

resizeBtn.addEventListener("click", () => {
    const input = prompt("Masukkan jumlah kotak per sisi (maksimal 100):");

    // Jika pengguna menekan Cancel
    if (input === null) return;

    const size = Number(input);

    if (!Number.isInteger(size) || size < 1 || size > 100) {
        alert("Masukkan angka bulat antara 1 sampai 100.");
        return;
    }

    createGrid(size);
});

// Buat grid awal 16x16
createGrid(16);