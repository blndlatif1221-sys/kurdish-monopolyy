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

const playlist = [
    { file: "song1.mp3", title: "حەسەن زیرەک - ئەی بولبولم" },
    { file: "song2.mp3", title: "حەسەن زیرەک - ئای وای مەلەنگەر" },
    { file: "song3.mp3", title: "حەسەن زیرەک - چارۆکە سوور تۆبە بێ" },
    { file: "song4.mp3", title: "حەسەن زیرەک - کەتانە" },
    { file: "song5.mp3", title: "حەسەن زیرەک - ئەی مریەمە" },
    { file: "song6.mp3", title: "حەسەن زیرەک - نەورۆز" },
    { file: "song7.mp3", title: "حەسەن زیرەک - دیسان شەو هات" },
    { file: "song8.mp3", title: "مەزهەری خالقی - پەپوولەی ئازادی" },
    { file: "song9.mp3", title: "حەسەن زیرەک - هەناسەم گەرم و کۆنەیی بوو" },
    { file: "song10.mp3", title: "مەزهەری خالقی - ئەی تەمەنی پڕ ئەسرینم" },
    { file: "song11.mp3", title: "کەریم کابان - یاران وەسیەتم" },
    { file: "song12.mp3", title: "حەسەن زیرەک - ئەی وەتەن" }
];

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
    { id: 1, name: "یاریزانی ١", pos: 0, money: 1500, color: "#ff7675", class: "p1-token", properties: new Array(), inJail: false, jailTurns: 0, doublesCount: 0 },
    { id: 2, name: "یاریزانی ٢", pos: 0, money: 1500, color: "#74b9ff", class: "p2-token", properties: new Array(), inJail: false, jailTurns: 0, doublesCount: 0 }
];

let gameState = {
    board: JSON.parse(JSON.stringify(initialBoard)),
    players: JSON.parse(JSON.stringify(initialPlayers)),
    currentPlayerIndex: 0,
    die1: 1,
    die2: 1,
    message: "بەخێربێن! یاریزانی خۆت هەڵبژێرە یان لەگەڵ ڕۆبۆت یاری بکە."
};

let myPlayerId = null;
let vsBot = false;
let isAnimating = false;
let db = null;
let gameRef = null;
let setFn = null;

// دروستکردنی دەنگی زار، بازدان و کڕین بە Web Audio API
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

// کۆنترۆڵی ڕادیۆی سلێمانی (١٢ گۆرانییەکەت)
let songIdx = 0;
let isPlaying = false;
const bgMusic = document.getElementById("bg-music");
const radioModal = document.getElementById("radio-modal");
const songTitleEl = document.getElementById("current-song-name");
const playPauseBtn = document.getElementById("play-pause-btn");

function loadSong(idx) {
    songIdx = (idx + playlist.length) % playlist.length;
    if (bgMusic) bgMusic.src = playlist[songIdx].file;
    if (songTitleEl) songTitleEl.innerText = playlist[songIdx].title;
}
loadSong(0);

const openRadioBtn = document.getElementById("open-radio-btn");
if (openRadioBtn) openRadioBtn.onclick = () => { radioModal.style.display = "block"; };

const closeRadioBtn = document.getElementById("close-radio-btn");
if (closeRadioBtn) closeRadioBtn.onclick = () => { radioModal.style.display = "none"; };

if (playPauseBtn) {
    playPauseBtn.onclick = () => {
        if (!bgMusic) return;
        if (isPlaying) {
            bgMusic.pause();
            isPlaying = false;
            playPauseBtn.innerText = "▶️ لێدان";
        } else {
            bgMusic.play().then(() => {
                isPlaying = true;
                playPauseBtn.innerText = "⏸️ وەستان";
            }).catch(() => alert("دڵنیابە فایلە MP3ـیەکان لە ناو فۆڵدەرەکەدان!"));
        }
    };
}

const nextSongBtn = document.getElementById("next-song-btn");
if (nextSongBtn) {
    nextSongBtn.onclick = () => {
        loadSong(songIdx + 1);
        if (isPlaying && bgMusic) bgMusic.play();
    };
}

const prevSongBtn = document.getElementById("prev-song-btn");
if (prevSongBtn) {
    prevSongBtn.onclick = () => {
        loadSong(songIdx - 1);
        if (isPlaying && bgMusic) bgMusic.play();
    };
}

if (bgMusic) {
    bgMusic.onended = () => {
        loadSong(songIdx + 1);
        bgMusic.play();
    };
}

// دروستکردنی ٤٠ خانەکە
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

