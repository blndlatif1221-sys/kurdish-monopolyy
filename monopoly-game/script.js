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
    { id: 1, name: "یاریزانی ١", pos: 0, money: 1500, color: "#ff6b6b", class: "p1-token", props: "" },
    { id: 2, name: "یاریزانی ٢", pos: 0, money: 1500, color: "#60a5fa", class: "p2-token", props: "" }
];

let gameState = {
    board: JSON.parse(JSON.stringify(initialBoard)),
    players: JSON.parse(JSON.stringify(initialPlayers)),
    turn: 0,
    dice: "🎲",
    msg: "بەخێربێن! یاریزانی خۆت هەڵبژێرە."
};

let myId = null;
let buyIdx = null;
let gameRef = null;

const boardEl = document.getElementById("board");
initialBoard.forEach((c, i) => {
    const d = document.createElement("div");
    d.className = "cell";
    d.style.gridRow = c.row;
    d.style.gridColumn = c.col;
    d.innerHTML = `<div class="color-bar" style="background:${c.color}"></div><div id="owner-${i}" class="owner-flag"></div><div class="cell-name">${c.name}</div>${c.price > 0 ? `<div class="cell-price">${c.price}$</div>` : `<div></div>`}<div class="tokens" id="tokens-${i}"></div>`;
    boardEl.appendChild(d);
});

try {
    if (typeof firebase !== "undefined") {
        firebase.initializeApp(firebaseConfig);
        gameRef = firebase.database().ref("monopoly_room_v3");
        gameRef.on("value", (s) => {
            if (s.val()) { gameState = s.val(); updateUI(); }
            else { save(); }
        });
    }
} catch (e) {}

document.getElementById("select-p1").onclick = () => pickRole(1);
document.getElementById("select-p2").onclick = () => pickRole(2);

function pickRole(id) {
    myId = id;
    document.getElementById("role-selector").classList.add("hidden");
    const b = document.getElementById("my-role-badge");
    b.classList.remove("hidden");
    b.innerText = id === 1 ? "تۆ: 🔴 یاریزانی ١" : "تۆ: 🔵 یاریزانی ٢";
    updateUI();
}

function save() {
    if (gameRef) gameRef.set(gameState);
    updateUI();
}

function updateUI() {
    gameState.players.forEach(p => {
        document.getElementById(`p${p.id}-money`).innerText = p.money;
        document.getElementById(`p${p.id}-props`).innerText = p.props || "هیچ";
    });
    gameState.board.forEach((c, i) => {
        const el = document.getElementById(`owner-${i}`);
        el.innerText = c.owner === 1 ? "🔴 موڵکی ١" : c.owner === 2 ? "🔵 موڵکی ٢" : "";
        el.style.background = c.owner === 1 ? "#fee2e2" : c.owner === 2 ? "#dbeafe" : "transparent";
        el.style.color = c.owner === 1 ? "#b91c1c" : c.owner === 2 ? "#1d4ed8" : "";
    });
    document.querySelectorAll(".tokens").forEach(el => el.innerHTML = "");
    gameState.players.forEach(p => {
        const t = document.createElement("div");
        t.className = `token ${p.class}`;
        document.getElementById(`tokens-${p.pos}`).appendChild(t);
    });
    const cur = gameState.players[gameState.turn];
    const ts = document.getElementById("current-player");
    ts.innerText = cur.name;
    ts.style.color = cur.color;
    document.getElementById("dice-result").innerText = gameState.dice;
    document.getElementById("message").innerText = gameState.msg;
    document.getElementById("p1-card").classList.toggle("active-turn", gameState.turn === 0);
    document.getElementById("p2-card").classList.toggle("active-turn", gameState.turn === 1);
    const btn = document.getElementById("roll-btn");
    btn.disabled = (myId && cur.id !== myId);
    btn.style.opacity = btn.disabled ? "0.5" : "1";
    btn.innerText = btn.disabled ? "⏳ چاوەڕێی بەرامبەر بە..." : "🎲 زار هەڵبدە";
}

