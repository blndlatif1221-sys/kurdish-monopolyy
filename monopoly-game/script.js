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
    { id: 1, name: "یاریزانی ١", icon: "👑", pos: 0, money: 1500, color: "#ff6b6b", class: "p1-token", props: "", active: false, bot: false },
    { id: 2, name: "یاریزانی ٢", icon: "💎", pos: 0, money: 1500, color: "#60a5fa", class: "p2-token", props: "", active: false, bot: false },
    { id: 3, name: "یاریزانی ٣", icon: "🚀", pos: 0, money: 1500, color: "#34d399", class: "p3-token", props: "", active: false, bot: false },
    { id: 4, name: "یاریزانی ٤", icon: "🔥", pos: 0, money: 1500, color: "#c084fc", class: "p4-token", props: "", active: false, bot: false }
];

const chanceCards = [
    { text: "🎉 نەورۆزە! هەر یاریزانێک ٥٠$ جەژنانەت پێ دەدات!", type: "EID", val: 50 },
    { text: "✈️ گەشتی خێرا: ڕاستەوخۆ بچۆ سەر دەستپێک و ٢٠٠$ وەربگرە!", type: "GO", val: 200 },
    { text: "🏆 براوەی پێشبڕکێی هونەری لە سلێمانی: +١٥٠$ وەربگرە!", type: "MONEY", val: 150 },
    { text: "🚔 سزای کامێرای خێرایی لە ڕێگای هەولێر: -٨٠$ بدە!", type: "MONEY", val: -80 },
    { text: "⛓️ بەختت نەبوو! ڕاستەوخۆ بڕۆ بۆ زیندان و ٥٠$ سزا بدە!", type: "JAIL", val: -50 }
];

let gs = { board: JSON.parse(JSON.stringify(initialBoard)), players: JSON.parse(JSON.stringify(initialPlayers)), turn: 0, d1: "🎲", d2: "🎲", msg: "بەخێربێن! ناوت بنووسە و یاریزانی خۆت هەڵبژێرە.", chat: "", emo: "" };
let myId = null, act = null, tIdx = null, snd = true, ref = null, lastEmo = "", dbl = false, moving = false;

function beep(f, d) { if (!snd) return; try { const c = new (window.AudioContext || window.webkitAudioContext)(), o = c.createOscillator(), g = c.createGain(); o.frequency.value = f; g.gain.setValueAtTime(0.1, c.currentTime); g.gain.exponentialRampToValueAtTime(0.001, c.currentTime + d); o.connect(g); g.connect(c.destination); o.start(); o.stop(c.currentTime + d); } catch (e) {} }
function boom() { const b = document.getElementById("confetti-box"), cols = ["#fbbf24", "#ef4444", "#3b82f6", "#10b981"]; for (let i = 0; i < 25; i++) { const p = document.createElement("div"); p.className = "confetti-piece"; p.style.left = Math.random() * 100 + "vw"; p.style.background = cols[i % 4]; b.appendChild(p); setTimeout(() => p.remove(), 2500); } }
function showMoneyAnim(amt) { const b = document.getElementById("money-float-box"), el = document.createElement("div"); el.className = "money-float"; el.innerText = (amt > 0 ? "+" : "") + amt + "$"; el.style.color = amt > 0 ? "#34d399" : "#ef4444"; b.appendChild(el); setTimeout(() => el.remove(), 1500); }
document.getElementById("sound-btn").onclick = function() { snd = !snd; this.innerText = snd ? "🔊 دەنگ" : "🔇 بێدەنگ"; };

const boardEl = document.getElementById("board");
initialBoard.forEach((c, i) => {
    const d = document.createElement("div"); d.className = "cell"; d.style.gridRow = c.row; d.style.gridColumn = c.col; d.style.backgroundImage = `url('${c.img}')`;
    d.innerHTML = `<div class="color-bar" id="h-${i}" style="background:${c.color}"></div><div id="o-${i}" class="owner-flag"></div><div class="cell-name">${c.name}</div>${c.price > 0 ? `<div class="cell-price" id="pr-${i}">${c.price}$</div>` : `<div></div>`}<div class="tokens" id="t-${i}"></div>`;
    d.onclick = () => showCityInfo(i);
    boardEl.appendChild(d);
});
try { if (typeof firebase !== "undefined") { firebase.initializeApp(firebaseConfig); ref = firebase.database().ref("monopoly_pro_v35"); ref.on("value", s => { if (s.val() && !moving) { gs = s.val(); ui(); checkBotTurn(); } else if (!s.val()) { save(); } }); } } catch (e) {}

