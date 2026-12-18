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

const imgBase = atob("aHR0cHM6Ly9pbWFnZXMudW5zcGxhc2guY29tL3Bob3RvLQ==");
const q = "?auto=format&fit=crop&w=400&q=70";

const initialBoard = [
    { name: "دەستپێک 🏁", price: 0, rent: 0, owner: 0, houses: 0, color: "#10b981", row: 1, col: 1, img: imgBase + "1533105079780-92b9be482077" + q },
    { name: "سلێمانی", price: 100, rent: 35, owner: 0, houses: 0, color: "#ef4444", row: 1, col: 2, img: imgBase + "1506744038136-46273834b3fb" + q },
    { name: "هەولێر", price: 120, rent: 40, owner: 0, houses: 0, color: "#ef4444", row: 1, col: 3, img: imgBase + "1548013146-72479768bada" + q },
    { name: "کۆیە", price: 130, rent: 45, owner: 0, houses: 0, color: "#ef4444", row: 1, col: 4, img: imgBase + "1464822759023-fed622ff2c3b" + q },
    { name: "بەخت 🎲", price: 0, rent: 0, owner: 0, houses: 0, color: "#a855f7", row: 1, col: 5, img: imgBase + "1518709268805-4e9042af9f23" + q },
    { name: "دهۆک", price: 150, rent: 50, owner: 0, houses: 0, color: "#3b82f6", row: 2, col: 5, img: imgBase + "1433086966358-54859d0ed716" + q },
    { name: "زاخۆ", price: 160, rent: 55, owner: 0, houses: 0, color: "#3b82f6", row: 3, col: 5, img: imgBase + "1513836279014-a89f7a76ae86" + q },
    { name: "ئاکرێ", price: 170, rent: 60, owner: 0, houses: 0, color: "#3b82f6", row: 4, col: 5, img: imgBase + "1519681393784-d120267933ba" + q },
    { name: "زیندان ⛓️", price: 0, rent: 0, owner: 0, houses: 0, color: "#64748b", row: 5, col: 5, img: imgBase + "1509198397868-475647b2a1e5" + q },
    { name: "کەرکوک", price: 190, rent: 65, owner: 0, houses: 0, color: "#eab308", row: 5, col: 4, img: imgBase + "1518709268805-4e9042af9f23" + q },
    { name: "هەڵەبجە", price: 200, rent: 70, owner: 0, houses: 0, color: "#eab308", row: 5, col: 3, img: imgBase + "1470071459604-3b5ec3a7fe05" + q },
    { name: "چەمچەماڵ", price: 210, rent: 75, owner: 0, houses: 0, color: "#eab308", row: 5, col: 2, img: imgBase + "1500530855697-b586d89ba3ee" + q },
    { name: "پشوودان ☕", price: 0, rent: 0, owner: 0, houses: 0, color: "#14b8a6", row: 5, col: 1, img: imgBase + "1495474472287-4d71bcdd2085" + q },
    { name: "سۆران", price: 230, rent: 80, owner: 0, houses: 0, color: "#f97316", row: 4, col: 1, img: imgBase + "1432405972618-c60b0225b8f9" + q },
    { name: "ڕانیە", price: 250, rent: 90, owner: 0, houses: 0, color: "#f97316", row: 3, col: 1, img: imgBase + "1501785888041-af3ef285b470" + q },
    { name: "قەڵادزێ", price: 270, rent: 100, owner: 0, houses: 0, color: "#f97316", row: 2, col: 1, img: imgBase + "1441974231531-c6227db76b6e" + q }
];

const initialPlayers = [
    { id: 1, name: "یاریزانی ١", icon: "👑", pos: 0, money: 1500, color: "#ff6b6b", class: "p1-token", props: "", active: false },
    { id: 2, name: "یاریزانی ٢", icon: "💎", pos: 0, money: 1500, color: "#60a5fa", class: "p2-token", props: "", active: false },
    { id: 3, name: "یاریزانی ٣", icon: "🚀", pos: 0, money: 1500, color: "#34d399", class: "p3-token", props: "", active: false },
    { id: 4, name: "یاریزانی ٤", icon: "🔥", pos: 0, money: 1500, color: "#c084fc", class: "p4-token", props: "", active: false }
];

