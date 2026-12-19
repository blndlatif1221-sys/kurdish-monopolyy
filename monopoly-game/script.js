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
    // ڕیزی چەپ (لە خوارەوە بۆ سەرەوە)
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

    // ڕیزی سەرەوە (لە چەپەوە بۆ ڕاست)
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

    // ڕیزی ڕاست (لە سەرەوە بۆ خوارەوە)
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

    // ڕیزی خوارەوە (لە ڕاستەوە بۆ چەپ)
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
    { id: 1, name: "یاریزانی ١", pos: 0, money: 1500, color: "#ff7675", class: "p1-token", properties: [], inJail: false, jailTurns: 0, doublesCount: 0, getOutOfJailCards: 0 },
    { id: 2, name: "یاریزانی ٢", pos: 0, money: 1500, color: "#74b9ff", class: "p2-token", properties: [], inJail: false, jailTurns: 0, doublesCount: 0, getOutOfJailCards: 0 }
];

const chanceCards = [
    { text: "پێشبڕکێی جوانترین باخچەت بردەوە! 100 دینار وەربگرە.", action: (p) => { p.money += 100; } },
    { text: "بڕۆ بۆ سەرچنار! ئەگەر بەسەر (بڕۆ)دا تێپەڕیت 200 دینار وەردەگریت.", action: (p, state) => { moveDirect(p, 24, true, state); } },
    { text: "غەرامەی خێرایی لێخوڕین! 50 دینار بدە.", action: (p) => { p.money -= 50; } },
    { text: "کارتی دەرچوون لە بەندیخانە بەخۆڕایی! هەڵیبگرە بۆ کاتی پێویست.", action: (p) => { p.getOutOfJailCards = (p.getOutOfJailCards || 0) + 1; } },
    { text: "سەردانی عەقاری بکە! ڕاستەوخۆ بچۆ سەر عەقاری.", action: (p, state) => { moveDirect(p, 39, true, state); } },
    { text: "بگەڕێرەوە ٣ هەنگاو بۆ دواوە!", action: (p) => { p.pos = (p.pos - 3 + 40) % 40; } },
    { text: "چاککردنەوەی گشتی: بۆ هەر خانوویەک 25 دینار و بۆ هەر هۆتێلێک 100 دینار بدە.", action: (p, state) => { payRepairs(p, state, 25, 100); } }
];

