const cells = document.querySelectorAll(".cell"); // oyun tahtasında ki hücreleri şeçti
const message = document.querySelector(".message"); // oyun durum mesajı göstermek için seşildi

let currentPlayer = "X"; //şuanki oyuncuyu belirlemek için bu değşken oluşturuldu

let gameBoard = ["", "", "", "", "", "", "", "", ""]; //oyun tahtasını temsil eden dizi başlangıçta boşluklarla doldurulur

let gameIsOver = false; //Oyun bitip bitmedğine dahr değiken oluşturuldu

//kazanma durumlarını kontrol eden function
const checkwin = () => {
  const winPatterns = [
    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8],
    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8],
    [0, 4, 8],
    [2, 4, 6],
  ];

  for (let pattern of winPatterns) {
    const [a, b, c] = pattern;

    if (gameBoard[a] && gameBoard[a] == gameBoard[b] && gameBoard[a] == gameBoard[c]) {
      gameIsOver = true;

      message.textContent = ` ${currentPlayer} YOU WİN!!!!!`;

      cells[a].classList.add("win");
      cells[b].classList.add("win");
      cells[c].classList.add("win");
      return;
    }
  }

  //Oyun tahrası dolduysa ve boş yer yoksa BERABERİK
  if (!gameBoard.includes("")) {
    //? includes function? içi dolumu diye kontrol eder
    gameIsOver = true;
    message.textContent = "oyun berabere";
  }
};

//Oyuncunun hame yapmasını sağlayan funciton

const makeMove = (cellIndex) => {
  //eğer hücre boşsa ve oyun bitmemişşe hamlem yap
  if (!gameBoard[cellIndex] && !gameIsOver) {
    //MEvcut oyuncu işareti eklenir
    gameBoard[cellIndex] = currentPlayer;
    cells[cellIndex].textContent = currentPlayer;
    cells[cellIndex].classList.add(currentPlayer);

    checkwin(); //kazanma durumu kontrol

    //oyuncu değiştirme
    currentPlayer = currentPlayer === "X" ? "O" : "X";
  }
};

restartGame = () => {
  currentPlayer = "X";
  gameBoard = ["", "", "", "", "", "", "", "", ""];
  gameIsOver = false;
  message.textContent = "";

  cells.forEach((cell) => {
    cell.textContent = "";
    cell.classList.remove("win", "X", "O");
  });
};