function pick(id) {
    myId = id; beep(520, 0.15);
    const me = gs.players.find(x => x.id === id), n = document.getElementById("player-name-input").value.trim();
    if (n) me.name = n; me.active = true; me.bot = false;
    document.getElementById("role-selector").classList.add("hidden");
    const b = document.getElementById("my-role-badge"); b.classList.remove("hidden"); b.innerText = `تۆ: ${me.icon} ${me.name}`; save();
}
document.getElementById("select-p1").onclick = () => pick(1);
document.getElementById("select-p2").onclick = () => pick(2);
document.getElementById("select-p3").onclick = () => pick(3);
document.getElementById("select-p4").onclick = () => pick(4);

document.getElementById("add-bot-btn").onclick = () => {
    const slot = gs.players.find(p => !p.active && p.id !== myId);
    if (!slot) return alert("هەموو یاریزانەکان پڕ بوونەتەوە!");
    slot.name = "ڕۆبۆت 🤖"; slot.active = true; slot.bot = true; beep(600, 0.15); save(); checkBotTurn();
};
let mode2P = false;
document.getElementById("mode-2p-btn").onclick = function() {
    mode2P = !mode2P;
    this.innerText = mode2P ? "👥 ٤ نەفەری" : "👥 ٢ نەفەری";
    [3, 4].forEach(id => {
        document.getElementById(`p${id}-card`).classList.toggle("hidden", mode2P);
        document.getElementById(`select-p${id}`).classList.toggle("hidden", mode2P);
        const p = gs.players.find(x => x.id === id);
        if (mode2P && p) { p.active = false; p.bot = false; }
    });
    if (mode2P && gs.turn >= 2) gs.turn = 0;
    save();
};

function save() { if (ref) ref.set(gs); ui(); }
function getHouseCost(c) { return Math.round(c.price * 0.6); }
function getRentAmount(c) { return c.houses >= 4 ? c.rent * 6 : c.rent * (c.houses + 1); }
function getSellValue(c) { return Math.round((c.price + c.houses * getHouseCost(c)) * 0.5); }

function buildRentTable(c) {
    const hCost = getHouseCost(c);
    const levels = [
        { lvl: 0, label: "زەوی بەبێ خانوو", r: c.rent },
        { lvl: 1, label: "١ خانوو 🏠", r: c.rent * 2 },
        { lvl: 2, label: "٢ خانوو 🏠🏠", r: c.rent * 3 },
        { lvl: 3, label: "٣ خانوو 🏠🏠🏠", r: c.rent * 4 },
        { lvl: 4, label: "هۆتێل 🏨 (کۆتا ئاست)", r: c.rent * 6 }
    ];
    let html = `<div class="rent-row" style="color:#34d399;border-bottom:1px solid #334155;padding-bottom:4px;margin-bottom:2px;"><span>نرخی دروستکردنی هەر خانوویەک:</span><strong>${hCost}$</strong></div>`;
    levels.forEach(item => {
        const activeCls = c.houses === item.lvl ? "current-lvl" : "";
        html += `<div class="rent-row ${activeCls}"><span>${item.label}</span><span>کرێ: ${item.r}$</span></div>`;
    });
    document.getElementById("rent-table").innerHTML = html;
}

