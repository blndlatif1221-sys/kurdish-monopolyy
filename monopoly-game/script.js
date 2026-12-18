const pId = "kurdish-monopoly-5a51e";

const firebaseConfig = {
    apiKey: "AIzaSyC5CH3c3rxh25SClbwGuWJ46JTFgrH3zqc",
    authDomain: pId + ".firebaseapp.com",
    databaseURL: atob("aHR0cHM6Ly9rdXJkaXNoLW1vbm9wb2x5LTVhNTFlLWRlZmF1bHQtcnRkYi5maXJlYmFzZWlvLmNvbQ=="),
    projectId: pId,
    storageBucket: pId + ".firebasestorage.app",
    messagingSenderId: "1092925904966",
    appId: "1:1092925904966:web:f3e36affccc1c8324ed247"
};

// ١٦ خانەی تەختەی یارییەکە (٥x٥)
const initialBoard = [
    { name: "دەستپێک 🏁", price: 0, rent: 0, owner: 0, color: "#10b981", row: 1, col: 1 },
    { name: "سلێمانی", price: 100, rent: 30, owner: 0, color: "#ef4444", row: 1, col: 2 },
    { name: "هەولێر", price: 120, rent: 35, owner: 0, color: "#ef4444", row: 1, col: 3 },
    { name: "کۆیە", price: 130, rent: 40, owner: 0, color: "#ef4444", row: 1, col: 4 },
    { name: "بەخت 🎲", price: 0, rent: 0, owner: 0, color: "#a855f7", row: 1, col: 5 },
    { name: "دهۆک", price: 150, rent: 45, owner: 0, color: "#3b82f6", row: 2, col: 5 },
    { name: "زاخۆ", price: 160, rent: 50, owner: 0, color: "#3b82f6", row: 3, col: 5 },
    { name: "ئاکرێ", price: 170, rent: 55, owner: 0, color: "#3b82f6", row: 4, col: 5 },
    { name: "زیندان ⛓️", price: 0, rent: 0, owner: 0, color: "#64748b", row: 5, col: 5 },
    { name: "کەرکوک", price: 190, rent: 60, owner: 0, color: "#eab308", row: 5, col: 4 },
    { name: "هەڵەبجە", price: 200, rent: 65, owner: 0, color: "#eab308", row: 5, col: 3 },
    { name: "چەمچەماڵ", price: 210, rent: 70, owner: 0, color: "#eab308", row: 5, col: 2 },
    { name: "پشوودان ☕", price: 0, rent: 0, owner: 0, color: "#14b8a6", row: 5, col: 1 },
    { name: "سۆران", price: 230, rent: 75, owner: 0, color: "#f97316", row: 4, col: 1 },
    { name: "ڕانیە", price: 250, rent: 80, owner: 0, color: "#f97316", row: 3, col: 1 },
    { name: "قەڵادزێ", price: 270, rent: 90, owner: 0, color: "#f97316", row: 2, col: 1 }
];

const initialPlayers = [
    { id: 1, name: "یاریزانی ١", pos: 0, money: 1500, color: "#ff6b6b", class: "p1-token", properties: [] },
    { id: 2, name: "یاریزانی ٢", pos: 0, money: 1500, color: "#60a5fa", class: "p2-token", properties: [] }
];

let gameState = {
    board: JSON.parse(JSON.stringify(initialBoard)),
    players: JSON.parse(JSON.stringify(initialPlayers)),
    currentPlayerIndex: 0,
    dice: "🎲",
    message: "بەخێربێن! یاریزانی خۆت هەڵبژێرە."
};

let myPlayerId = null;
let pendingBuyCellIndex = null;
let gameRef = null;

