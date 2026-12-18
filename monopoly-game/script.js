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

const initialBoard = [
    { name: "دەستپێک 🏁", price: 0, rent: 0, owner: 0, houses: 0, color: "#10b981", row: 1, col: 1 },
    { name: "سلێمانی", price: 100, rent: 35, owner: 0, houses: 0, color: "#ef4444", row: 1, col: 2 },
    { name: "هەولێر", price: 120, rent: 40, owner: 0, houses: 0, color: "#ef4444", row: 1, col: 3 },
    { name: "کۆیە", price: 130, rent: 45, owner: 0, houses: 0, color: "#ef4444", row: 1, col: 4 },
    { name: "بەخت 🎲", price: 0, rent: 0, owner: 0, houses: 0, color: "#a855f7", row: 1, col: 5 },
    { name: "دهۆک", price: 150, rent: 50, owner: 0, houses: 0, color: "#3b82f6", row: 2, col: 5 },
    { name: "زاخۆ", price: 160, rent: 55, owner: 0, houses: 0, color: "#3b82f6", row: 3, col: 5 },
    { name: "ئاکرێ", price: 170, rent: 60, owner: 0, houses: 0, color: "#3b82f6", row: 4, col: 5 },
    { name: "زیندان ⛓️", price: 0, rent: 0, owner: 0, houses: 0, color: "#64748b", row: 5, col: 5 },
    { name: "کەرکوک", price: 190, rent: 65, owner: 0, houses: 0, color: "#eab308", row: 5, col: 4 },
    { name: "هەڵەبجە", price: 200, rent: 70, owner: 0, houses: 0, color: "#eab308", row: 5, col: 3 },
    { name: "چەمچەماڵ", price: 210, rent: 75, owner: 0, houses: 0, color: "#eab308", row: 5, col: 2 },
    { name: "پشوودان ☕", price: 0, rent: 0, owner: 0, houses: 0, color: "#14b8a6", row: 5, col: 1 },
    { name: "سۆران", price: 230, rent: 80, owner: 0, houses: 0, color: "#f97316", row: 4, col: 1 },
    { name: "ڕانیە", price: 250, rent: 90, owner: 0, houses: 0, color: "#f97316", row: 3, col: 1 },
    { name: "قەڵادزێ", price: 270, rent: 100, owner: 0, houses: 0, color: "#f97316", row: 2, col: 1 }
];

const initialPlayers = [
    { id: 1, name: "یاریزانی ١", pos: 0, money: 1500, color: "#ff6b6b", class: "p1-token", props: "" },
    { id: 2, name: "یاریزانی ٢", pos: 0, money: 1500, color: "#60a5fa", class: "p2-token", props: "" }
];

let gameState = {
    board: JSON.parse(JSON.stringify(initialBoard)),
    players: JSON.parse(JSON.stringify(initialPlayers)),
    turn: 0, dice: "🎲", msg: "بەخێربێن! یاریزانی خۆت هەڵبژێرە.", chat: ""
};

let myId = null, modalAction = null, targetIdx = null, soundOn = true, gameRef = null;

function playTone(f, d) {
    if (!soundOn) return;
    try {
        const c = new (window.AudioContext || window.webkitAudioContext)();
        const o = c.createOscillator(), g = c.createGain();
        o.frequency.value = f; g.gain.setValueAtTime(0.1, c.currentTime);
        g.gain.exponentialRampToValueAtTime(0.001, c.currentTime + d);
        o.connect(g); g.connect(c.destination); o.start(); o.stop(c.currentTime + d);
    } catch (e) {}
}

document.getElementById("sound-btn").onclick = function() {
    soundOn = !soundOn;
    this.innerText = soundOn ? "🔊 دەنگ" : "🔇 بێدەنگ";
};

const boardEl = document.getElementById("board");
initialBoard.forEach(function(c, i) {
    const d = document.createElement("div");
    d.className = "cell"; d.style.gridRow = c.row; d.style.gridColumn = c.col;
    d.innerHTML = `<div class="color-bar" id="houses-${i}" style="background:${c.color}"></div><div id="owner-${i}" class="owner-flag"></div><div class="cell-name">${c.name}</div>${c.price > 0 ? `<div class="cell-price" id="price-${i}">${c.price}$</div>` : `<div></div>`}<div class="tokens" id="tokens-${i}"></div>`;
    boardEl.appendChild(d);
});
try {
    if (typeof firebase !== "undefined") {
        firebase.initializeApp(firebaseConfig);
        gameRef = firebase.database().ref("monopoly_pro_v7");
        gameRef.on("value", function(s) {
            if (s.val()) { gameState = s.val(); updateUI(); } else { save(); }
        });
    }
} catch (e) {}

