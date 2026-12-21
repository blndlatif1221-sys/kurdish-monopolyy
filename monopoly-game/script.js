const host = "www.gstatic.com";
const ver = "10.12.2";
const fbBase = `https://${host}/firebasejs/${ver}/`;
const pId = "kurdish-monopoly-5a51e";

const firebaseConfig = {
    apiKey: "AIzaSyC5CH3c3rxh25SClbwGuWJ46JTFgrH3zqc",
    authDomain: `${pId}.firebaseapp.com`,
    databaseURL: `https://${pId}-default-rtdb.firebaseio.com`,
    projectId: pId,
    storageBucket: `${pId}.firebasestorage.app`,
    messagingSenderId: "1092925904966",
    appId: "1:1092925904966:web:f3e36affccc1c8324ed247"
};

const initialBoard = [
    { name: "بڕۆ ⬅️", type: "corner", price: 0, rent: 0, houseCost: 0, houses: 0, builtThisVisit: false, group: "", owner: 0, color: "transparent", row: 11, col: 1 },
    { name: "ڕاپەڕین", type: "prop", price: 60, rent: 4, houseCost: 50, houses: 0, builtThisVisit: false, group: "brown1", owner: 0, color: "#d35400", row: 10, col: 1 },
    { name: "هەل 🎲", type: "chance", price: 0, rent: 0, houseCost: 0, houses: 0, builtThisVisit: false, group: "", owner: 0, color: "transparent", row: 9, col: 1 },
    { name: "بەکرەجۆ", type: "prop", price: 60, rent: 6, houseCost: 50, houses: 0, builtThisVisit: false, group: "brown1", owner: 0, color: "#d35400", row: 8, col: 1 },
    { name: "باج (200)", type: "tax", price: 200, rent: 0, houseCost: 0, houses: 0, builtThisVisit: false, group: "", owner: 0, color: "transparent", row: 7, col: 1 },
    { name: "پاسەکانی بەکرەجۆ", type: "bus", price: 200, rent: 25, houseCost: 0, houses: 0, builtThisVisit: false, group: "bus", owner: 0, color: "#34495e", row: 6, col: 1 },
    { name: "ئازادی", type: "prop", price: 100, rent: 10, houseCost: 50, houses: 0, builtThisVisit: false, group: "yellow", owner: 0, color: "#f1c40f", row: 5, col: 1 },
    { name: "بەخت 🎡", type: "luck", price: 0, rent: 0, houseCost: 0, houses: 0, builtThisVisit: false, group: "", owner: 0, color: "transparent", row: 4, col: 1 },
    { name: "هەواری تازە", type: "prop", price: 100, rent: 10, houseCost: 50, houses: 0, builtThisVisit: false, group: "yellow", owner: 0, color: "#f1c40f", row: 3, col: 1 },
    { name: "گۆیژە", type: "prop", price: 120, rent: 12, houseCost: 50, houses: 0, builtThisVisit: false, group: "yellow", owner: 0, color: "#f1c40f", row: 2, col: 1 },
    { name: "سەردان / زیندان ⛓️", type: "corner", price: 0, rent: 0, houseCost: 0, houses: 0, builtThisVisit: false, group: "", owner: 0, color: "transparent", row: 1, col: 1 },
    { name: "قڕگە", type: "prop", price: 140, rent: 14, houseCost: 100, houses: 0, builtThisVisit: false, group: "green", owner: 0, color: "#27ae60", row: 1, col: 2 },
    { name: "کارەبا ⚡", type: "util", price: 150, rent: 0, houseCost: 0, houses: 0, builtThisVisit: false, group: "util", owner: 0, color: "#f39c12", row: 1, col: 3 },
    { name: "شێخ محێدین", type: "prop", price: 140, rent: 14, houseCost: 100, houses: 0, builtThisVisit: false, group: "green", owner: 0, color: "#27ae60", row: 1, col: 4 },
    { name: "چوارباخ", type: "prop", price: 160, rent: 16, houseCost: 100, houses: 0, builtThisVisit: false, group: "green", owner: 0, color: "#27ae60", row: 1, col: 5 },
    { name: "پاسەکانی سەرا", type: "bus", price: 200, rent: 25, houseCost: 0, houses: 0, builtThisVisit: false, group: "bus", owner: 0, color: "#34495e", row: 1, col: 6 },
    { name: "سەرا", type: "prop", price: 180, rent: 18, houseCost: 100, houses: 0, builtThisVisit: false, group: "darkblue", owner: 0, color: "#2980b9", row: 1, col: 7 },
    { name: "هەل 🎲", type: "chance", price: 0, rent: 0, houseCost: 0, houses: 0, builtThisVisit: false, group: "", owner: 0, color: "transparent", row: 1, col: 8 },
    { name: "سابونکەران", type: "prop", price: 180, rent: 18, houseCost: 100, houses: 0, builtThisVisit: false, group: "darkblue", owner: 0, color: "#2980b9", row: 1, col: 9 },
    { name: "مەڵکەندی", type: "prop", price: 200, rent: 20, houseCost: 100, houses: 0, builtThisVisit: false, group: "darkblue", owner: 0, color: "#2980b9", row: 1, col: 10 },
    { name: "پارکی بێبەرامبەر 🅿️", type: "corner", price: 0, rent: 0, houseCost: 0, houses: 0, builtThisVisit: false, group: "", owner: 0, color: "transparent", row: 1, col: 11 },
    { name: "سەروەری", type: "prop", price: 220, rent: 22, houseCost: 150, houses: 0, builtThisVisit: false, group: "red", owner: 0, color: "#e74c3c", row: 2, col: 11 },
    { name: "بەخت 🎡", type: "luck", price: 0, rent: 0, houseCost: 0, houses: 0, builtThisVisit: false, group: "", owner: 0, color: "transparent", row: 3, col: 11 },
    { name: "شەکرەکە", type: "prop", price: 220, rent: 22, houseCost: 150, houses: 0, builtThisVisit: false, group: "red", owner: 0, color: "#e74c3c", row: 4, col: 11 },
    { name: "سەرچنار", type: "prop", price: 240, rent: 24, houseCost: 150, houses: 0, builtThisVisit: false, group: "red", owner: 0, color: "#e74c3c", row: 5, col: 11 },
    { name: "پاسەکانی سەرچنار", type: "bus", price: 200, rent: 25, houseCost: 0, houses: 0, builtThisVisit: false, group: "bus", owner: 0, color: "#34495e", row: 6, col: 11 },
    { name: "ئیسکان", type: "prop", price: 260, rent: 26, houseCost: 150, houses: 0, builtThisVisit: false, group: "lightblue", owner: 0, color: "#3498db", row: 7, col: 11 },
    { name: "تووی مەلیک", type: "prop", price: 260, rent: 26, houseCost: 150, houses: 0, builtThisVisit: false, group: "lightblue", owner: 0, color: "#3498db", row: 8, col: 11 },
    { name: "ئاو 🚰", type: "util", price: 150, rent: 0, houseCost: 0, houses: 0, builtThisVisit: false, group: "util", owner: 0, color: "#00cec9", row: 9, col: 11 },
    { name: "هەوارە بەرزە", type: "prop", price: 280, rent: 28, houseCost: 150, houses: 0, builtThisVisit: false, group: "lightblue", owner: 0, color: "#3498db", row: 10, col: 11 },
    { name: "بڕۆ بۆ بەندیخانە 👮", type: "corner", price: 0, rent: 0, houseCost: 0, houses: 0, builtThisVisit: false, group: "", owner: 0, color: "transparent", row: 11, col: 11 },
    { name: "بەرانان", type: "prop", price: 300, rent: 30, houseCost: 200, houses: 0, builtThisVisit: false, group: "brown2", owner: 0, color: "#795548", row: 11, col: 10 },
    { name: "ڕزگاری", type: "prop", price: 300, rent: 30, houseCost: 200, houses: 0, builtThisVisit: false, group: "brown2", owner: 0, color: "#795548", row: 11, col: 9 },
    { name: "هەل 🎲", type: "chance", price: 0, rent: 0, houseCost: 0, houses: 0, builtThisVisit: false, group: "", owner: 0, color: "transparent", row: 11, col: 8 },
    { name: "بەختیاری", type: "prop", price: 320, rent: 32, houseCost: 200, houses: 0, builtThisVisit: false, group: "brown2", owner: 0, color: "#795548", row: 11, col: 7 },
    { name: "پاسەکانی ڕزگاری", type: "bus", price: 200, rent: 25, houseCost: 0, houses: 0, builtThisVisit: false, group: "bus", owner: 0, color: "#34495e", row: 11, col: 6 },
    { name: "بەخت 🎡", type: "luck", price: 0, rent: 0, houseCost: 0, houses: 0, builtThisVisit: false, group: "", owner: 0, color: "transparent", row: 11, col: 5 },
    { name: "عەلی ناجی", type: "prop", price: 350, rent: 35, houseCost: 200, houses: 0, builtThisVisit: false, group: "purple", owner: 0, color: "#8e44ad", row: 11, col: 4 },
    { name: "سەرانە (100)", type: "tax", price: 100, rent: 0, houseCost: 0, houses: 0, builtThisVisit: false, group: "", owner: 0, color: "transparent", row: 11, col: 3 },
    { name: "عەقاری", type: "prop", price: 400, rent: 50, houseCost: 200, houses: 0, builtThisVisit: false, group: "purple", owner: 0, color: "#8e44ad", row: 11, col: 2 }
];
const initialPlayers = [
    { id: 1, name: "یاریزانی ١", pos: 0, money: 1500, color: "#ff7675", class: "p1-token", badge: "🔴", properties: new Array(), inJail: false, jailTurns: 0, doublesCount: 0, active: true },
    { id: 2, name: "یاریزانی ٢", pos: 0, money: 1500, color: "#74b9ff", class: "p2-token", badge: "🔵", properties: new Array(), inJail: false, jailTurns: 0, doublesCount: 0, active: true },
    { id: 3, name: "یاریزانی ٣", pos: 0, money: 1500, color: "#55efc4", class: "p3-token", badge: "🟢", properties: new Array(), inJail: false, jailTurns: 0, doublesCount: 0, active: true },
    { id: 4, name: "یاریزانی ٤", pos: 0, money: 1500, color: "#ffeaa7", class: "p4-token", badge: "🟡", properties: new Array(), inJail: false, jailTurns: 0, doublesCount: 0, active: true }
];