function showCityInfo(i) {
    const c = gs.board[i]; if (c.price <= 0) return;
    tIdx = i;
    const hCost = getHouseCost(c), sellVal = getSellValue(c), cur = gs.players[gs.turn];
    const isMyOwn = (myId && c.owner === myId && cur.id === myId && !moving);
    const sellBtn = document.getElementById("modal-sell-btn");

    if (isMyOwn) {
        sellBtn.classList.remove("hidden");
        sellBtn.innerText = `💸 فرۆشتن (${sellVal}$)`;
        if (c.houses < 4) {
            act = "BUILD_DIRECT";
            const nextRent = (c.houses + 1 === 4) ? c.rent * 6 : c.rent * (c.houses + 2);
            const buildName = (c.houses === 3) ? "هۆتێل 🏨" : `خانووی ژمارە ${c.houses + 1} 🏠`;
            modal(c, `نرخی شار: ${c.price}$ • خاوەن: تۆ`, `بە دروستکردنی ${buildName} کرێکەی دەبێتە: ${nextRent}$`, `🏗️ دروستکردن (${hCost}$)`, "❌ داخستن");
        } else {
            act = "INFO";
            modal(c, `نرخی شار: ${c.price}$`, "🏨 ئەم شارە گەیشتووەتە هۆتێل (کۆتا ئاست)", "", "باشە");
            document.getElementById("modal-confirm-btn").classList.add("hidden");
        }
    } else {
        sellBtn.classList.add("hidden");
        act = "INFO";
        const ownText = c.owner === 0 ? "بێ خاوەن" : gs.players.find(p => p.id === c.owner).name;
        modal(c, `نرخی کڕینی شار: ${c.price}$`, `خاوەن: ${ownText}`, "", "باشە");
        document.getElementById("modal-confirm-btn").classList.add("hidden");
    }
}

document.getElementById("modal-sell-btn").onclick = () => {
    if (tIdx === null) return;
    let cur = gs.players[gs.turn], cell = gs.board[tIdx];
    const sellVal = getSellValue(cell);
    cur.money += sellVal; cell.owner = 0; cell.houses = 0;
    cur.props = gs.board.filter(b => b.owner === cur.id).map(b => b.name).join(" • ");
    beep(550, 0.2); showMoneyAnim(sellVal);
    document.getElementById("action-modal").classList.add("hidden");
    gs.msg = `${cur.name} شاری ${cell.name}ی فرۆشتەوە بە بانک بە ${sellVal}$! 💸`;
    tIdx = null; act = null; save();
};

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
        if (c.owner > 0) { const own = gs.players.find(x => x.id === c.owner); el.innerText = `${own.icon} ${own.name}`; el.style.background = colors[c.owner - 1]; el.style.color = "#fff"; }
        else { el.innerText = ""; el.style.background = "transparent"; }
        document.getElementById(`h-${i}`).innerText = c.houses === 1 ? "🏠" : c.houses === 2 ? "🏠🏠" : c.houses === 3 ? "🏠🏠🏠" : c.houses >= 4 ? "🏨" : "";
        if (c.price > 0) document.getElementById(`pr-${i}`).innerText = c.owner === 0 ? `${c.price}$` : `کرێ: ${getRentAmount(c)}$`;
    });
    document.querySelectorAll(".tokens").forEach(el => el.innerHTML = "");
    gs.players.forEach(p => { if (p.active || p.id <= 2) { const t = document.createElement("div"); t.className = `token ${p.class}`; t.innerText = p.icon; document.getElementById(`t-${p.pos}`).appendChild(t); } });
    const cur = gs.players[gs.turn], ts = document.getElementById("current-player");
    ts.innerText = `${cur.icon} ${cur.name}`; ts.style.color = cur.color;
    document.getElementById("dice-1").innerText = gs.d1; document.getElementById("dice-2").innerText = gs.d2; document.getElementById("message").innerText = gs.msg;
    const btn = document.getElementById("roll-btn"); btn.disabled = moving || cur.bot || (myId && cur.id !== myId); btn.style.opacity = btn.disabled ? "0.5" : "1"; btn.innerText = cur.bot ? "🤖 نۆرەی ڕۆبۆتە..." : btn.disabled ? "⏳ چاوەڕێ بە..." : "🎲 دوو زار هەڵبدە";
    const cb = document.getElementById("chat-messages");
    cb.innerHTML = gs.chat ? gs.chat.split("|||").map(l => `<div class="chat-msg">${l}</div>`).join("") : ""; cb.scrollTop = cb.scrollHeight;
    if (gs.emo && gs.emo !== lastEmo) { lastEmo = gs.emo; const pop = document.getElementById("reaction-popup"); pop.innerText = gs.emo.split("_")[0]; pop.classList.remove("hidden"); setTimeout(() => pop.classList.add("hidden"), 1200); }
}