document.getElementById("select-p1").onclick = function() { pickRole(1); };
document.getElementById("select-p2").onclick = function() { pickRole(2); };

function pickRole(id) {
    myId = id; playTone(520, 0.15);
    document.getElementById("role-selector").classList.add("hidden");
    const b = document.getElementById("my-role-badge");
    b.classList.remove("hidden");
    b.innerText = id === 1 ? "تۆ: 🔴 یاریزانی ١" : "تۆ: 🔵 یاریزانی ٢";
    updateUI();
}

function save() { if (gameRef) gameRef.set(gameState); updateUI(); }

function updateUI() {
    gameState.players.forEach(function(p) {
        document.getElementById(`p${p.id}-money`).innerText = p.money;
        document.getElementById(`p${p.id}-props`).innerText = p.props || "هیچ موڵکێکی نییە";
    });
    gameState.board.forEach(function(c, i) {
        const el = document.getElementById(`owner-${i}`);
        el.innerText = c.owner === 1 ? "🔴 موڵکی ١" : c.owner === 2 ? "🔵 موڵکی ٢" : "";
        el.style.background = c.owner === 1 ? "#fee2e2" : c.owner === 2 ? "#dbeafe" : "transparent";
        el.style.color = c.owner === 1 ? "#b91c1c" : c.owner === 2 ? "#1d4ed8" : "";
        document.getElementById(`houses-${i}`).innerText = c.houses === 1 ? "🏠" : c.houses === 2 ? "🏠🏠" : c.houses >= 3 ? "🏨" : "";
        if (c.price > 0) {
            document.getElementById(`price-${i}`).innerText = c.owner === 0 ? `${c.price}$` : `کرێ: ${c.rent * (c.houses + 1)}$`;
        }
    });
    document.querySelectorAll(".tokens").forEach(function(el) { el.innerHTML = ""; });
    gameState.players.forEach(function(p) {
        const t = document.createElement("div"); t.className = `token ${p.class}`;
        document.getElementById(`tokens-${p.pos}`).appendChild(t);
    });
    const cur = gameState.players[gameState.turn];
    const ts = document.getElementById("current-player");
    ts.innerText = cur.name; ts.style.color = cur.color;
    document.getElementById("dice-result").innerText = gameState.dice;
    document.getElementById("message").innerText = gameState.msg;
    document.getElementById("p1-card").classList.toggle("active-turn", gameState.turn === 0);
    document.getElementById("p2-card").classList.toggle("active-turn", gameState.turn === 1);
    const btn = document.getElementById("roll-btn");
    btn.disabled = (myId && cur.id !== myId);
    btn.style.opacity = btn.disabled ? "0.5" : "1";
    btn.innerText = btn.disabled ? "⏳ چاوەڕێی بەرامبەر بە..." : "🎲 زار هەڵبدە";
    const chatBox = document.getElementById("chat-messages");
    if (gameState.chat) {
        chatBox.innerHTML = gameState.chat.split("|||").map(function(l) { return `<div class="chat-msg">${l}</div>`; }).join("");
        chatBox.scrollTop = chatBox.scrollHeight;
    } else { chatBox.innerHTML = ""; }
}

function endTurn(m) {
    const cur = gameState.players[gameState.turn];
    if (cur.money <= 0) m = `🏆 یاری کۆتایی هات! ${cur.name} مایەپووچ بوو!`;
    gameState.msg = m; gameState.turn = (gameState.turn + 1) % 2; save();
}