let gameState = {
    board: JSON.parse(JSON.stringify(initialBoard)),
    players: JSON.parse(JSON.stringify(initialPlayers)),
    currentPlayerIndex: 0,
    die1: 1,
    die2: 1,
    message: "بەخێربێن! یاریزانی خۆت هەڵبژێرە (١، ٢، ٣، ٤) یان دژی ڕۆبۆت یاری بکە."
};

let myPlayerId = null;
let vsBot = false;
let isAnimating = false;
let db = null;
let gameRef = null;
let setFn = null;

const audioCtx = new (window.AudioContext || window.webkitAudioContext)();
function playSFX(type) {
    try {
        if (audioCtx.state === "suspended") audioCtx.resume();
        const osc = audioCtx.createOscillator();
        const gain = audioCtx.createGain();
        osc.connect(gain);
        gain.connect(audioCtx.destination);
        const now = audioCtx.currentTime;

        if (type === "hop") {
            osc.type = "sine";
            osc.frequency.setValueAtTime(320, now);
            osc.frequency.exponentialRampToValueAtTime(580, now + 0.08);
            gain.gain.setValueAtTime(0.15, now);
            gain.gain.exponentialRampToValueAtTime(0.01, now + 0.09);
            osc.start(now);
            osc.stop(now + 0.09);
        } else if (type === "dice") {
            osc.type = "triangle";
            osc.frequency.setValueAtTime(160, now);
            osc.frequency.exponentialRampToValueAtTime(90, now + 0.07);
            gain.gain.setValueAtTime(0.2, now);
            gain.gain.exponentialRampToValueAtTime(0.01, now + 0.07);
            osc.start(now);
            osc.stop(now + 0.07);
        } else if (type === "coin") {
            osc.type = "sine";
            osc.frequency.setValueAtTime(600, now);
            osc.frequency.setValueAtTime(850, now + 0.08);
            gain.gain.setValueAtTime(0.18, now);
            gain.gain.exponentialRampToValueAtTime(0.01, now + 0.25);
            osc.start(now);
            osc.stop(now + 0.25);
        }
    } catch (e) {}
}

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