function nextTurnIdx() {
        if (mode2P) return (gs.turn + 1) % 2;
    const activePlayers = gs.players.filter(p => p.active);
    if (activePlayers.length <= 1) return (gs.turn + 1) % 2;
    let next = (gs.turn + 1) % 4;
    while (!gs.players[next].active) { next = (next + 1) % 4; }
    return next;
}

function end(m) {
    const cur = gs.players[gs.turn];
    if (cur.money <= 0) { m = `🏆 ${cur.name} مایەپووچ بوو!`; boom(); }
    else if (dbl) { m += ` 🔥 جووتت هێنا! نۆرەیەکی تریشت هەیە!`; }
    else { gs.turn = nextTurnIdx(); }
    dbl = false; moving = false; gs.msg = m; save(); checkBotTurn();
}

function checkBotTurn() {
    const cur = gs.players[gs.turn];
    if (cur && cur.bot && !moving && cur.money > 0) {
        setTimeout(() => { if (gs.players[gs.turn].bot && !moving) executeRoll(true); }, 1200);
    }
}

function applyChance(cur, isBot) {
    const card = chanceCards[Math.floor(Math.random() * chanceCards.length)];
    let m = `${cur.name} کارتی بەختی ڕاکێشا: ${card.text} `;
    if (card.type === "MONEY") { cur.money += card.val; showMoneyAnim(card.val); if (card.val > 0) { boom(); beep(700, 0.25); } else { beep(180, 0.3); } }
    else if (card.type === "GO") { cur.pos = 0; cur.money += 200; showMoneyAnim(200); boom(); beep(750, 0.3); }
    else if (card.type === "JAIL") { cur.pos = 8; cur.money -= 50; showMoneyAnim(-50); beep(160, 0.3); }
    else if (card.type === "EID") {
        let total = 0;
        gs.players.forEach(p => { if (p.id !== cur.id && (p.active || p.id <= 2)) { p.money -= 50; cur.money += 50; total += 50; } });
        showMoneyAnim(total); boom(); beep(700, 0.25);
    }
    if (!isBot) {
        act = "INFO"; tIdx = null;
        document.getElementById("modal-sell-btn").classList.add("hidden");
        document.getElementById("modal-confirm-btn").classList.add("hidden");
        document.getElementById("modal-cancel-btn").innerText = "باشە";
        document.getElementById("modal-img-box").style.backgroundImage = `url('${gs.board[4].img}')`;
        document.getElementById("modal-header-color").style.background = "#a855f7";
        document.getElementById("modal-title").innerText = "کارتی بەخت 🎴";
        document.getElementById("modal-desc").innerText = "";
        document.getElementById("rent-table").innerHTML = `<div class="chance-banner">${card.text}</div>`;
        document.getElementById("modal-sub").innerText = "";
        document.getElementById("action-modal").classList.remove("hidden");
    }
    end(m);
}