document.getElementById("roll-btn").onclick = function() {
    if (!myId) return alert("سەرەتا یاریزانی خۆت هەڵبژێرە!");
    let cur = gameState.players[gameState.turn];
    if (cur.id !== myId) return;
    playTone(380, 0.12);
    const dEl = document.getElementById("dice-result");
    dEl.classList.remove("shake"); void dEl.offsetWidth; dEl.classList.add("shake");
    const num = Math.floor(Math.random() * 6) + 1;
    const faces = ["⚀", "⚁", "⚂", "⚃", "⚄", "⚅"];
    gameState.dice = `${faces[num - 1]} (${num})`;
    let old = cur.pos; cur.pos = (cur.pos + num) % gameState.board.length;
    let m = `${cur.name} چووە سەر ${gameState.board[cur.pos].name}. `;
    if (cur.pos < old) { cur.money += 200; m += "+200$ دەستپێک! "; playTone(600, 0.2); }
    const cell = gameState.board[cur.pos];
    if (cell.price > 0) {
        if (cell.owner === 0 && cur.money >= cell.price) {
            modalAction = "BUY"; targetIdx = cur.pos;
            openModal(cell.color, cell.name, `نرخی کڕین: ${cell.price}$`, `کرێی سەرەتایی: ${cell.rent}$`);
            return updateUI();
        } else if (cell.owner === cur.id && cell.houses < 3 && cur.money >= 80) {
            modalAction = "HOUSE"; targetIdx = cur.pos;
            openModal(cell.color, `دروستکردنی خانوو لە ${cell.name}`, `تێچووی خانوو: 80$`, `کرێی نوێ دەبێت بە: ${cell.rent * (cell.houses + 2)}$`);
            return updateUI();
        } else if (cell.owner !== 0 && cell.owner !== cur.id) {
            const own = gameState.players.find(function(p) { return p.id === cell.owner; });
            const totalRent = cell.rent * (cell.houses + 1);
            cur.money -= totalRent; own.money += totalRent; playTone(200, 0.3);
            m += `کرێی ${totalRent}$ی دا بە ${own.name}! `;
        }
    } else if (cell.name.includes("بەخت")) {
        const l = Math.random() > 0.5 ? 150 : -75; cur.money += l; playTone(l > 0 ? 700 : 180, 0.25);
        m += l > 0 ? "بەخت: +150$ 🎉 " : "بەخت: -75$ 💸 ";
    } else if (cell.name.includes("زیندان")) {
        cur.money -= 50; playTone(180, 0.3); m += "زیندان: -50$ ⛓️ ";
    }
    endTurn(m);
};

function openModal(color, title, desc, sub) {
    document.getElementById("modal-header-color").style.background = color;
    document.getElementById("modal-title").innerText = title;
    document.getElementById("modal-desc").innerText = desc;
    document.getElementById("modal-sub").innerText = sub;
    document.getElementById("action-modal").classList.remove("hidden");
}

document.getElementById("modal-confirm-btn").onclick = function() {
    if (targetIdx === null) return;
    let cur = gameState.players[gameState.turn], cell = gameState.board[targetIdx];
    playTone(650, 0.2);
    if (modalAction === "BUY") {
        cur.money -= cell.price; cell.owner = cur.id;
        cur.props = cur.props ? cur.props + " • " + cell.name : cell.name;
        document.getElementById("action-modal").classList.add("hidden"); targetIdx = null;
        endTurn(`${cur.name} شاری ${cell.name}ی کڕی! 🏠`);
    } else if (modalAction === "HOUSE") {
        cur.money -= 80; cell.houses = (cell.houses || 0) + 1;
        document.getElementById("action-modal").classList.add("hidden"); targetIdx = null;
        endTurn(`${cur.name} خانووی لە ${cell.name} دروست کرد! 🏗️`);
    }
};

document.getElementById("modal-cancel-btn").onclick = function() {
    document.getElementById("action-modal").classList.add("hidden");
    let cur = gameState.players[gameState.turn]; targetIdx = null;
    endTurn(`${cur.name} نۆرەکەی تەواو کرد.`);
};

document.getElementById("send-chat-btn").onclick = sendChat;
document.getElementById("chat-input").onkeypress = function(e) { if (e.key === "Enter") sendChat(); };

function sendChat() {
    const inp = document.getElementById("chat-input"), txt = inp.value.trim();
    if (!txt) return;
    const sender = myId === 1 ? "🔴 یاریزانی ١" : myId === 2 ? "🔵 یاریزانی ٢" : "بینەر";
    let list = gameState.chat ? gameState.chat.split("|||") : new Array();
    list.push(`<strong>${sender}:</strong> ${txt}`);
    if (list.length > 15) list.shift();
    gameState.chat = list.join("|||"); inp.value = ""; save();
}

document.getElementById("reset-btn").onclick = function() {
    if (confirm("دەستپێکردنەوەی یاری نوێ؟")) {
        gameState = { board: JSON.parse(JSON.stringify(initialBoard)), players: JSON.parse(JSON.stringify(initialPlayers)), turn: 0, dice: "🎲", msg: "یاری نوێ دەستی پێکرد!", chat: "" };
        save();
    }
};

updateUI();