// دروستکردنی خانەکان یەکسەر لەسەر تەختەکە
const boardEl = document.getElementById("board");
initialBoard.forEach((cell, index) => {
    const cellDiv = document.createElement("div");
    cellDiv.className = "cell";
    cellDiv.style.gridRow = cell.row;
    cellDiv.style.gridColumn = cell.col;
    cellDiv.id = `cell-${index}`;

    cellDiv.innerHTML = `
        <div class="color-bar" style="background-color: ${cell.color}"></div>
        <div id="owner-${index}" class="owner-flag"></div>
        <div class="cell-name">${cell.name}</div>
        ${cell.price > 0 ? `<div class="cell-price">${cell.price}$</div>` : `<div></div>`}
        <div class="tokens" id="tokens-${index}"></div>
    `;
    boardEl.appendChild(cellDiv);
});

// بەستنەوە بە فایەربەیس بە شێوەی سەلامەت
try {
    if (typeof firebase !== "undefined") {
        firebase.initializeApp(firebaseConfig);
        const db = firebase.database();
        gameRef = db.ref("monopoly_room_v2");

        gameRef.on("value", (snapshot) => {
            const data = snapshot.val();
            if (data) {
                gameState = data;
                gameState.players.forEach(p => {
                    if (!p.properties) p.properties = [];
                });
                updateUI();
            } else {
                saveGameState();
            }
        });
    }
} catch (e) {
    console.log(e);
}

document.getElementById("select-p1").addEventListener("click", () => selectRole(1));
document.getElementById("select-p2").addEventListener("click", () => selectRole(2));

function selectRole(id) {
    myPlayerId = id;
    document.getElementById("role-selector").classList.add("hidden");
    const badge = document.getElementById("my-role-badge");
    badge.classList.remove("hidden");
    badge.innerText = id === 1 ? "تۆ: 🔴 یاریزانی ١" : "تۆ: 🔵 یاریزانی ٢";
    updateUI();
}

function saveGameState() {
    if (gameRef) {
        gameRef.set(gameState);
    }
    updateUI();
}

function updateUI() {
    gameState.players.forEach(p => {
        document.getElementById(`p${p.id}-money`).innerText = p.money;
        const propsList = p.properties || [];
        document.getElementById(`p${p.id}-props`).innerText = propsList.length > 0 ? propsList.join(" • ") : "هیچ";
    });

    gameState.board.forEach((cell, index) => {
        const ownerEl = document.getElementById(`owner-${index}`);
        if (cell.owner === 1) {
            ownerEl.innerText = "🔴 موڵکی ١";
            ownerEl.style.background = "#fee2e2";
            ownerEl.style.color = "#b91c1c";
        } else if (cell.owner === 2) {
            ownerEl.innerText = "🔵 موڵکی ٢";
            ownerEl.style.background = "#dbeafe";
            ownerEl.style.color = "#1d4ed8";
        } else {
            ownerEl.innerText = "";
            ownerEl.style.background = "transparent";
        }
    });

    document.querySelectorAll(".tokens").forEach(el => el.innerHTML = "");
    gameState.players.forEach(player => {
        const tokenContainer = document.getElementById(`tokens-${player.pos}`);
        const token = document.createElement("div");
        token.className = `token ${player.class}`;
        tokenContainer.appendChild(token);
    });

    const currentPlayer = gameState.players[gameState.currentPlayerIndex];
    const turnSpan = document.getElementById("current-player");
    turnSpan.innerText = currentPlayer.name;
    turnSpan.style.color = currentPlayer.color;

    document.getElementById("dice-result").innerText = gameState.dice;
    document.getElementById("message").innerText = gameState.message;

    document.getElementById("p1-card").classList.toggle("active-turn", gameState.currentPlayerIndex === 0);
    document.getElementById("p2-card").classList.toggle("active-turn", gameState.currentPlayerIndex === 1);

    const rollBtn = document.getElementById("roll-btn");
    if (myPlayerId && currentPlayer.id !== myPlayerId) {
        rollBtn.disabled = true;
        rollBtn.style.opacity = "0.5";
        rollBtn.innerText = "⏳ چاوەڕێی بەرامبەر بە...";
    } else {
        rollBtn.disabled = false;
        rollBtn.style.opacity = "1";
        rollBtn.innerText = "🎲 زار هەڵبدە";
    }
}