const luckCards = [
    { text: "هەڵەی بانک لە بەرژەوەندی تۆ! 200 دینار وەربگرە.", action: (p) => { p.money += 200; } },
    { text: "ڕاستەوخۆ بڕۆ بۆ بەندیخانە! بەسەر (بڕۆ)دا تێناپەڕیت.", action: (p) => { sendToJail(p); } },
    { text: "کرێی نەخۆشخانە! 100 دینار بدە.", action: (p) => { p.money -= 100; } },
    { text: "ڕۆژی لەدایکبوونتە! 50 دینار لە یاریزانەکەی تر وەربگرە.", action: (p, state) => {
        const other = state.players.find(pl => pl.id !== p.id);
        if (other) { other.money -= 50; p.money += 50; }
    }},
    { text: "بڕۆ سەر خانەی (بڕۆ) و 200 دینار وەربگرە!", action: (p) => { p.pos = 0; p.money += 200; } },
    { text: "قازانجی پشکەکانت هاتەوە! 75 دینار وەربگرە.", action: (p) => { p.money += 75; } }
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

    const colorBarHTML = cell.color !== "transparent" 
        ? `<div class="color-bar" style="background-color: ${cell.color}"><div class="houses-row" id="houses-${index}"></div></div>` 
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

function getPlayerMonopolies(playerId) {
    const groups = {};
    gameState.board.forEach((cell, idx) => {
        if (cell.type === "prop" && cell.group) {
            if (!groups[cell.group]) groups[cell.group] = [];
            groups[cell.group].push(Object.assign({}, cell, { index: idx }));
        }
    });
    const ownedGroups = [];
    for (const grp in groups) {
        if (groups[grp].every(c => c.owner === playerId)) {
            ownedGroups.push(grp);
        }
    }
    return ownedGroups;
}

function calculateRent(cell, diceSum) {
    if (cell.type === "prop") {
        const monopolies = getPlayerMonopolies(cell.owner);
        const hasMonopoly = monopolies.includes(cell.group);
        if (cell.houses === 0) {
            return hasMonopoly ? cell.rent * 2 : cell.rent;
        }
        const multipliers = [1, 5, 15, 45, 80, 125];
        return cell.rent * (multipliers[cell.houses] || 1);
    }
    if (cell.type === "bus") {
        const busCount = gameState.board.filter(c => c.type === "bus" && c.owner === cell.owner).length;
        return 25 * Math.pow(2, busCount - 1);
    }
    if (cell.type === "util") {
        const utilCount = gameState.board.filter(c => c.type === "util" && c.owner === cell.owner).length;
        return utilCount === 2 ? diceSum * 10 : diceSum * 4;
    }
    return 0;
}

function sendToJail(player) {
    player.pos = 10;
    player.inJail = true;
    player.jailTurns = 0;
    player.doublesCount = 0;
}

function moveDirect(player, targetIndex, collectGo) {
    if (collectGo && targetIndex < player.pos) {
        player.money += 200;
    }
    player.pos = targetIndex;
}

function payRepairs(player, state, houseFee, hotelFee) {
    let total = 0;
    state.board.forEach(c => {
        if (c.owner === player.id && c.houses > 0) {
            if (c.houses === 5) total += hotelFee;
            else total += c.houses * houseFee;
        }
    });
    player.money -= total;
}

function updateUI() {
    gameState.players.forEach(p => {
        document.getElementById(`p${p.id}-money`).innerText = p.money;
        const propsList = p.properties || [];
        const jailBadge = p.inJail ? " ⛓️(لە زیندان)" : "";
        document.getElementById(`p${p.id}-props`).innerText = (propsList.length > 0 ? propsList.join("، ") : "هیچ") + jailBadge;
    });

    gameState.board.forEach((cell, index) => {
        const ownerEl = document.getElementById(`owner-${index}`);
        if (cell.owner === 1) ownerEl.innerText = "🔴";
        else if (cell.owner === 2) ownerEl.innerText = "🔵";
        else ownerEl.innerText = "";

        const housesEl = document.getElementById(`houses-${index}`);
        if (housesEl) {
            if (cell.houses === 5) housesEl.innerText = "🏨";
            else if (cell.houses > 0) housesEl.innerText = "🏠".repeat(cell.houses);
            else housesEl.innerText = "";
        }
    });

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

    const isMyTurn = myPlayerId && currentPlayer.id === myPlayerId && !isAnimating;
    const rollBtn = document.getElementById("roll-btn");
    if (!isMyTurn) {
        rollBtn.disabled = true;
        rollBtn.style.opacity = "0.5";
        rollBtn.innerText = isAnimating ? "دەجووڵێت..." : "چاوەڕێی یاریزانەکەی تر بە...";
    } else {
        rollBtn.disabled = false;
        rollBtn.style.opacity = "1";
        rollBtn.innerText = currentPlayer.inJail ? "🎲 زار هەڵبدە (بۆ دەرچوون)" : "🎲 زار هەڵبدە";
    }

    const bailBtn = document.getElementById("bail-btn");
    if (bailBtn) {
        if (isMyTurn && currentPlayer.inJail && (currentPlayer.money >= 50 || currentPlayer.getOutOfJailCards > 0)) {
            bailBtn.style.display = "inline-block";
            bailBtn.innerText = currentPlayer.getOutOfJailCards > 0 ? "🎟️ بەکارهێنانی کارتی زیندان" : "🔓 دەرچوون لە زیندان (50)";
        } else {
            bailBtn.style.display = "none";
        }
    }
        const buildBtn = document.getElementById("build-btn");
    if (buildBtn) {
        const monopolies = getPlayerMonopolies(currentPlayer.id);
        buildBtn.style.display = (isMyTurn && monopolies.length > 0) ? "inline-block" : "none";
    }
}


    const buildBtn = document.getElementById("build-btn");
    if (buildBtn) {
        const monopolies = getPlayerMonopolies(currentPlayer.id);
        buildBtn.style.display = (isMyTurn && monopolies.length > 0) ? "inline-block" : "none";
    }

const bailBtnEl = document.getElementById("bail-btn");
if (bailBtnEl) {
    bailBtnEl.addEventListener("click", () => {
        const currentPlayer = gameState.players[gameState.currentPlayerIndex];
        if (!currentPlayer.inJail) return;

        if (currentPlayer.getOutOfJailCards > 0) {
            currentPlayer.getOutOfJailCards -= 1;
            currentPlayer.inJail = false;
            currentPlayer.jailTurns = 0;
            gameState.message = `${currentPlayer.name} کارتی دەرچوون لە زیندانی بەکارهێنا و ئازاد بوو!`;
        } else if (currentPlayer.money >= 50) {
            currentPlayer.money -= 50;
            currentPlayer.inJail = false;
            currentPlayer.jailTurns = 0;
            gameState.message = `${currentPlayer.name} 50 دیناری دا و لە بەندیخانە دەرچوو!`;
        }
        saveGameState();
    });
}
const buildBtnEl = document.getElementById("build-btn");
if (buildBtnEl) {
    buildBtnEl.addEventListener("click", () => {
        const currentPlayer = gameState.players[gameState.currentPlayerIndex];
        const monopolies = getPlayerMonopolies(currentPlayer.id);
        const buildable = gameState.board.filter(c => monopolies.includes(c.group) && c.houses < 5);

        if (buildable.length === 0) {
            alert("هەموو گەڕەکەکانت گەیشتوونەتە ئاستی هۆتێل 🏨!");
            return;
        }

        const listText = buildable.map((c, i) => `${i + 1}. ${c.name} (تێچوو: ${c.houseCost} دینار)`).join("\n");
        const choice = prompt(`ژمارەی گەڕەکەکە بنووسە بۆ دروستکردنی خانوو:\n${listText}`);
        const idx = parseInt(choice) - 1;

        if (!isNaN(idx) && buildable[idx]) {
            const target = buildable[idx];
            if (currentPlayer.money >= target.houseCost) {
                currentPlayer.money -= target.houseCost;
                target.houses += 1;
                const builtType = target.houses === 5 ? "هۆتێلێک 🏨" : "خانوویەک 🏠";
                gameState.message = `${currentPlayer.name} ${builtType}ـی لە ${target.name} دروست کرد!`;
                saveGameState();
            } else {
                alert("پارەی پێویستت نییە!");
            }
        }
    });
}

const sleep = (ms) => new Promise(resolve => setTimeout(resolve, ms));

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

    const die1El = document.getElementById("die1");
    const die2El = document.getElementById("die2");
    die1El.classList.add("rolling-dice");
    die2El.classList.add("rolling-dice");

    const d1 = Math.floor(Math.random() * 6) + 1;
    const d2 = Math.floor(Math.random() * 6) + 1;
    const isDouble = (d1 === d2);
    const totalSteps = d1 + d2;

    await sleep(600);
    die1El.classList.remove("rolling-dice");
    die2El.classList.remove("rolling-dice");
    gameState.die1 = d1;
    gameState.die2 = d2;
    die1El.innerText = d1;
    die2El.innerText = d2;

    if (currentPlayer.inJail) {
        if (isDouble) {
            currentPlayer.inJail = false;
            currentPlayer.jailTurns = 0;
            gameState.message = `جووتە زار (${d1} و ${d2})! ${currentPlayer.name} لە بەندیخانە دەرچوو! `;
        } else {
            currentPlayer.jailTurns = (currentPlayer.jailTurns || 0) + 1;
            if (currentPlayer.jailTurns >= 3) {
                currentPlayer.money -= 50;
                currentPlayer.inJail = false;
                currentPlayer.jailTurns = 0;
                gameState.message = `${currentPlayer.name} دوای ٣ نۆرە 50 دیناری دا و دەرچوو! `;
            } else {
                gameState.message = `${currentPlayer.name} لە بەندیخانە مایەوە (نۆرەی ${currentPlayer.jailTurns} لە 3).`;
                gameState.currentPlayerIndex = (gameState.currentPlayerIndex + 1) % gameState.players.length;
                isAnimating = false;
                saveGameState();
                return;
            }
        }
    } else {
        if (isDouble) {
            currentPlayer.doublesCount = (currentPlayer.doublesCount || 0) + 1;
            if (currentPlayer.doublesCount >= 3) {
                sendToJail(currentPlayer);
                gameState.message = `${currentPlayer.name} ٣ جار لەسەریەک جووتی هێنا و نێردرا بۆ بەندیخانە! ⛓️`;
                gameState.currentPlayerIndex = (gameState.currentPlayerIndex + 1) % gameState.players.length;
                isAnimating = false;
                saveGameState();
                return;
            }
        } else {
            currentPlayer.doublesCount = 0;
        }
    }

    let passedGo = false;
    for (let step = 0; step < totalSteps; step++) {
        let nextPos = (currentPlayer.pos + 1) % gameState.board.length;
        if (nextPos === 0) passedGo = true;
        currentPlayer.pos = nextPos;
        updateUI();

        const tokenEl = document.getElementById(`token-p${currentPlayer.id}`);
        if (tokenEl) tokenEl.classList.add("hopping");
        await sleep(200);
    }

    let statusMsg = `${currentPlayer.name} (${d1}+${d2}=${totalSteps}) چووە سەر ${gameState.board[currentPlayer.pos].name}. `;

    if (passedGo) {
        currentPlayer.money += 200;
        statusMsg += "تێپەڕی بەسەر (بڕۆ) و 200 دیناری وەرگرت! ";
    }

    const landedCell = gameState.board[currentPlayer.pos];

    if (["prop", "bus", "util"].includes(landedCell.type)) {
        if (landedCell.owner === 0) {
            if (currentPlayer.money >= landedCell.price) {
                const wantToBuy = confirm(`${currentPlayer.name}، دەتەوێت (${landedCell.name}) بکڕیت بە ${landedCell.price} دینار؟`);
                if (wantToBuy) {
                    currentPlayer.money -= landedCell.price;
                    landedCell.owner = currentPlayer.id;
                    if (!currentPlayer.properties) currentPlayer.properties = new Array();
                    currentPlayer.properties.push(landedCell.name);
                    statusMsg += `${landedCell.name}ـی کڕی! `;
                }
            } else {
                statusMsg += "پارەی پێویستت نییە بۆ کڕین. ";
            }
        } else if (landedCell.owner !== currentPlayer.id) {
            const ownerPlayer = gameState.players.find(p => p.id === landedCell.owner);
            const dueRent = calculateRent(landedCell, totalSteps);
            currentPlayer.money -= dueRent;
            ownerPlayer.money += dueRent;
            statusMsg += `کرێی ${dueRent} دیناری دا بە ${ownerPlayer.name}! `;
        }
    } else if (landedCell.type === "tax") {
        currentPlayer.money -= landedCell.price;
        statusMsg += `${landedCell.price} دینار باجی دا! `;
    } else if (landedCell.type === "chance") {
        const card = chanceCards[Math.floor(Math.random() * chanceCards.length)];
        card.action(currentPlayer, gameState);
        statusMsg += `کارتی هەل: ${card.text} `;
    } else if (landedCell.type === "luck") {
        const card = luckCards[Math.floor(Math.random() * luckCards.length)];
        card.action(currentPlayer, gameState);
        statusMsg += `کارتی بەخت: ${card.text} `;
    } else if (landedCell.name.includes("بڕۆ بۆ بەندیخانە")) {
        sendToJail(currentPlayer);
        statusMsg += "نێردرایت بۆ بەندیخانە! ⛓️ ";
    }

    if (currentPlayer.money <= 0) {
        statusMsg = `یارییەکە کۆتایی هات! ${currentPlayer.name} مایەپووچ بوو!`;
    }

    if (isDouble && !currentPlayer.inJail && currentPlayer.money > 0) {
        statusMsg += " (جووتە زار! نۆرەیەکی ترت هەیە 🎲)";
    } else {
        gameState.currentPlayerIndex = (gameState.currentPlayerIndex + 1) % gameState.players.length;
    }

    gameState.message = statusMsg;
    isAnimating = false;
    saveGameState();
});

document.getElementById("reset-btn").addEventListener("click", () => {
    if (confirm("دڵنیایت دەتەوێت یارییەکە لە سەرەتاوە دەست پێبکەیتەوە؟")) {
        gameState = {
            board: JSON.parse(JSON.stringify(initialBoard)),
            players: JSON.parse(JSON.stringify(initialPlayers)),
            currentPlayerIndex: 0,
            die1: 1,
            die2: 1,
            message: "یارییەکی نوێ دەستی پێکرد!"
        };
        saveGameState();
    }
});

updateUI();

async function connectFirebase() {
    try {
        const { initializeApp } = await import(fbBase + "firebase-app.js");
        const { getDatabase, ref, set, onValue } = await import(fbBase + "firebase-database.js");
        const app = initializeApp(firebaseConfig);
        db = getDatabase(app);
        gameRef = ref(db, "monopoly_sulaymaniyah_room");
        setFn = set;

        onValue(gameRef, (snapshot) => {
            const data = snapshot.val();
            if (data) {
                gameState = data;
                gameState.players.forEach(p => {
                    if (!p.properties) p.properties = new Array();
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

