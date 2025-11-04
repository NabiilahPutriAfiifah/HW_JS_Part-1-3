// 1️⃣ Buat array pemain
const players = [
  { name: "Anjana", symbol: "X" },
  { name: "Marc", symbol: "O" }
];

// 2️⃣ Tampilkan nama di halaman
document.getElementById("p1-name").textContent = players[0].name;
document.getElementById("p2-name").textContent = players[1].name;

// 3️⃣ Ambil semua kotak
const squares = document.querySelectorAll(".square");

// 4️⃣ Set pemain awal
let currentPlayer = players[0];

// 5️⃣ Tambahkan event klik ke setiap kotak
squares.forEach(square => {
  square.addEventListener("click", () => {
    if (square.textContent) return;

    square.textContent = currentPlayer.symbol;

    currentPlayer = (currentPlayer === players[0]) ? players[1] : players[0];
  });
});
 

// spiceGirls.motto
// spiceGirls.members[1]
// spiceGirls.albums[1]
// spiceGirls.members[4].name