function endTurn(m) {
    const cur = gameState.players[gameState.turn];
    if (cur.money <= 0) m = `🏆 یاری کۆتایی هات! ${cur.name} مایەپووچ بوو!`;
    gameState.msg = m;
    gameState.turn = (gameState.turn + 1) % 2;
    save();
}

document.getElementById("roll-btn").onclick = () => {
    if (!myId) return alert("سەرەتا یاریزانی خۆت هەڵبژێرە!");
    let cur = gameState.players[gameState.turn];
    if (cur.id !== myId) return;

    const dEl = document.getElementById("dice-result");
    dEl.classList.remove("shake");
    void dEl.offsetWidth;
    dEl.classList.add("shake");

    const num = Math.floor(Math.random() * 6) + 1;
    const faces = ["⚀", "⚁", "⚂", "⚃", "⚄", "⚅"];
    gameState.dice = `${faces[num - 1]} (${num})`;

    let old = cur.pos;
    cur.pos = (cur.pos + num) % gameState.board.length;
    let m = `${cur.name} چووە سەر ${gameState.board[cur.pos].name}. `;

    if (cur.pos < old) { cur.money += 200; m += "+200$ دەستپێک! "; }

    const cell = gameState.board[cur.pos];
    if (cell.price > 0) {
        if (cell.owner === 0 && cur.money >= cell.price) {
            buyIdx = cur.pos;
            document.getElementById("modal-header-color").style.background = cell.color;
            document.getElementById("modal-city-name").innerText = cell.name;
            document.getElementById("modal-city-price").innerText = cell.price + "$";
            document.getElementById("modal-city-rent").innerText = cell.rent + "$";
            document.getElementById("buy-modal").classList.remove("hidden");
            return updateUI();
        } else if (cell.owner !== 0 && cell.owner !== cur.id) {
            const own = gameState.players.find(p => p.id === cell.owner);
            cur.money -= cell.rent;
            own.money += cell.rent;
            m += `کرێی ${cell.rent}$ی دا بە ${own.name}! `;
        }
    } else if (cell.name.includes("بەخت")) {
        const l = Math.random() > 0.5 ? 150 : -75;
        cur.money += l;
        m += l > 0 ? "بەخت: +150$ 🎉 " : "بەخت: -75$ 💸 ";
    } else if (cell.name.includes("زیندان")) {
        cur.money -= 50;
        m += "زیندان: -50$ ⛓️ ";
    }
    endTurn(m);
};

document.getElementById("confirm-buy-btn").onclick = () => {
    if (buyIdx === null) return;
    let cur = gameState.players[gameState.turn];
    let cell = gameState.board[buyIdx];
    cur.money -= cell.price;
    cell.owner = cur.id;
    cur.props = cur.props ? cur.props + " • " + cell.name : cell.name;
    document.getElementById("buy-modal").classList.add("hidden");
    buyIdx = null;
    endTurn(`${cur.name} شاری ${cell.name}ی کڕی! 🏠`);
};

document.getElementById("cancel-buy-btn").onclick = () => {
    if (buyIdx === null) return;
    let cur = gameState.players[gameState.turn];
    let cell = gameState.board[buyIdx];
    document.getElementById("buy-modal").classList.add("hidden");
    buyIdx = null;
    endTurn(`${cur.name} شاری ${cell.name}ی نەکڕی.`);
};

document.getElementById("reset-btn").onclick = () => {
    if (confirm("دەستپێکردنەوەی یاری نوێ؟")) {
        gameState = { board: JSON.parse(JSON.stringify(initialBoard)), players: JSON.parse(JSON.stringify(initialPlayers)), turn: 0, dice: "🎲", msg: "یاری نوێ دەستی پێکرد!" };
        save();
    }
};

updateUI();