document.getElementById("select-p1").onclick = () => { myPlayerId = 1; vsBot = false; document.getElementById("role-selector").style.display = "none"; document.getElementById("my-role-text").innerText = "تۆ: 🔴 یاریزانی ١"; updateUI(); };
document.getElementById("select-p2").onclick = () => { myPlayerId = 2; vsBot = false; document.getElementById("role-selector").style.display = "none"; document.getElementById("my-role-text").innerText = "تۆ: 🔵 یاریزانی ٢"; updateUI(); };
const botSelectBtn = document.getElementById("select-bot");
if (botSelectBtn) {
    botSelectBtn.onclick = () => {
        myPlayerId = 1;
        vsBot = true;
        gameState.players[1].name = "🤖 ڕۆبۆت";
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

function updateUI() {
    gameState.players.forEach(p => {
        document.getElementById(`p${p.id}-money`).innerText = p.money;
        const list = p.properties || new Array();
        document.getElementById(`p${p.id}-props`).innerText = (list.length > 0 ? list.join("، ") : "هیچ") + (p.inJail ? " ⛓️(لە زیندان)" : "");
    });

    gameState.board.forEach((cell, idx) => {
        document.getElementById(`owner-${idx}`).innerText = cell.owner === 1 ? "🔴" : (cell.owner === 2 ? "🔵" : "");
        const hEl = document.getElementById(`houses-${idx}`);
        if (hEl) hEl.innerText = cell.houses === 5 ? "🏨" : (cell.houses > 0 ? "🏠".repeat(cell.houses) : "");
    });

    document.querySelectorAll(".tokens").forEach(el => el.innerHTML = "");
    gameState.players.forEach(p => {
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

    document.getElementById("p1-card").classList.toggle("active-turn", gameState.currentPlayerIndex === 0);
    document.getElementById("p2-card").classList.toggle("active-turn", gameState.currentPlayerIndex === 1);

    const isMyTurn = myPlayerId && cur.id === myPlayerId && !isAnimating;
    const rollBtn = document.getElementById("roll-btn");
    rollBtn.disabled = !isMyTurn;
    rollBtn.style.opacity = isMyTurn ? "1" : "0.5";
    rollBtn.innerText = isAnimating ? "دەجووڵێت..." : (isMyTurn ? "🎲 زار هەڵبدە" : (vsBot && cur.id === 2 ? "🤖 نۆرەی ڕۆبۆتە..." : "چاوەڕێی یاریزانەکەی تر بە..."));

    const bailBtn = document.getElementById("bail-btn");
    if (bailBtn) bailBtn.style.display = (isMyTurn && cur.inJail && cur.money >= 50) ? "inline-block" : "none";

    const buildBtn = document.getElementById("build-btn");
    if (buildBtn) buildBtn.style.display = (isMyTurn && getPlayerMonopolies(cur.id).length > 0) ? "inline-block" : "none";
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
        const monos = getPlayerMonopolies(cur.id);
        const list = gameState.board.filter(c => monos.includes(c.group) && c.houses < 5);
        if (list.length === 0) return alert("هەموو گەڕەکەکانت بوونەتە هۆتێل 🏨!");
        const txt = list.map((c, i) => `${i + 1}. ${c.name} (${c.houseCost} دینار)`).join("\n");
        const idx = parseInt(prompt(`ژمارەی گەڕەک بنووسە:\n${txt}`)) - 1;
        if (!isNaN(idx) && list[idx] && cur.money >= list[idx].houseCost) {
            cur.money -= list[idx].houseCost;
            list[idx].houses += 1;
            playSFX("coin");
            gameState.message = `${cur.name} خانووی لە ${list[idx].name} دروست کرد!`;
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
                gameState.currentPlayerIndex = (gameState.currentPlayerIndex + 1) % 2;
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
            gameState.currentPlayerIndex = (gameState.currentPlayerIndex + 1) % 2;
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

    let msg = `${cur.name} (${d1}+${d2}=${steps}) چووە سەر ${gameState.board[cur.pos].name}. `;
    if (passedGo) { cur.money += 200; playSFX("coin"); msg += "+200 دیناری (بڕۆ) وەرگرت! "; }

    const cell = gameState.board[cur.pos];
    if (["prop", "bus", "util"].includes(cell.type)) {
        if (cell.owner === 0 && cur.money >= cell.price) {
            const shouldBuy = isBotTurn ? (cur.money - cell.price >= 120) : confirm(`${cur.name}، دەتەوێت (${cell.name}) بکڕیت بە ${cell.price} دینار؟`);
            if (shouldBuy) {
                cur.money -= cell.price;
                cell.owner = cur.id;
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
        }
    } else if (cell.type === "tax") {
        cur.money -= cell.price;
        msg += `${cell.price} دینار باجی دا! `;
    } else if (cell.type === "chance" || cell.type === "luck") {
        const luck = Math.random() > 0.5 ? 100 : -50;
        cur.money += luck;
        if (luck > 0) playSFX("coin");
        msg += luck > 0 ? "بەختت هەبوو! +100 دینار 🎉 " : "غەرامە کرای! -50 دینار 💸 ";
    } else if (cell.name.includes("بڕۆ بۆ بەندیخانە")) {
        cur.pos = 10; cur.inJail = true;
        msg += "نێردرایت بۆ بەندیخانە! ⛓️ ";
    }

    // ڕۆبۆت ئەگەر مۆنۆپۆلی هەبێت خانوو دروست دەکات
    if (isBotTurn && cur.money > 300) {
        const monos = getPlayerMonopolies(cur.id);
        const target = gameState.board.find(c => monos.includes(c.group) && c.houses < 5 && cur.money - c.houseCost >= 200);
        if (target) {
            cur.money -= target.houseCost;
            target.houses += 1;
            msg += `و خانووی لە ${target.name} دروست کرد! 🏠 `;
        }
    }

    if (cur.money <= 0) msg = `یاری کۆتایی هات! ${cur.name} مایەپووچ بوو!`;
    if (isDouble && !cur.inJail && cur.money > 0) msg += "(جووتە زار! نۆرەیەکی ترت هەیە 🎲)";
    else gameState.currentPlayerIndex = (gameState.currentPlayerIndex + 1) % 2;
    gameState.message = msg;
    isAnimating = false;
    saveGameState();
    checkBotTurn();
}

function checkBotTurn() {
    if (vsBot && gameState.currentPlayerIndex === 1 && gameState.players[0].money > 0 && gameState.players[1].money > 0) {
        setTimeout(() => executeTurn(true), 1200);
    }
}

document.getElementById("roll-btn").onclick = () => {
    if (!myPlayerId) return alert("تکایە سەرەتا هەڵبژێرە یاریزانی ١، ٢ یان ڕۆبۆت!");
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
        if (vsBot) gameState.players[1].name = "🤖 ڕۆبۆت";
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
// چالاککردنی پەنجەرەی ڕادیۆی سلێمانی
const radioSongs = [
    { file: "song1.mp3", title: "حەسەن زیرەک - ئەی بولبولم" },
    { file: "song2.mp3", title: "حەسەن زیرەک - ئای وای مەلەنگەر" },
    { file: "song3.mp3", title: "حەسەن زیرەک - چارۆکە سوور تۆبە بێ" },
    { file: "song4.mp3", title: "حەسەن زیرەک - کەتانە" },
    { file: "song5.mp3", title: "حەسەن زیرەک - ئەی مریەمە" },
    { file: "song6.mp3", title: "حەسەن زیرەک - نەورۆز" },
    { file: "song7.mp3", title: "حەسەن زیرەک - دیسان شەو هات" },
    { file: "song8.mp3", title: "مەزهەری خالقی - پەپوولەی ئازادی" },
    { file: "song9.mp3", title: "حەسەن زیرەک - هەناسەم گەرم و کۆنەیی بوو" },
    { file: "song10.mp3", title: "مەزهەری خالقی - ئەی تەمەنی پڕ ئەسرینم" },
    { file: "song11.mp3", title: "کەریم کابان - یاران وەسیەتم" },
    { file: "song12.mp3", title: "حەسەن زیرەک - ئەی وەتەن" }
];

let rIdx = 0;
let rPlaying = false;
const rAudio = document.getElementById("bg-music");
const rModal = document.getElementById("radio-modal");
const rTitle = document.getElementById("current-song-name");
const rPlayBtn = document.getElementById("play-pause-btn");

function setRadioSong(i) {
    rIdx = (i + radioSongs.length) % radioSongs.length;
    if (rAudio) rAudio.src = radioSongs[rIdx].file;
    if (rTitle) rTitle.innerText = radioSongs[rIdx].title;
}
setRadioSong(0);

document.getElementById("open-radio-btn").onclick = () => {
    rModal.style.display = rModal.style.display === "none" ? "block" : "none";
};

document.getElementById("close-radio-btn").onclick = () => {
    rModal.style.display = "none";
};

rPlayBtn.onclick = () => {
    if (rPlaying) {
        rAudio.pause();
        rPlaying = false;
        rPlayBtn.innerText = "▶️ لێدان";
    } else {
        rAudio.play().then(() => {
            rPlaying = true;
            rPlayBtn.innerText = "⏸️ وەستان";
        }).catch(err => alert("کێشەیەک لە لێدانی گۆرانی هەیە: " + err));
    }
};

document.getElementById("next-song-btn").onclick = () => {
    setRadioSong(rIdx + 1);
    if (rPlaying) rAudio.play();
};

document.getElementById("prev-song-btn").onclick = () => {
    setRadioSong(rIdx - 1);
    if (rPlaying) rAudio.play();
};

if (rAudio) {
    rAudio.onended = () => {
        setRadioSong(rIdx + 1);
        rAudio.play();
    };
}
