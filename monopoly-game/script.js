const host = "https://gstatic.com";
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

const initialBoard = [
    { name: "بڕۆ ⬅️", type: "corner", price: 0, rent: 0, houseCost: 0, houses: 0, group: "", owner: 0, color: "transparent", row: 11, col: 1 },
    { name: "ڕاپەڕین", type: "prop", price: 60, rent: 4, houseCost: 50, houses: 0, group: "brown1", owner: 0, color: "#d35400", row: 10, col: 1 },
    { name: "هەل 🎲", type: "chance", price: 0, rent: 0, houseCost: 0, houses: 0, group: "", owner: 0, color: "transparent", row: 9, col: 1 },
    { name: "بەکرەجۆ", type: "prop", price: 60, rent: 6, houseCost: 50, houses: 0, group: "brown1", owner: 0, color: "#d35400", row: 8, col: 1 },
    { name: "باج (200)", type: "tax", price: 200, rent: 0, houseCost: 0, houses: 0, group: "", owner: 0, color: "transparent", row: 7, col: 1 },
    { name: "پاسەکانی بەکرەجۆ", type: "bus", price: 200, rent: 25, houseCost: 0, houses: 0, group: "bus", owner: 0, color: "#34495e", row: 6, col: 1 },
    { name: "ئازادی", type: "prop", price: 100, rent: 10, houseCost: 50, houses: 0, group: "yellow", owner: 0, color: "#f1c40f", row: 5, col: 1 },
    { name: "بەخت 🎡", type: "luck", price: 0, rent: 0, houseCost: 0, houses: 0, group: "", owner: 0, color: "transparent", row: 4, col: 1 },
    { name: "هەواری تازە", type: "prop", price: 100, rent: 10, houseCost: 50, houses: 0, group: "yellow", owner: 0, color: "#f1c40f", row: 3, col: 1 },
    { name: "گۆیژە", type: "prop", price: 120, rent: 12, houseCost: 50, houses: 0, group: "yellow", owner: 0, color: "#f1c40f", row: 2, col: 1 },
    { name: "سەردان / زیندان ⛓️", type: "corner", price: 0, rent: 0, houseCost: 0, houses: 0, group: "", owner: 0, color: "transparent", row: 1, col: 1 },
    { name: "قڕگە", type: "prop", price: 140, rent: 14, houseCost: 100, houses: 0, group: "green", owner: 0, color: "#27ae60", row: 1, col: 2 },
    { name: "کارەبا ⚡", type: "util", price: 150, rent: 0, houseCost: 0, houses: 0, group: "util", owner: 0, color: "#f39c12", row: 1, col: 3 },
    { name: "شێخ محێدین", type: "prop", price: 140, rent: 14, houseCost: 100, houses: 0, group: "green", owner: 0, color: "#27ae60", row: 1, col: 4 },
    { name: "چوارباخ", type: "prop", price: 160, rent: 16, houseCost: 100, houses: 0, group: "green", owner: 0, color: "#27ae60", row: 1, col: 5 },
    { name: "پاسەکانی سەرا", type: "bus", price: 200, rent: 25, houseCost: 0, houses: 0, group: "bus", owner: 0, color: "#34495e", row: 1, col: 6 },
    { name: "سەرا", type: "prop", price: 180, rent: 18, houseCost: 100, houses: 0, group: "darkblue", owner: 0, color: "#2980b9", row: 1, col: 7 },
    { name: "هەل 🎲", type: "chance", price: 0, rent: 0, houseCost: 0, houses: 0, group: "", owner: 0, color: "transparent", row: 1, col: 8 },
    { name: "سابونکەران", type: "prop", price: 180, rent: 18, houseCost: 100, houses: 0, group: "darkblue", owner: 0, color: "#2980b9", row: 1, col: 9 },
    { name: "مەڵکەندی", type: "prop", price: 200, rent: 20, houseCost: 100, houses: 0, group: "darkblue", owner: 0, color: "#2980b9", row: 1, col: 10 },
    { name: "پارکی بێبەرامبەر 🅿️", type: "corner", price: 0, rent: 0, houseCost: 0, houses: 0, group: "", owner: 0, color: "transparent", row: 1, col: 11 },
    { name: "سەروەری", type: "prop", price: 220, rent: 22, houseCost: 150, houses: 0, group: "red", owner: 0, color: "#e74c3c", row: 2, col: 11 },
    { name: "بەخت 🎡", type: "luck", price: 0, rent: 0, houseCost: 0, houses: 0, group: "", owner: 0, color: "transparent", row: 3, col: 11 },
    { name: "شەکرەکە", type: "prop", price: 220, rent: 22, houseCost: 150, houses: 0, group: "red", owner: 0, color: "#e74c3c", row: 4, col: 11 },
    { name: "سەرچنار", type: "prop", price: 240, rent: 24, houseCost: 150, houses: 0, group: "red", owner: 0, color: "#e74c3c", row: 5, col: 11 },
    { name: "پاسەکانی سەرچنار", type: "bus", price: 200, rent: 25, houseCost: 0, houses: 0, group: "bus", owner: 0, color: "#34495e", row: 6, col: 11 },
    { name: "ئیسکان", type: "prop", price: 260, rent: 26, houseCost: 150, houses: 0, group: "lightblue", owner: 0, color: "#3498db", row: 7, col: 11 },
    { name: "تووی مەلیک", type: "prop", price: 260, rent: 26, houseCost: 150, houses: 0, group: "lightblue", owner: 0, color: "#3498db", row: 8, col: 11 },
    { name: "ئاو 🚰", type: "util", price: 150, rent: 0, houseCost: 0, houses: 0, group: "util", owner: 0, color: "#00cec9", row: 9, col: 11 },
    { name: "هەوارە بەرزە", type: "prop", price: 280, rent: 28, houseCost: 150, houses: 0, group: "lightblue", owner: 0, color: "#3498db", row: 10, col: 11 },
    { name: "بڕۆ بۆ بەندیخانە 👮", type: "corner", price: 0, rent: 0, houseCost: 0, houses: 0, group: "", owner: 0, color: "transparent", row: 11, col: 11 },
    { name: "بەرانان", type: "prop", price: 300, rent: 30, houseCost: 200, houses: 0, group: "brown2", owner: 0, color: "#795548", row: 11, col: 10 },
    { name: "ڕزگاری", type: "prop", price: 300, rent: 30, houseCost: 200, houses: 0, group: "brown2", owner: 0, color: "#795548", row: 11, col: 9 },
    { name: "هەل 🎲", type: "chance", price: 0, rent: 0, houseCost: 0, houses: 0, group: "", owner: 0, color: "transparent", row: 11, col: 8 },
    { name: "بەختیاری", type: "prop", price: 320, rent: 32, houseCost: 200, houses: 0, group: "brown2", owner: 0, color: "#795548", row: 11, col: 7 },
    { name: "پاسەکانی ڕزگاری", type: "bus", price: 200, rent: 25, houseCost: 0, houses: 0, group: "bus", owner: 0, color: "#34495e", row: 11, col: 6 },
    { name: "بەخت 🎡", type: "luck", price: 0, rent: 0, houseCost: 0, houses: 0, group: "", owner: 0, color: "transparent", row: 11, col: 5 },
    { name: "عەلی ناجی", type: "prop", price: 350, rent: 35, houseCost: 200, houses: 0, group: "purple", owner: 0, color: "#8e44ad", row: 11, col: 4 },
    { name: "سەرانە (100)", type: "tax", price: 100, rent: 0, houseCost: 0, houses: 0, group: "", owner: 0, color: "transparent", row: 11, col: 3 },
    { name: "عەقاری", type: "prop", price: 400, rent: 50, houseCost: 200, houses: 0, group: "purple", owner: 0, color: "#8e44ad", row: 11, col: 2 }
];

