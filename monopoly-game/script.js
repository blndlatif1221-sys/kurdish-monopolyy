const host = "gstatic.com";
const ver = "10.12.2";
const fbBase = `https://${host}/firebasejs/${ver}/`;

const pId = "kurdish-monopoly-5a51e";

const firebaseConfig = {
    apiKey: "AIzaSyC5CH3c3rxh25SClbwGuWJ46JTFgrH3zqc",
    authDomain: `${pId}.firebaseapp.com`,
    databaseURL: `https://${pId}https://firebaseio.com`,
    projectId: pId,
    storageBucket: `${pId}.firebasestorage.app`,
    messagingSenderId: "1092925904966",
    appId: "1:1092925904966:web:f3e36affccc1c8324ed247"
};

// هەموو ٤٠ خانەکە رێک وەک وێنەی تەختەکەت (لە گۆشەی خوارەوەی چەپ بەرەو سەرەوە)
const initialBoard = [
    // ڕیزی چەپ (لە خوارەوە بۆ سەرەوە)
    { name: "بڕۆ ⬅️", type: "corner", price: 0, rent: 0, owner: 0, color: "transparent", row: 11, col: 1 },
    { name: "ڕاپەڕین", type: "prop", price: 60, rent: 15, owner: 0, color: "#d35400", row: 10, col: 1 },
    { name: "هەل 🎲", type: "chance", price: 0, rent: 0, owner: 0, color: "transparent", row: 9, col: 1 },
    { name: "بەکرەجۆ", type: "prop", price: 60, rent: 15, owner: 0, color: "#d35400", row: 8, col: 1 },
    { name: "باج (200)", type: "tax", price: 200, rent: 0, owner: 0, color: "transparent", row: 7, col: 1 },
    { name: "پاسەکانی بەکرەجۆ", type: "bus", price: 200, rent: 50, owner: 0, color: "#34495e", row: 6, col: 1 },
    { name: "ئازادی", type: "prop", price: 100, rent: 25, owner: 0, color: "#f1c40f", row: 5, col: 1 },
    { name: "بەخت 🎡", type: "luck", price: 0, rent: 0, owner: 0, color: "transparent", row: 4, col: 1 },
    { name: "هەواری تازە", type: "prop", price: 100, rent: 25, owner: 0, color: "#f1c40f", row: 3, col: 1 },
    { name: "گۆیژە", type: "prop", price: 120, rent: 30, owner: 0, color: "#f1c40f", row: 2, col: 1 },

    // ڕیزی سەرەوە (لە چەپەوە بۆ ڕاست)
    { name: "سەردان / زیندان ⛓️", type: "corner", price: 0, rent: 0, owner: 0, color: "transparent", row: 1, col: 1 },
    { name: "قڕگە", type: "prop", price: 140, rent: 35, owner: 0, color: "#27ae60", row: 1, col: 2 },
    { name: "کارەبا ⚡", type: "util", price: 150, rent: 40, owner: 0, color: "#f39c12", row: 1, col: 3 },
    { name: "شێخ محێدین", type: "prop", price: 140, rent: 35, owner: 0, color: "#27ae60", row: 1, col: 4 },
    { name: "چوارباخ", type: "prop", price: 160, rent: 40, owner: 0, color: "#27ae60", row: 1, col: 5 },
    { name: "پاسەکانی سەرا", type: "bus", price: 200, rent: 50, owner: 0, color: "#34495e", row: 1, col: 6 },
    { name: "سەرا", type: "prop", price: 180, rent: 45, owner: 0, color: "#2980b9", row: 1, col: 7 },
    { name: "هەل 🎲", type: "chance", price: 0, rent: 0, owner: 0, color: "transparent", row: 1, col: 8 },
    { name: "سابونکەران", type: "prop", price: 180, rent: 45, owner: 0, color: "#2980b9", row: 1, col: 9 },
    { name: "مەڵکەندی", type: "prop", price: 200, rent: 50, owner: 0, color: "#2980b9", row: 1, col: 10 },

    // ڕیزی ڕاست (لە سەرەوە بۆ خوارەوە)
    { name: "پارکی بێبەرامبەر 🅿️", type: "corner", price: 0, rent: 0, owner: 0, color: "transparent", row: 1, col: 11 },
    { name: "سەروەری", type: "prop", price: 220, rent: 55, owner: 0, color: "#e74c3c", row: 2, col: 11 },
    { name: "بەخت 🎡", type: "luck", price: 0, rent: 0, owner: 0, color: "transparent", row: 3, col: 11 },
    { name: "شەکرەکە", type: "prop", price: 220, rent: 55, owner: 0, color: "#e74c3c", row: 4, col: 11 },
    { name: "سەرچنار", type: "prop", price: 240, rent: 60, owner: 0, color: "#e74c3c", row: 5, col: 11 },
    { name: "پاسەکانی سەرچنار", type: "bus", price: 200, rent: 50, owner: 0, color: "#34495e", row: 6, col: 11 },
    { name: "ئیسکان", type: "prop", price: 260, rent: 65, owner: 0, color: "#3498db", row: 7, col: 11 },
    { name: "تووی مەلیک", type: "prop", price: 260, rent: 65, owner: 0, color: "#3498db", row: 8, col: 11 },
    { name: "ئاو 🚰", type: "util", price: 150, rent: 40, owner: 0, color: "#00cec9", row: 9, col: 11 },
    { name: "هەوارە بەرزە", type: "prop", price: 280, rent: 70, owner: 0, color: "#3498db", row: 10, col: 11 },

    // ڕیزی خوارەوە (لە ڕاستەوە بۆ چەپ)
    { name: "بڕۆ بۆ بەندیخانە 👮", type: "corner", price: 0, rent: 0, owner: 0, color: "transparent", row: 11, col: 11 },
    { name: "بەرانان", type: "prop", price: 300, rent: 75, owner: 0, color: "#795548", row: 11, col: 10 },
    { name: "ڕزگاری", type: "prop", price: 300, rent: 75, owner: 0, color: "#795548", row: 11, col: 9 },
    { name: "هەل 🎲", type: "chance", price: 0, rent: 0, owner: 0, color: "transparent", row: 11, col: 8 },
    { name: "بەختیاری", type: "prop", price: 320, rent: 80, owner: 0, color: "#795548", row: 11, col: 7 },
    { name: "پاسەکانی ڕزگاری", type: "bus", price: 200, rent: 50, owner: 0, color: "#34495e", row: 11, col: 6 },
    { name: "بەخت 🎡", type: "luck", price: 0, rent: 0, owner: 0, color: "transparent", row: 11, col: 5 },
    { name: "عەلی ناجی", type: "prop", price: 350, rent: 90, owner: 0, color: "#8e44ad", row: 11, col: 4 },
    { name: "سەرانە (100)", type: "tax", price: 100, rent: 0, owner: 0, color: "transparent", row: 11, col: 3 },
    { name: "عەقاری", type: "prop", price: 400, rent: 110, owner: 0, color: "#8e44ad", row: 11, col: 2 }
];