function finishTurn(statusMsg) {
    const currentPlayer = gameState.players[gameState.currentPlayerIndex];
    if (currentPlayer.money <= 0) {
        statusMsg = `🏆 یارییەکە کۆتایی هات! ${currentPlayer.name} مایەپووچ بوو!`;
    }
    gameState.message = statusMsg;
    gameState.currentPlayerIndex = (gameState.currentPlayerIndex + 1) % gameState.players.length;
    saveGameState();
}

document.getElementById("roll-btn").addEventListener("click", () => {
    if (!myPlayerId) {
        alert("تکایە سەرەتا هەڵبژێرە کە یاریزانی ١ـیت یان ٢!");
        return;
    }

    let currentPlayer = gameState.players[gameState.currentPlayerIndex];
    if (currentPlayer.id !== myPlayerId) return;

    const diceEl = document.getElementById("dice-result");
    diceEl.classList.remove("shake");
    void diceEl.offsetWidth;
    diceEl.classList.add("shake");

    const diceNum = Math.floor(Math.random() * 6) + 1;
    const diceFaces = ["⚀", "⚁", "⚂", "⚃", "⚄", "⚅"];
    gameState.dice = `${diceFaces[diceNum - 1]} (${diceNum})`;

    let oldPos = currentPlayer.pos;
    currentPlayer.pos = (currentPlayer.pos + diceNum) % gameState.board.length;

    let statusMsg = `${currentPlayer.name} چووە سەر ${gameState.board[currentPlayer.pos].name}. `;

    if (currentPlayer.pos < oldPos) {
        currentPlayer.money += 200;
        statusMsg += "تێپەڕی بەسەر دەستپێک و 200$ی وەرگرت! ";
    }

    const landedCell = gameState.board[currentPlayer.pos];

    if (landedCell.price > 0) {
        if (landedCell.owner === 0) {
            if (currentPlayer.money >= landedCell.price) {
                pendingBuyCellIndex = currentPlayer.pos;
                document.getElementById("modal-header-color").style.backgroundColor = landedCell.color;
                document.getElementById("modal-city-name").innerText = landedCell.name;
                document.getElementById("modal-city-price").innerText = landedCell.price + "$";
                document.getElementById("modal-city-rent").innerText = landedCell.rent + "$";
                document.getElementById("buy-modal").classList.remove("hidden");
                updateUI();
                return;
            } else {
                statusMsg += "پارەی پێویستت نییە بۆ کڕین. ";
            }
        } else if (landedCell.owner !== currentPlayer.id) {
            const ownerPlayer = gameState.players.find(p => p.id === landedCell.owner);
            currentPlayer.money -= landedCell.rent;
            ownerPlayer.money += landedCell.rent;
            statusMsg += `کرێی ${landedCell.rent}$ی دا بە ${ownerPlayer.name}! `;
        }
    } else if (landedCell.name.includes("بەخت")) {
        const luck = Math.random() > 0.5 ? 150 : -75;
        currentPlayer.money += luck;
        statusMsg += luck > 0 ? "بەختت هەبوو! 150$ت بردەوە 🎉 " : "75$ غەرامە درایت 💸 ";
    } else if (landedCell.name.includes("زیندان")) {
        currentPlayer.money -= 50;
        statusMsg += "کەوتیتە زیندان و 50$ت دا ⛓️ ";
    }

    finishTurn(statusMsg);
});

document.getElementById("confirm-buy-btn").addEventListener("click", () => {
    if (pendingBuyCellIndex === null) return;
    let currentPlayer = gameState.players[gameState.currentPlayerIndex];
    let cell = gameState.board[pendingBuyCellIndex];

    currentPlayer.money -= cell.price;