const initialPlayers = [
    { id: 1, name: "یاریزانی ١", pos: 0, money: 1500, color: "#ff7675", class: "p1-token", properties: [], inJail: false, jailTurns: 0, doublesCount: 0 },
    { id: 2, name: "یاریزانی ٢", pos: 0, money: 1500, color: "#74b9ff", class: "p2-token", properties: [], inJail: false, jailTurns: 0, doublesCount: 0 }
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

const boardEl = document.getElementById("board");
initialBoard.forEach((cell, index) => {
    const cellDiv = document.createElement("div");
    cellDiv.className = cell.type === "corner" ? "cell corner" : "cell";
    cellDiv.style.gridRow = cell.row;
    cellDiv.style.gridColumn = cell.col;
    cellDiv.id = `cell-${index}`;
    const colorBar = cell.color !== "transparent" ? `<div class="color-bar" style="background-color:${cell.color}"><div class="houses-row" id="houses-${index}"></div></div>` : "";
    const priceTag = (cell.price > 0 && cell.type !== "tax") ? `<div class="cell-price">${cell.price}</div>` : "";
    cellDiv.innerHTML = `${colorBar}<span class="owner-badge" id="owner-${index}"></span><div class="cell-name">${cell.name}</div>${priceTag}<div class="tokens" id="tokens-${index}"></div>`;
    boardEl.appendChild(cellDiv);
});

document.getElementById("select-p1").onclick = () => { myPlayerId = 1; document.getElementById("role-selector").style.display = "none"; document.getElementById("my-role-text").innerText = "تۆ: 🔴 یاریزانی ١"; updateUI(); };
document.getElementById("select-p2").onclick = () => { myPlayerId = 2; document.getElementById("role-selector").style.display = "none"; document.getElementById("my-role-text").innerText = "تۆ: 🔵 یاریزانی ٢"; updateUI(); };

function saveGameState() {
    if (setFn && gameRef) setFn(gameRef, gameState);
    updateUI();
}

function getPlayerMonopolies(playerId) {
    const groups = {};
    gameState.board.forEach(c => {
        if (c.type === "prop" && c.group) {
            if (!groups[c.group]) groups[c.group] = new Array();
            groups[c.group].push(c);
        }
    });
    const owned = new Array();
    for (const g in groups) {
        if (groups[g].every(c => c.owner === playerId)) owned.push(g);
    }
    return owned;
}

function calculateRent(cell, diceSum) {
    if (cell.type === "prop") {
        const hasMono = getPlayerMonopolies(cell.owner).includes(cell.group);
        if (cell.houses === 0) return hasMono ? cell.rent * 2 : cell.rent;
        const mult = { 1: 5, 2: 15, 3: 45, 4: 80, 5: 125 };
        return cell.rent * (mult[cell.houses] || 1);
    }
    if (cell.type === "bus") {
        const count = gameState.board.filter(c => c.type === "bus" && c.owner === cell.owner).length;
        return 25 * Math.pow(2, count - 1);
    }
    if (cell.type === "util") {
        const count = gameState.board.filter(c => c.type === "util" && c.owner === cell.owner).length;
        return count === 2 ? diceSum * 10 : diceSum * 4;
    }
    return 0;
}

function updateUI() {
    gameState.players.forEach(p => {
        document.getElementById(`p${p.id}-money`).innerText = p.money;
        const list = p.properties || new Array();