function executeRoll(isBot) {
    let cur = gs.players[gs.turn];
    if (!isBot && (!myId || cur.id !== myId || moving)) return;
    moving = true; beep(380, 0.12);
    ["dice-1", "dice-2"].forEach(id => { const el = document.getElementById(id); el.classList.remove("shake"); void el.offsetWidth; el.classList.add("shake"); });
    const n1 = Math.floor(Math.random() * 6) + 1, n2 = Math.floor(Math.random() * 6) + 1, f = ["⚀", "⚁", "⚂", "⚃", "⚄", "⚅"];
    gs.d1 = f[n1 - 1]; gs.d2 = f[n2 - 1]; dbl = (n1 === n2);
    const tot = n1 + n2; let steps = 0, passedGo = false; ui();
    const stepTimer = setInterval(() => {
        steps++; beep(500 + steps * 20, 0.06);
        let old = cur.pos; cur.pos = (cur.pos + 1) % gs.board.length;
        if (cur.pos < old) passedGo = true;
        ui();
        if (steps >= tot) {
            clearInterval(stepTimer);
            let m = `${cur.name} (${tot})ی هێنا و چووە سەر ${gs.board[cur.pos].name}. `;
            if (passedGo) { cur.money += 200; m += "+200$ دەستپێک! "; beep(650, 0.2); boom(); showMoneyAnim(200); }
            const cell = gs.board[cur.pos];
            if (cell.price > 0) {
                const hCost = getHouseCost(cell);
                document.getElementById("modal-sell-btn").classList.add("hidden");
                if (cell.owner === 0 && cur.money >= cell.price) {
                    if (isBot) { cur.money -= cell.price; cell.owner = cur.id; cur.props = cur.props ? cur.props + " • " + cell.name : cell.name; m += `شاری ${cell.name}ی کڕی! 🤖 `; return end(m); }
                    act = "BUY"; tIdx = cur.pos;
                    modal(cell, `نرخی کڕین: ${cell.price}$`, `بە کڕینی، کرێی سەرەتایی دەبێتە ${cell.rent}$`, `✅ کڕین (${cell.price}$)`, "❌ نەخێر");
                    moving = false; return ui();
                }
                if (cell.owner === cur.id && cell.houses < 4 && cur.money >= hCost) {
                    if (isBot) { cur.money -= hCost; cell.houses++; m += `خانوو/هۆتێلی لە ${cell.name} دروست کرد! 🏗️ `; return end(m); }
                    act = "HOUSE"; tIdx = cur.pos;
                    const nextRent = (cell.houses + 1 === 4) ? cell.rent * 6 : cell.rent * (cell.houses + 2);
                    const bName = (cell.houses === 3) ? "هۆتێل 🏨" : `خانووی ژمارە ${cell.houses + 1} 🏠`;
                    modal(cell, `تێچووی دروستکردن: ${hCost}$`, `بە دروستکردنی ${bName} کرێکەی دەبێتە ${nextRent}$`, `🏗️ دروستکردن (${hCost}$)`, "❌ نەخێر");
                    moving = false; return ui();
                }
                              if (cell.owner !== 0 && cell.owner !== cur.id) {
                    const own = gs.players.find(p => p.id === cell.owner), r = getRentAmount(cell);
                    cur.money -= r; own.money += r; beep(200, 0.3); showMoneyAnim(-r);
                    m += `کرێی ${r}$ی دا بە ${own.name}! `;
                    const buyoutPrice = Math.round((cell.price + cell.houses * getHouseCost(cell)) * 1.5);
                    if (!isBot && cur.money >= buyoutPrice) {
                        act = "BUYOUT"; tIdx = cur.pos; gs.msg = m;
                        modal(cell, `کرێی ${r}$ت دا بە ${own.name}`, `دەتەوێت ئەم شارە لە ${own.name} بکڕیتەوە بە ${buyoutPrice}$؟`, `🤝 کڕینەوە (${buyoutPrice}$)`, "❌ نەخێر");
                        moving = false; return ui();
                    }
                }

            } else if (cell.name.includes("بەخت")) { return applyChance(cur, isBot); }
            else if (cell.name.includes("زیندان")) { cur.money -= 50; beep(180, 0.3); showMoneyAnim(-50); m += "زیندان: -50$ ⛓️ "; }
            end(m);
        }
    }, 200);
}

document.getElementById("roll-btn").onclick = () => { if (!myId) return alert("سەرەتا یاریزانی خۆت هەڵبژێرە!"); executeRoll(false); };

function modal(c, desc, sub, yesTxt, noTxt) {
    buildRentTable(c);
    const yesBtn = document.getElementById("modal-confirm-btn");
    yesBtn.classList.remove("hidden"); yesBtn.innerText = yesTxt || "✅ بەڵێ";
    document.getElementById("modal-cancel-btn").innerText = noTxt || "❌ نەخێر";
    document.getElementById("modal-img-box").style.backgroundImage = `url('${c.img}')`;
    document.getElementById("modal-header-color").style.background = c.color;
    document.getElementById("modal-title").innerText = c.name;
    document.getElementById("modal-desc").innerText = desc;
    document.getElementById("modal-sub").innerText = sub;
    document.getElementById("action-modal").classList.remove("hidden");
}

