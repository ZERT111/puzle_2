let board = [];
let moves = 0;
const boardElement = document.getElementById("board");
const movesElement = document.getElementById("moves");

// Inisialisasi angka 1-8 dan satu kotak kosong (null)
function initGame() {
    board = [1, 2, 3, 4, 5, 6, 7, 8, null];
    renderBoard();
}

function renderBoard() {
    boardElement.innerHTML = "";
    board.forEach((tile, index) => {
        const div = document.createElement("div");
        div.classList.add("tile");
        if (tile === null) {
            div.classList.add("empty");
            div.innerText = "";
        } else {
            div.innerText = tile;
            div.onclick = () => moveTile(index);
        }
        boardElement.appendChild(div);
    });
}

function moveTile(index) {
    const emptyIndex = board.indexOf(null);
    const validMoves = [index - 1, index + 1, index - 3, index + 3];

    // Cek apakah kotak yang diklik bersebelahan dengan kotak kosong
    if (validMoves.includes(emptyIndex)) {
        // Tukar posisi
        [board[index], board[emptyIndex]] = [board[emptyIndex], board[index]];
        moves++;
        movesElement.innerText = moves;
        renderBoard();
        checkWin();
    }
}

function shuffleGame() {
    board.sort(() => Math.random() - 0.5);
    moves = 0;
    movesElement.innerText = moves;
    renderBoard();
}

function checkWin() {
    const winState = [1, 2, 3, 4, 5, 6, 7, 8, null];
    if (JSON.stringify(board) === JSON.stringify(winState)) {
        alert("Selamat! Kamu berhasil menyusunnya dalam " + moves + " langkah.");
    }
}

initGame();