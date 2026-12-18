const host = "https://gstatic.com";
const ver = "10.12.2";
const fbBase = `https://${host}/firebasejs/${ver}/`;

const pId = "kurdish-monopoly-5a51e";

// زانیاری پڕۆژەی Firebaseـەکەی تۆ بە تەواوی
const firebaseConfig = {
    apiKey: "AIzaSyC5CH3c3rxh25SClbwGuWJ46JTFgrH3zqc",
    authDomain: `${pId}.firebaseapp.com`,
    databaseURL: `https://${pId}https://firebaseio.com`,
    projectId: pId,
    storageBucket: `${pId}.firebasestorage.app`,
    messagingSenderId: "1092925904966",
    appId: "1:1092925904966:web:f3e36affccc1c8324ed247"
};

const initialBoard = [
    { name: "دەستپێک (GO)", price: 0, rent: 0, owner: 0, color: "#2ecc71", row: 1, col: 1 },
    { name: "سلێمانی", price: 100, rent: 25, owner: 0, color: "#e74c3c", row: 1, col: 2 },
    { name: "هەولێر", price: 120, rent: 30, owner: 0, color: "#e74c3c", row: 1, col: 3 },
    { name: "بەخت 🎲", price: 0, rent: 0, owner: 0, color: "#9b59b6", row: 1, col: 4 },
    { name: "دهۆک", price: 140, rent: 35, owner: 0, color: "#3498db", row: 2, col: 4 },
    { name: "کەرکوک", price: 160, rent: 40, owner: 0, color: "#3498db", row: 3, col: 4 },
    { name: "زیندان ⛓️", price: 0, rent: 0, owner: 0, color: "#7f8c8d", row: 4, col: 4 },
    { name: "هەڵەبجە", price: 180, rent: 45, owner: 0, color: "#f1c40f", row: 4, col: 3 },
    { name: "زاخۆ", price: 200, rent: 50, owner: 0, color: "#f1c40f", row: 4, col: 2 },
    { name: "پشوودان ☕", price: 0, rent: 0, owner: 0, color: "#95a5a6", row: 4, col: 1 },
    { name: "سۆران", price: 220, rent: 55, owner: 0, color: "#e67e22", row: 3, col: 1 },
    { name: "ڕانیە", price: 240, rent: 60, owner: 0, color: "#e67e22", row: 2, col: 1 }
];

const initialPlayers = [
    { id: 1, name: "یاریزانی ١", pos: 0, money: 1500, color: "red", class: "p1-token", properties: [] },
    { id: 2, name: "یاریزانی ٢", pos: 0, money: 1500, color: "blue", class: "p2-token", properties: [] }
];

let gameState = {
    board: JSON.parse(JSON.stringify(initialBoard)),
    players: JSON.parse(JSON.stringify(initialPlayers)),
    currentPlayerIndex: 0,
    dice: "🎲",
    message: "بەخێربێن! یاریزانی خۆت هەڵبژێرە و دەست پێبکە."
};

let myPlayerId = null;
let db = null;
let gameRef = null;
let setFn = null;

// دروستکردنی خانەکان یەکسەر
const boardEl = document.getElementById("board");
initialBoard.forEach((cell, index) => {
    const cellDiv = document.createElement("div");
    cellDiv.className = "cell";
    cellDiv.style.gridRow = cell.row;
    cellDiv.style.gridColumn = cell.col;
    cellDiv.id = `cell-${index}`;

    cellDiv.innerHTML = `
        <div class="color-bar" style="background-color: ${cell.color}"></div>
        <div id="owner-${index}" style="font-size: 11px;"></div>
        <div>${cell.name}</div>
        <div>${cell.price > 0 ? cell.price + "$" : ""}</div>
        <div class="tokens" id="tokens-${index}"></div>
    `;
    boardEl.appendChild(cellDiv);
});

// هەڵبژاردنی یاریزان
document.getElementById("select-p1").addEventListener("click", () => selectRole(1));
document.getElementById("select-p2").addEventListener("click", () => selectRole(2));

function selectRole(id) {
    myPlayerId = id;
    document.getElementById("role-selector").style.display = "none";
    document.getElementById("my-role-text").innerText = id === 1 ? "تۆ: 🔴 یاریزانی ١" : "تۆ: 🔵 یاریزانی ٢";
    updateUI();
}

function saveGameState() {
    if (setFn && gameRef) {
        setFn(gameRef, gameState);
    }
    updateUI();
}