let gs = { board: JSON.parse(JSON.stringify(initialBoard)), players: JSON.parse(JSON.stringify(initialPlayers)), turn: 0, d1: "🎲", d2: "🎲", msg: "بەخێربێن! ناوت بنووسە و یاریزانی خۆت هەڵبژێرە.", chat: "", emo: "" };
let myId = null, act = null, tIdx = null, snd = true, ref = null, lastEmo = "", dbl = false, moving = false;

function beep(f, d) { if (!snd) return; try { const c = new (window.AudioContext || window.webkitAudioContext)(), o = c.createOscillator(), g = c.createGain(); o.frequency.value = f; g.gain.setValueAtTime(0.1, c.currentTime); g.gain.exponentialRampToValueAtTime(0.001, c.currentTime + d); o.connect(g); g.connect(c.destination); o.start(); o.stop(c.currentTime + d); } catch (e) {} }
function boom() { const b = document.getElementById("confetti-box"), cols = ["#fbbf24", "#ef4444", "#3b82f6", "#10b981"]; for (let i = 0; i < 25; i++) { const p = document.createElement("div"); p.className = "confetti-piece"; p.style.left = Math.random() * 100 + "vw"; p.style.background = cols[i % 4]; b.appendChild(p); setTimeout(() => p.remove(), 2500); } }
function showMoneyAnim(amt) { const b = document.getElementById("money-float-box"), el = document.createElement("div"); el.className = "money-float"; el.innerText = (amt > 0 ? "+" : "") + amt + "$"; el.style.color = amt > 0 ? "#34d399" : "#ef4444"; b.appendChild(el); setTimeout(() => el.remove(), 1500); }

document.getElementById("sound-btn").onclick = function() { snd = !snd; this.innerText = snd ? "🔊 دەنگ" : "🔇 بێدەنگ"; };
document.getElementById("view-3d-btn").onclick = function() { document.getElementById("board").classList.toggle("is-3d"); };

const boardEl = document.getElementById("board");
initialBoard.forEach((c, i) => {
    const d = document.createElement("div"); d.className = "cell"; d.style.gridRow = c.row; d.style.gridColumn = c.col; d.style.backgroundImage = `url('${c.img}')`;
    d.innerHTML = `<div class="color-bar" id="h-${i}" style="background:${c.color}"></div><div id="o-${i}" class="owner-flag"></div><div class="cell-name">${c.name}</div>${c.price > 0 ? `<div class="cell-price" id="pr-${i}">${c.price}$</div>` : `<div></div>`}<div class="tokens" id="t-${i}"></div>`;
    d.onclick = () => showCityInfo(i);
    boardEl.appendChild(d);
});

try { if (typeof firebase !== "undefined") { firebase.initializeApp(firebaseConfig); ref = firebase.database().ref("monopoly_3d_v16"); ref.on("value", s => { if (s.val() && !moving) { gs = s.val(); ui(); } else if (!s.val()) { save(); } }); } } catch (e) {}

function pick(id) {
    myId = id; beep(520, 0.15);
    const me = gs.players.find(x => x.id === id);
    const n = document.getElementById("player-name-input").value.trim();
    if (n) me.name = n;
    me.active = true;
    document.getElementById("role-selector").classList.add("hidden");
    const b = document.getElementById("my-role-badge");
    b.classList.remove("hidden"); b.innerText = `تۆ: ${me.icon} ${me.name}`; save();
}
[1, 2, 3, 4].forEach(id => { document.getElementById(`select-p${id}`).onclick = () => pick(id); });
function save() { if (ref) ref.set(gs); ui(); }