const initialPlayers = [
    { id: 1, name: "یاریزانی ١", pos: 0, money: 1500, color: "#ff7675", class: "p1-token", properties: [] },
    { id: 2, name: "یاریزانی ٢", pos: 0, money: 1500, color: "#74b9ff", class: "p2-token", properties: [] }
];

let gameState = {
    board: JSON.parse(JSON.stringify(initialBoard)),
    players: JSON.parse(JSON.stringify(initialPlayers)),
    currentPlayerIndex: 0,
    die1: 1,
    die2: 1,
    message: "بەخێربێن! یاریزانی خۆت هەڵبژێرە و دەست پێبکە."
};

let myPlayerId = null;
let isAnimating = false;
let db = null;
let gameRef = null;
let setFn = null;

// دروستکردنی ٤٠ خانەکە
const boardEl = document.getElementById("board");
initialBoard.forEach((cell, index) => {
    const cellDiv = document.createElement("div");
    cellDiv.className = cell.type === "corner" ? "cell corner" : "cell";
    cellDiv.style.gridRow = cell.row;
    cellDiv.style.gridColumn = cell.col;
    cellDiv.id = `cell-${index}`;

    const colorBarHTML = cell.color !== "transparent" 
        ? `<div class="color-bar" style="background-color: ${cell.color}"></div>` 
        : "";

    const priceHTML = (cell.price > 0 && cell.type !== "tax") 
        ? `<div class="cell-price">${cell.price}</div>` 
        : "";

    cellDiv.innerHTML = `
        ${colorBarHTML}
        <span class="owner-badge" id="owner-${index}"></span>
        <div class="cell-name">${cell.name}</div>
        ${priceHTML}
        <div class="tokens" id="tokens-${index}"></div>
    `;
    boardEl.appendChild(cellDiv);
});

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
        if (cell.owner === 1) ownerEl.innerText = "🔴";
        else if (cell.owner === 2) ownerEl.innerText = "🔵";
        else ownerEl.innerText = "";
    });

    // دانانی پۆڵی یاریزانەکان
    document.querySelectorAll(".tokens").forEach(el => el.innerHTML = "");
    gameState.players.forEach(player => {
        const tokenContainer = document.getElementById(`tokens-${player.pos}`);
        if (tokenContainer) {
            const token = document.createElement("div");
            token.className = `token ${player.class}`;
            token.id = `token-p${player.id}`;
            tokenContainer.appendChild(token);
        }
    });

    const currentPlayer = gameState.players[gameState.currentPlayerIndex];
    const turnSpan = document.getElementById("current-player");
    turnSpan.innerText = currentPlayer.name;
    turnSpan.style.color = currentPlayer.color;

    document.getElementById("die1").innerText = gameState.die1 || "🎲";
    document.getElementById("die2").innerText = gameState.die2 || "🎲";
    document.getElementById("message").innerText = gameState.message;

    document.getElementById("p1-card").classList.toggle("active-turn", gameState.currentPlayerIndex === 0);
    document.getElementById("p2-card").classList.toggle("active-turn", gameState.currentPlayerIndex === 1);

    const rollBtn = document.getElementById("roll-btn");
    if ((myPlayerId && currentPlayer.id !== myPlayerId) || isAnimating) {
        rollBtn.disabled = true;
        rollBtn.style.opacity = "0.5";
        rollBtn.innerText = isAnimating ? "دەجووڵێت..." : "چاوەڕێی یاریزانەکەی تر بە...";
    } else {
        rollBtn.disabled = false;
        rollBtn.style.opacity = "1";
        rollBtn.innerText = "🎲 زار هەڵبدە";
    }
}

// فەنکشنی یارمەتیدەر بۆ وەستانی کاتی (بۆ ئەنیمەیشن)
const sleep = (ms) => new Promise(resolve => setTimeout(resolve, ms));

// هەڵدانی زار و جووڵەی هەنگاو بە هەنگاو
document.getElementById("roll-btn").addEventListener("click", async () => {
    if (isAnimating) return;
    if (!myPlayerId) {
        alert("تکایە سەرەتا هەڵبژێرە کە یاریزانی ١ـیت یان ٢!");
        return;
    }

    let currentPlayer = gameState.players[gameState.currentPlayerIndex];
    if (currentPlayer.id !== myPlayerId) return;

    isAnimating = true;
    updateUI();

    // ١. ئەنیمەیشنی خولانەوەی زارەکان
    const die1El = document.getElementById("die1");