document.getElementById("modal-confirm-btn").onclick = () => {
    if (tIdx === null) return;
    let cur = gs.players[gs.turn], cell = gs.board[tIdx];
    const hCost = getHouseCost(cell);
    if (act === "BUY") {
        beep(650, 0.2); boom();
        cur.money -= cell.price; cell.owner = cur.id; showMoneyAnim(-cell.price);
        cur.props = cur.props ? cur.props + " • " + cell.name : cell.name;
        document.getElementById("action-modal").classList.add("hidden"); tIdx = null;
        end(`${cur.name} شاری ${cell.name}ی کڕی! 🏠`);
    } else if (act === "HOUSE" || act === "BUILD_DIRECT") {
        if (cur.money < hCost) return alert(`پارەی پێویستت نییە! تێچوو ${hCost}$ـە.`);
        beep(650, 0.2); boom();
        cur.money -= hCost; cell.houses = (cell.houses || 0) + 1; showMoneyAnim(-hCost);
        const newR = getRentAmount(cell);
        const label = cell.houses === 4 ? "هۆتێلی 🏨" : `خانووی ژمارە ${cell.houses} 🏠`;
        if (act === "BUILD_DIRECT") {
            gs.msg = `${cur.name} ${label} لە ${cell.name} دروست کرد! کرێ بوو بە ${newR}$`;
            save(); showCityInfo(tIdx);
        } else {
            document.getElementById("action-modal").classList.add("hidden"); tIdx = null;
            end(`${cur.name} ${label} لە ${cell.name} دروست کرد! کرێ بوو بە ${newR}$`);
        }
        } else if (act === "BUYOUT") {
        const buyoutPrice = Math.round((cell.price + cell.houses * getHouseCost(cell)) * 1.5);
        if (cur.money < buyoutPrice) return alert("پارەی پێویستت نییە!");
        const oldOwner = gs.players.find(p => p.id === cell.owner);
        beep(700, 0.25); boom();
        cur.money -= buyoutPrice; oldOwner.money += buyoutPrice;
        cell.owner = cur.id; showMoneyAnim(-buyoutPrice);
        cur.props = gs.board.filter(b => b.owner === cur.id).map(b => b.name).join(" • ");
        oldOwner.props = gs.board.filter(b => b.owner === oldOwner.id).map(b => b.name).join(" • ");
        document.getElementById("action-modal").classList.add("hidden"); tIdx = null;
        end(`🤝 ${cur.name} شاری ${cell.name}ی لە ${oldOwner.name} کڕییەوە بە ${buyoutPrice}$!`);
    }

};

document.getElementById("modal-cancel-btn").onclick = () => {
    document.getElementById("action-modal").classList.add("hidden");
    if (act === "INFO" || act === "BUILD_DIRECT") { act = null; tIdx = null; return; }
    let cur = gs.players[gs.turn]; tIdx = null; end(`${cur.name} نۆرەکەی تەواو کرد.`);
};

document.querySelectorAll(".emoji-btn").forEach(b => b.onclick = function() { gs.emo = this.getAttribute("data-emo") + "_" + Date.now(); beep(600, 0.1); save(); });
function sendChat() { const inp = document.getElementById("chat-input"), txt = inp.value.trim(); if (!txt) return; const p = myId ? gs.players.find(x => x.id === myId) : { icon: "👀", name: "بینەر" }; let l = gs.chat ? gs.chat.split("|||") : new Array(); l.push(`<strong>${p.icon} ${p.name}:</strong> ${txt}`); if (l.length > 15) l.shift(); gs.chat = l.join("|||"); inp.value = ""; save(); }
document.getElementById("send-chat-btn").onclick = sendChat; document.getElementById("chat-input").onkeypress = e => { if (e.key === "Enter") sendChat(); };
document.getElementById("reset-btn").onclick = () => { if (confirm("دەستپێکردنەوەی یاری نوێ؟")) { gs = { board: JSON.parse(JSON.stringify(initialBoard)), players: JSON.parse(JSON.stringify(initialPlayers)), turn: 0, d1: "🎲", d2: "🎲", msg: "یاری نوێ دەستی پێکرد!", chat: "", emo: "" }; save(); } };
ui();