function updateUI() {
    gameState.players.forEach(p => {
        document.getElementById(`p${p.id}-money`).innerText = p.money;
        const propsList = p.properties || [];
        document.getElementById(`p${p.id}-props`).innerText = propsList.length > 0 ? propsList.join("، ") : "هیچ";
    });

    gameState.board.forEach((cell, index) => {
        const ownerEl = document.getElementById(`owner-${index}`);
        if (cell.owner === 1) ownerEl.innerText = "🔴 موڵکی ١";
        else if (cell.owner === 2) ownerEl.innerText = "🔵 موڵکی ٢";
        else ownerEl.innerText = "";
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
        rollBtn.innerText = "چاوەڕێی یاریزانەکەی تر بە...";
    } else {
        rollBtn.disabled = false;
        rollBtn.style.opacity = "1";
        rollBtn.innerText = "زار هەڵبدە";
    }
}

// فەرمانی هەڵدانی زار
document.getElementById("roll-btn").addEventListener("click", () => {
    if (!myPlayerId) {
        alert("تکایە سەرەتا هەڵبژێرە کە یاریزانی ١ـیت یان ٢!");
        return;
    }

    let currentPlayer = gameState.players[gameState.currentPlayerIndex];
    if (currentPlayer.id !== myPlayerId) return;

    const diceNum = Math.floor(Math.random() * 6) + 1;
    gameState.dice = `🎲 ${diceNum}`;

    let oldPos = currentPlayer.pos;
    currentPlayer.pos = (currentPlayer.pos + diceNum) % gameState.board.length;

    let statusMsg = `${currentPlayer.name} چووە سەر ${gameState.board[currentPlayer.pos].name}. `;

    if (currentPlayer.pos < oldPos) {
        currentPlayer.money += 200;
        statusMsg += "تێپەڕی بەسەر دەستپێکدا و 200$ی وەرگرت! ";
    }

    const landedCell = gameState.board[currentPlayer.pos];

    if (landedCell.price > 0) {
        if (landedCell.owner === 0) {
            if (currentPlayer.money >= landedCell.price) {
                const wantToBuy = confirm(`${currentPlayer.name}، دەتەوێت شاری (${landedCell.name}) بکڕیت بە ${landedCell.price}$؟`);
                if (wantToBuy) {
                    currentPlayer.money -= landedCell.price;
                    landedCell.owner = currentPlayer.id;
                    if (!currentPlayer.properties) currentPlayer.properties = [];
                    currentPlayer.properties.push(landedCell.name);
                    statusMsg += `شاری ${landedCell.name}ی کڕی! `;
                }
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
        const luck = Math.random() > 0.5 ? 100 : -50;
        currentPlayer.money += luck;
        statusMsg += luck > 0 ? "بەختت هەبوو! 100$ت بردەوە 🎉 " : "50$ غەرامە درایت 💸 ";
    } else if (landedCell.name.includes("زیندان")) {
        currentPlayer.money -= 50;
        statusMsg += "کەوتیتە زیندان و 50$ت دا ⛓️ ";
    }

    if (currentPlayer.money <= 0) {
        statusMsg = `یارییەکە کۆتایی هات! ${currentPlayer.name} مایەپووچ بوو!`;
    }

    gameState.message = statusMsg;
    gameState.currentPlayerIndex = (gameState.currentPlayerIndex + 1) % gameState.players.length;

    saveGameState();
});

document.getElementById("reset-btn").addEventListener("click", () => {
    if (confirm("دڵنیایت دەتەوێت یارییەکە لە سەرەتاوە دەست پێبکەیتەوە؟")) {
        gameState = {
            board: JSON.parse(JSON.stringify(initialBoard)),
            players: JSON.parse(JSON.stringify(initialPlayers)),
            currentPlayerIndex: 0,
            dice: "🎲",
            message: "یارییەکی نوێ دەستی پێکرد!"
        };
        saveGameState();
    }
});

updateUI();

// بەستنەوە بە Firebase
async function connectFirebase() {
    try {
        const { initializeApp } = await import(fbBase + "firebase-app.js");
        const { getDatabase, ref, set, onValue } = await import(fbBase + "firebase-database.js");
        const app = initializeApp(firebaseConfig);
        db = getDatabase(app);
        gameRef = ref(db, "monopoly_room_1");
        setFn = set;

        onValue(gameRef, (snapshot) => {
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
    } catch (err) {
        console.error("Firebase error:", err);
    }
}
connectFirebase();