function selectRole(id, text) {
    myPlayerId = id;
    vsBot = false;
    document.getElementById("role-selector").style.display = "none";
    document.getElementById("my-role-text").innerText = text;
    updateUI();
}

document.getElementById("select-p1").onclick = () => selectRole(1, "تۆ: 🔴 یاریزانی ١");
document.getElementById("select-p2").onclick = () => selectRole(2, "تۆ: 🔵 یاریزانی ٢");
document.getElementById("select-p3").onclick = () => selectRole(3, "تۆ: 🟢 یاریزانی ٣");
document.getElementById("select-p4").onclick = () => selectRole(4, "تۆ: 🟡 یاریزانی ٤");

const botSelectBtn = document.getElementById("select-bot");
if (botSelectBtn) {
    botSelectBtn.onclick = () => {
        myPlayerId = 1;
        vsBot = true;
        gameState.players[1].name = "🤖 ڕۆبۆت";
        gameState.players[2].active = false;
        gameState.players[3].active = false;
        document.getElementById("role-selector").style.display = "none";
        document.getElementById("my-role-text").innerText = "تۆ: 🔴 یاریزانی ١ (دژی 🤖 ڕۆبۆت)";
        saveGameState();
    };
}
function saveGameState() {
    if (setFn && gameRef && !vsBot) setFn(gameRef, gameState);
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

function nextActivePlayerIndex(currentIdx) {
    for (let i = 1; i <= 4; i++) {
        const next = (currentIdx + i) % 4;
        if (gameState.players[next] && gameState.players[next].active !== false && gameState.players[next].money > 0) {
            return next;
        }
    }
    return currentIdx;
}

function updateUI() {
    gameState.players.forEach(p => {
        const mEl = document.getElementById(`p${p.id}-money`);
        const prEl = document.getElementById(`p${p.id}-props`);
        const cardEl = document.getElementById(`p${p.id}-card`);
        if (mEl) mEl.innerText = p.money;
        if (prEl) {
            const list = p.properties || new Array();
            prEl.innerText = (list.length > 0 ? list.join("، ") : "هیچ") + (p.inJail ? " ⛓️(لە زیندان)" : "");
        }
        if (cardEl) {
            cardEl.style.display = p.active === false ? "none" : "block";
            cardEl.classList.toggle("active-turn", gameState.currentPlayerIndex === (p.id - 1));
        }
    });

    const badges = { 1: "🔴", 2: "🔵", 3: "🟢", 4: "🟡" };
    gameState.board.forEach((cell, idx) => {
        const owEl = document.getElementById(`owner-${idx}`);
        if (owEl) owEl.innerText = badges[cell.owner] || "";
        const hEl = document.getElementById(`houses-${idx}`);
        if (hEl) {
            hEl.innerText = cell.houses === 5 ? "🏨" : (cell.houses > 0 ? "🏠".repeat(cell.houses) : "");
        }
    });

    document.querySelectorAll(".tokens").forEach(el => el.innerHTML = "");
    gameState.players.forEach(p => {
        if (p.active === false || p.money <= 0) return;
        const box = document.getElementById(`tokens-${p.pos}`);
        if (box) {
            const t = document.createElement("div");
            t.className = `token ${p.class}`;
            t.id = `token-p${p.id}`;
            box.appendChild(t);
        }
    });

    const cur = gameState.players[gameState.currentPlayerIndex];
    const turnSpan = document.getElementById("current-player");
    turnSpan.innerText = cur.name;
    turnSpan.style.color = cur.color;

    document.getElementById("die1").innerText = gameState.die1 || "🎲";
    document.getElementById("die2").innerText = gameState.die2 || "🎲";
    document.getElementById("message").innerText = gameState.message;

        const isMyTurn = myPlayerId && cur.id === myPlayerId && !isAnimating;
    const rollBtn = document.getElementById("roll-btn");
    if (rollBtn) {
        rollBtn.style.display = isMyTurn ? "inline-block" : "none";
        rollBtn.disabled = !isMyTurn;
        rollBtn.innerText = "هەڵدان";
    }
    const bailBtn = document.getElementById("bail-btn");
    if (bailBtn) bailBtn.style.display = (isMyTurn && cur.inJail && cur.money >= 50) ? "inline-block" : "none";

    // دوگمەی دروستکردنی خانوو/هۆتێل تەنها کاتێک دەردەکەوێت کە لەسەر موڵکەکەی خۆتی و هێشتا لەم سەردانەدا خانووت لەسەری دروست نەکردووە
    const curCell = gameState.board[cur.pos];
    const canBuildHere = isMyTurn && curCell && curCell.type === "prop" && curCell.owner === cur.id && !curCell.builtThisVisit && curCell.houses < 5 && cur.money >= curCell.houseCost;
    const buildBtn = document.getElementById("build-btn");
    if (buildBtn) {
        buildBtn.style.display = canBuildHere ? "inline-block" : "none";
        if (canBuildHere) {
            buildBtn.innerText = curCell.houses === 4 ? `🏨 هۆتێل لە ${curCell.name} (${curCell.houseCost})` : `🏠 خانوو لە ${curCell.name} (${curCell.houseCost})`;
        }
    }
}

const bailBtn = document.getElementById("bail-btn");
if (bailBtn) {
    bailBtn.onclick = () => {
        const cur = gameState.players[gameState.currentPlayerIndex];
        if (cur.inJail && cur.money >= 50) {
            cur.money -= 50;
            cur.inJail = false;
            cur.jailTurns = 0;
            playSFX("coin");
            gameState.message = `${cur.name} 50 دیناری دا و لە زیندان دەرچوو!`;
            saveGameState();
        }
    };
}

const buildBtn = document.getElementById("build-btn");
if (buildBtn) {
    buildBtn.onclick = () => {
        const cur = gameState.players[gameState.currentPlayerIndex];
        const cell = gameState.board[cur.pos];
        if (cell && cell.type === "prop" && cell.owner === cur.id && !cell.builtThisVisit && cell.houses < 5 && cur.money >= cell.houseCost) {
            cur.money -= cell.houseCost;
            cell.houses += 1;
            cell.builtThisVisit = true;
            playSFX("coin");
            gameState.message = cell.houses === 5
                ? `${cur.name} گەڕەکی ${cell.name}ـی کرد بە هۆتێل 🏨!`
                : `${cur.name} خانووی ژمارە ${cell.houses}ـی لە ${cell.name} دروست کرد 🏠!`;
            saveGameState();
        }
    };
}

const sleep = ms => new Promise(r => setTimeout(r, ms));

async function executeTurn(isBotTurn = false) {
    if (isAnimating) return;
    let cur = gameState.players[gameState.currentPlayerIndex];
    isAnimating = true;
    updateUI();

    const d1El = document.getElementById("die1");
    const d2El = document.getElementById("die2");
    d1El.classList.add("rolling-dice");
    d2El.classList.add("rolling-dice");
    playSFX("dice");
    setTimeout(() => playSFX("dice"), 220);

    const d1 = Math.floor(Math.random() * 6) + 1;
    const d2 = Math.floor(Math.random() * 6) + 1;
    const isDouble = (d1 === d2);
    const steps = d1 + d2;

    await sleep(600);
    d1El.classList.remove("rolling-dice");
    d2El.classList.remove("rolling-dice");
    gameState.die1 = d1;
    gameState.die2 = d2;
    const sumBadge = document.getElementById("dice-sum-badge");
    if (sumBadge) { sumBadge.innerText = steps; sumBadge.style.display = "flex"; }
    if (cur.inJail) {
        if (isBotTurn && cur.money >= 250) {
            cur.money -= 50;
            cur.inJail = false;
            cur.jailTurns = 0;
        } else if (isDouble) {
            cur.inJail = false;
            cur.jailTurns = 0;
        } else {
            cur.jailTurns = (cur.jailTurns || 0) + 1;
            if (cur.jailTurns >= 3) { cur.money -= 50; cur.inJail = false; cur.jailTurns = 0; }
            else {
                gameState.message = `${cur.name} لە زیندان مایەوە (${cur.jailTurns}/3).`;
                gameState.currentPlayerIndex = nextActivePlayerIndex(gameState.currentPlayerIndex);
                isAnimating = false;
                saveGameState();
                checkBotTurn();
                return;
            }
        }
    } else if (isDouble) {
        cur.doublesCount = (cur.doublesCount || 0) + 1;
        if (cur.doublesCount >= 3) {
            cur.pos = 10; cur.inJail = true; cur.doublesCount = 0;
            gameState.message = `${cur.name} ٣ جار جووتی هێنا و چووە زیندان!`;
            gameState.currentPlayerIndex = nextActivePlayerIndex(gameState.currentPlayerIndex);
            isAnimating = false;
            saveGameState();
            checkBotTurn();
            return;
        }
    } else {
        cur.doublesCount = 0;
    }

    let passedGo = false;
    for (let i = 0; i < steps; i++) {
        let next = (cur.pos + 1) % 40;
        if (next === 0) passedGo = true;
        cur.pos = next;
        updateUI();
        playSFX("hop");
        const t = document.getElementById(`token-p${cur.id}`);
        if (t) t.classList.add("hopping");
        await sleep(200);
    }

    const cell = gameState.board[cur.pos];
    // هەر کاتێک بە سووڕانەوە هاتەوە سەر موڵکەکەی خۆی، ڕێگای دروستکردنی ١ خانووی نوێی پێدەدرێتەوە
    if (cell.owner === cur.id) {
        cell.builtThisVisit = false;
    }

    let msg = `${cur.name} (${d1}+${d2}=${steps}) چووە سەر ${cell.name}. `;
    if (passedGo) { cur.money += 200; playSFX("coin"); msg += "+200 دیناری (بڕۆ) وەرگرت! "; }

    if (["prop", "bus", "util"].includes(cell.type)) {
        if (cell.owner === 0 && cur.money >= cell.price) {
            const shouldBuy = isBotTurn ? (cur.money - cell.price >= 120) : await askToBuyModal(cell);
            if (shouldBuy) {
                cur.money -= cell.price;
                cell.owner = cur.id;
                cell.builtThisVisit = true;
                if (!cur.properties) cur.properties = new Array();
                cur.properties.push(cell.name);
                playSFX("coin");
                msg += `${cell.name}ـی کڕی! `;
            }
        } else if (cell.owner !== 0 && cell.owner !== cur.id) {
            const owner = gameState.players.find(p => p.id === cell.owner);
            const rent = calculateRent(cell, steps);
            cur.money -= rent;
            owner.money += rent;
            playSFX("coin");
            msg += `کرێی ${rent} دیناری دا بە ${owner.name}! `;
                    } else if (cell.owner === cur.id && cell.type === "prop" && cell.houses < 5) {
            msg += "(موڵکی خۆتە! دەتوانیت ١ خانوو یان هۆتێلی لەسەر دروست بکەیت 🏠) ";
        }
    } else if (cell.type === "tax") {
        cur.money -= cell.price;
        msg += `${cell.price} دینار باجی دا! `;
       } else if (cell.type === "chance" || cell.type === "luck") {
        const cardRes = await showChanceLuckCard(cell.type, isBotTurn);
        cur.money += cardRes.amount;
        if (cardRes.moveTo !== undefined) cur.pos = cardRes.moveTo;
        if (cardRes.jail) { cur.pos = 10; cur.inJail = true; }
        if (cardRes.amount > 0) playSFX("coin");
        msg += ` 🎴 ${cardRes.text} `;

    } else if (cell.name.includes("بڕۆ بۆ بەندیخانە")) {
        cur.pos = 10; cur.inJail = true;
        msg += "نێردرایت بۆ بەندیخانە! ⛓️ ";
    }

    if (isBotTurn && cell.type === "prop" && cell.owner === cur.id && !cell.builtThisVisit && cell.houses < 5 && cur.money - cell.houseCost >= 200) {
        cur.money -= cell.houseCost;
        cell.houses += 1;
        cell.builtThisVisit = true;
        msg += cell.houses === 5 ? `و کردی بە هۆتێل 🏨! ` : `و خانووی لەسەر دروست کرد 🏠! `;
    }

    if (cur.money <= 0) {
        cur.active = false;
        msg += `❌ ${cur.name} مایەپووچ بوو و لە یاری دەرچوو! `;
    }

    const alivePlayers = gameState.players.filter(p => p.active !== false && p.money > 0);
    if (alivePlayers.length === 1) {
        msg = `🏆 پیرۆزە! ${alivePlayers[0].name} براوەی یارییەکە بوو!`;
    } else if (isDouble && !cur.inJail && cur.money > 0) {
        msg += "(جووتە زار! نۆرەیەکی ترت هەیە 🎲)";
    } else {
        gameState.currentPlayerIndex = nextActivePlayerIndex(gameState.currentPlayerIndex);
    }

    gameState.message = msg;
    isAnimating = false;
    saveGameState();
    checkBotTurn();
}

function checkBotTurn() {
    if (vsBot && gameState.currentPlayerIndex === 1 && gameState.players[1].money > 0 && gameState.players[0].money > 0) {
        setTimeout(() => executeTurn(true), 1200);
    }
}

document.getElementById("roll-btn").onclick = () => {
    if (!myPlayerId) return alert("تکایە سەرەتا هەڵبژێرە یاریزانی ١، ٢، ٣، ٤ یان ڕۆبۆت!");
    if (gameState.players[gameState.currentPlayerIndex].id !== myPlayerId) return;
    executeTurn(false);
};

document.getElementById("reset-btn").onclick = () => {
    if (confirm("یارییەکە لە سەرەتاوە دەست پێبکەیتەوە؟")) {
        gameState = {
            board: JSON.parse(JSON.stringify(initialBoard)),
            players: JSON.parse(JSON.stringify(initialPlayers)),
            currentPlayerIndex: 0,
            die1: 1,
            die2: 1,
            message: "یارییەکی نوێ دەستی پێکرد!"
        };
        if (vsBot) {
            gameState.players[1].name = "🤖 ڕۆبۆت";
            gameState.players[2].active = false;
            gameState.players[3].active = false;
        }
        saveGameState();
    }
};

updateUI();

async function connectFirebase() {
    try {
        const { initializeApp } = await import(fbBase + "firebase-app.js");
        const { getDatabase, ref, set, onValue } = await import(fbBase + "firebase-database.js");
        const app = initializeApp(firebaseConfig);
        db = getDatabase(app);
        gameRef = ref(db, "monopoly_sulaymaniyah_room");
        setFn = set;
        onValue(gameRef, snap => {
            if (vsBot) return;
            const data = snap.val();
            if (data) {
                gameState = data;
                gameState.players.forEach(p => { if (!p.properties) p.properties = new Array(); });
                updateUI();
            } else {
                saveGameState();
            }
        });
    } catch (e) { console.error(e); }
}
connectFirebase();
window.startFromHome = function(mode) {
    document.getElementById("home-screen").style.display = "none";
    document.getElementById("role-selector").style.display = "flex";

    if (mode === "bot") {
        document.getElementById("select-bot").click();
    } else if (mode === "2p") {
        document.getElementById("select-p3").style.display = "none";
        document.getElementById("select-p4").style.display = "none";
        gameState.players[2].active = false;
        gameState.players[3].active = false;
        saveGameState();
    } else if (mode === "4p") {
        document.getElementById("select-p3").style.display = "inline-block";
        document.getElementById("select-p4").style.display = "inline-block";
        gameState.players[2].active = true;
        gameState.players[3].active = true;
        saveGameState();
    }
};
function askToBuyModal(cell) {
    return new Promise(resolve => {
        const modal = document.getElementById("buy-modal");
        document.getElementById("buy-prop-title").innerText = cell.name;
        document.getElementById("buy-prop-color").style.backgroundColor = cell.color !== "transparent" ? cell.color : "#34495e";
        document.getElementById("buy-prop-price-text").innerText = `کڕین: ${cell.price}`;
        document.getElementById("confirm-buy-btn").innerText = `کڕین ${cell.price}`;
        modal.style.display = "flex";

        document.getElementById("confirm-buy-btn").onclick = () => {
            modal.style.display = "none";
            resolve(true);
        };
        document.getElementById("cancel-buy-btn").onclick = () => {
            modal.style.display = "none";
            resolve(false);
        };
    });
}
window.triggerRoll = function() {
    if (!myPlayerId) {
        alert("تکایە سەرەتا هەڵبژێرە یاریزانی ١، ٢، ٣، ٤ یان ڕۆبۆت!");
        return;
    }
    if (gameState.players[gameState.currentPlayerIndex].id !== myPlayerId) return;
    executeTurn(false);
};const slemaniCards = {
    chance: [
        { title: "سەردانی سەهۆڵەکە 🍢", text: "لە سەهۆڵەکە دەعوەتی هاوڕێکانت کرد! ٥٠ دینار بدە.", amount: -50 },
        { title: "گەشتی چاڤی لاند 🎡", text: "بلیتێکی بێبەرامبەرت بردەوە و ١٠٠ دینار خەڵات وەردەگریت!", amount: 100 },
        { title: "کامێرای خێرایی 📸", text: "لە شەقامی سالم خێرا لێخوڕیت! ٧٥ دینار غەرامە بدە.", amount: -75 },
        { title: "قازانجی بازرگانی 💼", text: "پشکەکانت لە بازاڕی سلێمانی قازانجیان کرد! ١٥٠ دینار وەربگرە.", amount: 150 },
        { title: "ڕاستەوخۆ بۆ سەرەتا 🏁", text: "بگەڕێوە بۆ خاڵی دەستپێک و ٢٠٠ دینار وەربگرە!", amount: 200, moveTo: 0 },
        { title: "کێشەی یاسایی 🚓", text: "ڕاستەوخۆ بڕۆ بۆ بەندیخانە!", amount: 0, jail: true }
    ],
    luck: [
        { title: "خەڵاتی بەخت 🍀", text: "بەخت یاوەرت بوو! ١٢٠ دینارت بۆ دەرچوو.", amount: 120 },
        { title: "چاککردنەوەی ئۆتۆمبێل 🔧", text: "ئۆتۆمبێلەکەت تێکچوو، ٦٠ دینار بدە.", amount: -60 },
        { title: "دیاریی نەورۆز 🔥", text: "بە بۆنەی نەورۆزەوە ١٠٠ دینار دیاریت پێدرا!", amount: 100 },
        { title: "باجی شارەوانی 🏛️", text: "٤٠ دینار باجی پاکوخاوێنی بدە.", amount: -40 },
        { title: "میراتی خێزانی 💰", text: "٢٠٠ دینار میراتت بۆ ماوەتەوە!", amount: 200 },
        { title: "خەرجیی نەخۆشخانە 🏥", text: "٨٠ دینار بۆ پشکنینی پزیشکی بدە.", amount: -80 }
    ]
};

function showChanceLuckCard(type, isBot) {
    return new Promise((resolve) => {
        const list = slemaniCards[type];
        const card = list[Math.floor(Math.random() * list.length)];
        const isChance = type === "chance";

        // ١. بەرزکردنەوەی دەستە کارتەکەی سەر تەختەکە
        const deckEl = document.querySelector(isChance ? ".chance-deck" : ".luck-deck");
        if (deckEl) {
            deckEl.style.transform = "rotate(45deg) translateY(-25px) scale(1.25)";
            deckEl.style.boxShadow = "0 20px 35px rgba(0,0,0,0.7)";
            setTimeout(() => {
                deckEl.style.transform = "rotate(45deg)";
                deckEl.style.boxShadow = "";
            }, 900);
        }

        // ٢. دروستکردنی پەنجەرەی کارتەکە لە ناوەڕاست وەک کارتی موڵکەکان
        const overlay = document.createElement("div");
        overlay.style.cssText = "position:fixed; inset:0; background:rgba(0,0,0,0.65); backdrop-filter:blur(5px); display:flex; align-items:center; justify-content:center; z-index:5000; animation: fadeIn 0.25s ease;";
        
        const headerBg = isChance ? "linear-gradient(135deg, #f59e0b, #d97706)" : "linear-gradient(135deg, #0ea5e9, #0369a1)";
        const typeLabel = isChance ? "❓ کارتی هەڵ (چانس)" : "🍀 کارتی بەخت";

        overlay.innerHTML = `
            <div style="background:#fff; width:90%; max-width:340px; border-radius:20px; overflow:hidden; box-shadow:0 25px 60px rgba(0,0,0,0.6); border:3px solid #fff; direction:rtl; text-align:center; transform:scale(1); transition:0.3s;">
                <div style="background:${headerBg}; color:#fff; padding:16px; font-size:18px; font-weight:bold; text-shadow:0 2px 4px rgba(0,0,0,0.3);">
                    ${typeLabel}
                </div>
                <div style="padding:24px 20px; color:#1e293b;">
                    <h3 style="margin:0 0 12px; font-size:19px; color:#0f172a;">${card.title}</h3>
                    <p style="margin:0 0 22px; font-size:15px; line-height:1.6; color:#475569;">${card.text}</p>
                    <button id="accept-card-btn" style="width:100%; padding:12px; border:none; border-radius:12px; background:${headerBg}; color:#fff; font-size:16px; font-weight:bold; cursor:pointer; box-shadow:0 4px 12px rgba(0,0,0,0.2);">
                        باشە / جێبەجێکردن ✓
                    </button>
                </div>
            </div>
        `;
        document.body.appendChild(overlay);

        const closeAndApply = () => {
            overlay.remove();
            resolve(card);
        };

        document.getElementById("accept-card-btn").onclick = closeAndApply;
        if (isBot) setTimeout(closeAndApply, 1800);
    });
}