function showCityInfo(i) {
    const c = gs.board.at(i); if (c.price <= 0) return; act = "INFO";
    modal(c.img, c.color, c.name, `نرخی کڕین: ${c.price}$ • خانوو: ${c.houses}`, `کرێی ئێستا: ${c.rent * (c.houses + 1)}$`);
    document.getElementById("modal-confirm-btn").classList.add("hidden"); document.getElementById("modal-cancel-btn").innerText = "باشە";
}

function ui() {
    const colors = ["#ef4444", "#3b82f6", "#10b981", "#a855f7"];
    gs.players.forEach((p, idx) => {
        document.getElementById(`p${p.id}-name-display`).innerText = `${p.icon} ${p.name}`;
        document.getElementById(`p${p.id}-money`).innerText = p.money;
        document.getElementById(`p${p.id}-props`).innerText = p.props || "بێ موڵک";
        document.getElementById(`p${p.id}-card`).classList.toggle("active-turn", gs.turn === idx);
    });
    gs.board.forEach((c, i) => {
        const el = document.getElementById(`o-${i}`);
        if (c.owner > 0) {
            const own = gs.players.find(x => x.id === c.owner);
            el.innerText = `${own.icon} ${own.name}`; el.style.background = colors[c.owner - 1]; el.style.color = "#fff";
        } else { el.innerText = ""; el.style.background = "transparent"; }
        document.getElementById(`h-${i}`).innerText = c.houses === 1 ? "🏠" : c.houses === 2 ? "🏠🏠" : c.houses >= 3 ? "🏨" : "";
        if (c.price > 0) document.getElementById(`pr-${i}`).innerText = c.owner === 0 ? `${c.price}$` : `کرێ: ${c.rent * (c.houses + 1)}$`;
    });
    document.querySelectorAll(".tokens").forEach(el => el.innerHTML = "");
    gs.players.forEach(p => {
        if (p.active || p.id <= 2) {
            const t = document.createElement("div"); t.className = `token ${p.class}`; t.innerText = p.icon;
            document.getElementById(`t-${p.pos}`).appendChild(t);
        }
    });
    const cur = gs.players.at(gs.turn), ts = document.getElementById("current-player");
    ts.innerText = `${cur.icon} ${cur.name}`; ts.style.color = cur.color;
    document.getElementById("dice-1").innerText = gs.d1; document.getElementById("dice-2").innerText = gs.d2; document.getElementById("message").innerText = gs.msg;
    const btn = document.getElementById("roll-btn"); btn.disabled = moving || (myId && cur.id !== myId); btn.style.opacity = btn.disabled ? "0.5" : "1"; btn.innerText = btn.disabled ? "⏳ چاوەڕێ بە..." : "🎲 دوو زار هەڵبدە";
    const cb = document.getElementById("chat-messages");
    cb.innerHTML = gs.chat ? gs.chat.split("|||").map(l => `<div class="chat-msg">${l}</div>`).join("") : ""; cb.scrollTop = cb.scrollHeight;
    if (gs.emo && gs.emo !== lastEmo) { lastEmo = gs.emo; const pop = document.getElementById("reaction-popup"); pop.innerText = gs.emo.split("_").shift(); pop.classList.remove("hidden"); setTimeout(() => pop.classList.add("hidden"), 1200); }
}

function nextTurnIdx() {
    const activePlayers = gs.players.filter(p => p.active);
    if (activePlayers.length <= 1) return (gs.turn + 1) % 2;
    let next = (gs.turn + 1) % 4;
    while (!gs.players.at(next).active) { next = (next + 1) % 4; }
    return next;
}

function end(m) {
    const cur = gs.players.at(gs.turn);
    if (cur.money <= 0) { m = `🏆 ${cur.name} مایەپووچ بوو!`; boom(); }
    else if (dbl) { m += ` 🔥 جووتت هێنا! نۆرەیەکی تریشت هەیە!`; }
    else { gs.turn = nextTurnIdx(); }
