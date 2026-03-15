/* ═══════════════════════════════════════════
   MNVN 2026 · App Logic — Full Edition
═══════════════════════════════════════════ */

// ── THEME ──
function toggleTheme() {
  const html  = document.documentElement;
  const isDark = html.getAttribute('data-theme') === 'dark';
  const next   = isDark ? 'light' : 'dark';
  html.setAttribute('data-theme', next);
  localStorage.setItem('mnvn_theme', next);
  document.getElementById('themeIcon').textContent  = next === 'dark' ? '☀️' : '🌙';
  document.getElementById('themeLabel').textContent = next === 'dark' ? 'Light' : 'Dark';
  if (next === 'dark') initParticles(); else stopParticles();
}

function initTheme() {
  const saved = localStorage.getItem('mnvn_theme') || 'dark';
  document.documentElement.setAttribute('data-theme', saved);
  document.getElementById('themeIcon').textContent  = saved === 'dark' ? '☀️' : '🌙';
  document.getElementById('themeLabel').textContent = saved === 'dark' ? 'Light' : 'Dark';
}

// ── PAGE NAVIGATION ──
function showPage(id) {
  if (window._cleanupCosmos) { window._cleanupCosmos(); window._cleanupCosmos = null; }
  document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
  document.querySelectorAll('.nav-link').forEach(n => n.classList.remove('active'));
  const page = document.getElementById(id);
  if (page) page.classList.add('active');
  const link = document.querySelector(`[data-page="${id}"]`);
  if (link) link.classList.add('active');
  if (id === 'tracker')    initTracker();
  if (id === 'finance')    loadFinance();
  if (id === 'bucketlist') renderBucket();
  if (id === 'journal')    renderJournalList();
  if (id === 'book')       renderChapterList();
  if (id === 'cosmos')     initCosmos();
  if (id === 'docs')       renderDocs();
  if (id === 'dashboard')  refreshDashboard();
}

// ── QUOTES DATABASE ──
const ALL_QUOTES = [
  { text:"I am Iron Man.", author:"Tony Stark", char:"⚙️", type:"stark" },
  { text:"No amount of money ever bought a second of time.", author:"Tony Stark", char:"⚙️", type:"stark" },
  { text:"Sometimes you gotta run before you can walk.", author:"Tony Stark", char:"⚙️", type:"stark" },
  { text:"Part of the journey is the end.", author:"Tony Stark", char:"⚙️", type:"stark" },
  { text:"Heroes are made by the paths they choose, not the powers they are graced with.", author:"Tony Stark", char:"⚙️", type:"stark" },
  { text:"The lesson is that you can still make mistakes and be forgiven.", author:"Tony Stark", char:"⚙️", type:"stark" },
  { text:"Don't let someone who has done nothing tell you how to do anything.", author:"Tony Stark", char:"⚙️", type:"stark" },
  { text:"It's not about how much we've lost. It's about how much we have left.", author:"Tony Stark", char:"⚙️", type:"stark" },
  { text:"Don't waste it. Don't waste your life.", author:"Yinsen · Iron Man", char:"⚙️", type:"stark" },
  { text:"I came to realize that I had more to offer this world than just making things that blow up.", author:"Tony Stark", char:"⚙️", type:"stark" },
  { text:"I'm not gonna run away. I never go back on my word. That's my nindo — my ninja way.", author:"Naruto Uzumaki", char:"🍥", type:"naruto" },
  { text:"Hard work is worthless for those that don't believe in themselves.", author:"Naruto Uzumaki", char:"🍥", type:"naruto" },
  { text:"When you give up, your dreams and everything else — they're gone.", author:"Naruto Uzumaki", char:"🍥", type:"naruto" },
  { text:"Failing doesn't give you a reason to give up, as long as you believe.", author:"Naruto Uzumaki", char:"🍥", type:"naruto" },
  { text:"Before I became a ninja I was a nobody, but I never gave up.", author:"Naruto Uzumaki", char:"🍥", type:"naruto" },
  { text:"If you don't like your destiny, don't accept it. Have the courage to change it.", author:"Naruto Uzumaki", char:"🍥", type:"naruto" },
  { text:"Somebody told me I'm a failure. I'll prove them wrong.", author:"Naruto Uzumaki", char:"🍥", type:"naruto" },
  { text:"Don't underestimate me! I don't quit, and I don't run!", author:"Naruto Uzumaki", char:"🍥", type:"naruto" },
  { text:"Growth occurs when one goes beyond one's limits. Realizing that is also part of training.", author:"Itachi Uchiha", char:"🍥", type:"naruto" },
  { text:"A dropout will beat a genius through hard work.", author:"Rock Lee", char:"🍥", type:"naruto" },
  { text:"People become stronger because they have things they cannot forget. That's what you call growth.", author:"Tsunade", char:"🍥", type:"naruto" },
  { text:"In order to escape a road of solitude, one has to work hard and forge a new path with their own power.", author:"Gaara", char:"🍥", type:"naruto" },
];

let currentQuoteIdx = 0;
let quoteInterval   = null;

function renderQuotes() {
  const q   = ALL_QUOTES[currentQuoteIdx];
  const box = document.getElementById('bqText');
  const aut = document.getElementById('bqAuthor');
  const chr = document.getElementById('bqChar');
  const dts = document.getElementById('bqDots');
  if (!box) return;
  if (chr) chr.textContent = q.char;
  if (box) { box.style.opacity='0'; setTimeout(()=>{ box.textContent=`"${q.text}"`; box.style.opacity='1'; box.style.transition='opacity 0.4s'; },200); }
  if (aut) aut.textContent = `— ${q.author}`;
  if (dts) dts.innerHTML = ALL_QUOTES.map((_,i)=>`<div class="bq-dot ${i===currentQuoteIdx?'active':''}"></div>`).join('');
  const qtSrc = document.getElementById('qtSource');
  const qtTxt = document.getElementById('qtText');
  if (qtSrc) qtSrc.textContent = q.type==='stark' ? 'TONY STARK' : q.author.toUpperCase();
  if (qtTxt) { qtTxt.style.opacity='0'; setTimeout(()=>{ qtTxt.textContent=q.text.length>90?q.text.slice(0,90)+'…':q.text; qtTxt.style.opacity='1'; qtTxt.style.transition='opacity 0.4s'; },200); }
}

function nextQuote() { currentQuoteIdx=(currentQuoteIdx+1)%ALL_QUOTES.length; renderQuotes(); }
function prevQuote() { currentQuoteIdx=(currentQuoteIdx-1+ALL_QUOTES.length)%ALL_QUOTES.length; renderQuotes(); }
function startQuoteRotation() { if(quoteInterval)clearInterval(quoteInterval); quoteInterval=setInterval(nextQuote,8000); }

// ── LIVE CLOCK ──
function runLiveClock() {
  function tick() {
    const now=new Date();
    const hh=String(now.getHours()).padStart(2,'0');
    const mm=String(now.getMinutes()).padStart(2,'0');
    const ss=String(now.getSeconds()).padStart(2,'0');
    const el=document.getElementById('liveClock');
    if(el) el.textContent=`${hh}:${mm}:${ss}`;
    const de=document.getElementById('liveDate');
    if(de) de.textContent=now.toLocaleDateString('en-IN',{weekday:'long',day:'numeric',month:'long',year:'numeric'}).toUpperCase();
  }
  tick(); setInterval(tick,1000);
}

// ── REWARD SYSTEM ──
const REWARDS=[
  {id:'dairy',   name:'Dairy Milk',          sub:'Once every 3 months',   icon:'🍫', cost:20 },
  {id:'anime',   name:'4-hr Anime Session',  sub:'9–10 PM · Milestone',   icon:'📺', cost:30 },
  {id:'cinema',  name:'Cinema Trip',          sub:'Once every 6 months',   icon:'🎬', cost:60 },
  {id:'publish', name:'Publish The Experience',sub:'Final reward 2026',    icon:'📖', cost:100},
];

function getRewardPoints() { return parseInt(localStorage.getItem('reward_points')||'0'); }

function addRewardPoints(n) {
  const pts=Math.min(getRewardPoints()+n,9999);
  localStorage.setItem('reward_points',pts);
  renderRewards();
  if(n>0) showToast(`+${n} pts earned! 🔥`);
  return pts;
}

function renderRewards() {
  const pts=getRewardPoints();
  const el=document.getElementById('rewardList');
  const badge=document.getElementById('rewardPointsBadge');
  const fill=document.getElementById('rewardFill');
  const label=document.getElementById('rewardPtsLabel');
  if(!el) return;
  if(badge) badge.textContent=pts+' pts';
  const nextR=REWARDS.filter(r=>!isUnlocked(r.id)).sort((a,b)=>a.cost-b.cost)[0];
  const pct=nextR?Math.min(100,Math.round(pts/nextR.cost*100)):100;
  if(fill) fill.style.width=pct+'%';
  if(label) label.textContent=pts;
  el.innerHTML=REWARDS.map(r=>{
    const unlocked=isUnlocked(r.id);
    const canAfford=pts>=r.cost;
    return `<div class="reward-item ${unlocked?'unlocked':''}">
      <span style="font-size:16px;flex-shrink:0">${r.icon}</span>
      <div><div class="ri-name">${r.name}</div><div class="ri-sub">${r.sub}</div></div>
      ${unlocked
        ? '<span style="margin-left:auto;font-size:14px;">✅</span>'
        : canAfford
          ? `<button class="unlock-btn" onclick="unlockReward('${r.id}')">UNLOCK ${r.cost}pts</button>`
          : `<span class="ri-pts">${r.cost} pts needed</span>`}
    </div>`;
  }).join('');
}

function isUnlocked(id) { return JSON.parse(localStorage.getItem('rewards_unlocked')||'[]').includes(id); }

function unlockReward(id) {
  const pts=getRewardPoints();
  const r=REWARDS.find(x=>x.id===id);
  if(!r||pts<r.cost) return;
  const unlocked=JSON.parse(localStorage.getItem('rewards_unlocked')||'[]');
  if(!unlocked.includes(id)) unlocked.push(id);
  localStorage.setItem('rewards_unlocked',JSON.stringify(unlocked));
  localStorage.setItem('reward_points',pts-r.cost);
  renderRewards();
  showToast(`🎉 ${r.icon} ${r.name} UNLOCKED!`);
}

// ── DATE / TIME ──
function initDateTime() {
  const now  = new Date();
  const hour = now.getHours();
  const tod  = document.getElementById('timeOfDay');
  if (tod) tod.textContent = hour < 12 ? 'morning' : hour < 17 ? 'afternoon' : 'evening';
  const full = now.toLocaleDateString('en-IN', { weekday:'long', year:'numeric', month:'long', day:'numeric' });
  const hd = document.getElementById('headerDate');
  if (hd) hd.textContent = full;
  const sd = document.getElementById('sidebarDate');
  if (sd) sd.textContent = now.toLocaleDateString('en-IN', { month:'short', day:'numeric', year:'numeric' });
}

// ── STREAK ──
function getStreak() {
  let streak = 0;
  const d = new Date(); d.setHours(0,0,0,0);
  for (let i = 0; i < 365; i++) {
    const key  = 'tracker_' + d.toISOString().split('T')[0];
    const data = JSON.parse(localStorage.getItem(key) || '{}');
    const checks = data.checks || {};
    const done = Object.values(checks).filter(Boolean).length;
    if (done > 0) { streak++; d.setDate(d.getDate() - 1); } else break;
  }
  return streak;
}

function updateStreakUI() {
  const s = getStreak();
  ['streakCount','dashStreak','cStreak'].forEach(id => {
    const el = document.getElementById(id); if (el) el.textContent = s;
  });
}

// ── DASHBOARD ──
function refreshDashboard() {
  updateStreakUI();
  const journals = JSON.parse(localStorage.getItem('journals')  || '[]');
  const chapters = JSON.parse(localStorage.getItem('chapters')  || '[]');
  const today    = new Date(); today.setHours(0,0,0,0);
  const tKey     = 'tracker_' + today.toISOString().split('T')[0];
  const tData    = JSON.parse(localStorage.getItem(tKey) || '{}');
  const checks   = tData.checks || {};
  const done     = Object.values(checks).filter(Boolean).length;
  const cats     = JSON.parse(localStorage.getItem('tracker_categories') || 'null') || DEFAULT_CATEGORIES;
  const total    = cats.reduce((s,c) => s + c.tasks.length, 0);
  const streak   = getStreak();

  const set = (id, v) => { const el = document.getElementById(id); if (el) el.textContent = v; };
  set('dashTaskCount',    done + '/' + total);
  set('dashJournalCount', journals.length);
  set('dashBookCount',    chapters.length);
  set('cJournals',        journals.length);
  set('cChapters',        chapters.length);

  // HUD rings
  const taskPct   = total > 0 ? Math.round(done/total*100) : 0;
  const streakPct = Math.min(100, Math.round(streak/30*100));
  const bookPct   = Math.min(100, Math.round(chapters.length/12*100));

  animateRing('ringTasksCircle',  taskPct);
  animateRing('ringStreakCircle',  streakPct);
  animateRing('ringBookCircle',    bookPct);

  set('ringTasksVal',  taskPct + '%');
  set('ringStreakVal',  streak);
  set('ringBookVal',   bookPct + '%');

  // HUD bars
  animateBar('barJournals', Math.min(100, journals.length / 50 * 100));
  animateBar('barChapters', Math.min(100, chapters.length / 12 * 100));
  animateBar('barStreak',   Math.min(100, streak / 30 * 100));
  set('barJournalsNum', journals.length);
  set('barChaptersNum', chapters.length);
  set('barStreakNum',   streak + 'd');

  // award points for today's completed tasks
  const pointsKey = 'pts_' + today.toISOString().split('T')[0];
  if (done > 0 && !localStorage.getItem(pointsKey)) {
    localStorage.setItem(pointsKey, '1');
    addRewardPoints(done);
  }

  renderRewards();
}

function animateRing(id, pct) {
  const el = document.getElementById(id);
  if (!el) return;
  const circumference = 201;
  const offset = circumference - (pct / 100) * circumference;
  setTimeout(() => { el.style.strokeDashoffset = offset; }, 300);
}

function animateBar(id, pct) {
  const el = document.getElementById(id);
  if (!el) return;
  setTimeout(() => { el.style.width = Math.round(pct) + '%'; }, 400);
}

// ══════════════════════════════════════════
// ── EDITABLE DAILY TRACKER ──
// ══════════════════════════════════════════
const DEFAULT_CATEGORIES = [
  { id:'gym',     emoji:'💪', title:'Gym & Fitness',    tasks:['Workout (4x / week)','Drank 3L water','8 hours of sleep','JKD practice','Ate egg / nutrient food'] },
  { id:'career',  emoji:'🛠️', title:'Career & Engineering', tasks:['Studied RFIC fundamentals','Internship prep work','Practiced engineering concepts','Reviewed notes / textbooks'] },
  { id:'courses', emoji:'📚', title:'Courses & Learning', tasks:['Watched / read content','Video editing practice','English spoken practice','Read (toward 12 books/yr)'] },
  { id:'content', emoji:'🎬', title:'Content Creation',  tasks:['Worked on YouTube video','Created Instagram reel','Wrote book chapter (4/mo)','Scripted / planned content'] },
  { id:'growth',  emoji:'🌱', title:'Personal Growth',   tasks:['Avoided pull-back habits','Practiced gratitude','Made a meaningful connection','Did something uncomfortable'] },
];

let trackerDate = (() => { const d = new Date(); d.setHours(0,0,0,0); return d; })();

function getCategories() {
  const saved = localStorage.getItem('tracker_categories');
  return saved ? JSON.parse(saved) : JSON.parse(JSON.stringify(DEFAULT_CATEGORIES));
}

function saveCategories(cats) {
  localStorage.setItem('tracker_categories', JSON.stringify(cats));
}

function initTracker() {
  updateTrackerLabel();
  renderTrackerGrid();
}

function updateTrackerLabel() {
  const el = document.getElementById('trackerDateLabel');
  if (!el) return;
  const today = new Date(); today.setHours(0,0,0,0);
  el.textContent = trackerDate.getTime() === today.getTime() ? 'Today'
    : trackerDate.toLocaleDateString('en-IN', { weekday:'short', month:'short', day:'numeric' });
}

function changeTrackerDate(dir) {
  trackerDate.setDate(trackerDate.getDate() + dir);
  updateTrackerLabel();
  renderTrackerGrid();
}

function getTodayData() {
  const key = 'tracker_' + trackerDate.toISOString().split('T')[0];
  return JSON.parse(localStorage.getItem(key) || '{"checks":{},"note":""}');
}

function saveTodayData(data) {
  const key = 'tracker_' + trackerDate.toISOString().split('T')[0];
  localStorage.setItem(key, JSON.stringify(data));
  updateStreakUI();
  refreshDashboard();
}

function renderTrackerGrid() {
  const grid = document.getElementById('trackerGrid');
  if (!grid) return;
  const cats = getCategories();
  const data = getTodayData();

  grid.innerHTML = cats.map((cat, ci) => `
    <div class="card" id="cat-card-${ci}">
      <div class="tcard-head">
        <span>${cat.emoji} <span class="cat-title-editable" contenteditable="true" 
          onblur="saveCatTitle(${ci}, this.textContent)" 
          style="outline:none;cursor:text;">${cat.title}</span></span>
        <button class="add-task-btn" onclick="addTask(${ci})">+ Task</button>
      </div>
      <div class="check-list" id="checklist-${ci}">
        ${cat.tasks.map((task, ti) => {
          const key = `${ci}-${ti}`;
          const checked = data.checks && data.checks[key];
          return `
          <div class="check-row" id="row-${ci}-${ti}">
            <input type="checkbox" ${checked ? 'checked' : ''} onchange="toggleCheck(${ci},${ti},this.checked)"/>
            <span class="task-label" contenteditable="true" 
              onblur="saveTaskLabel(${ci},${ti},this.textContent)"
              style="outline:none;">${task}</span>
            <button class="task-del" onclick="deleteTask(${ci},${ti})" title="Remove task">✕</button>
          </div>`;
        }).join('')}
      </div>
    </div>
  `).join('') + `
    <div class="card span-full">
      <div class="tcard-head"><span>📝 Today's Note</span></div>
      <textarea id="trackerNote" class="note-area" 
        placeholder="What happened today? What did you learn?" 
        onchange="saveNote(this.value)">${data.note || ''}</textarea>
    </div>`;
}

function toggleCheck(ci, ti, checked) {
  const data = getTodayData();
  if (!data.checks) data.checks = {};
  data.checks[`${ci}-${ti}`] = checked;
  saveTodayData(data);
}

function saveNote(val) {
  const data = getTodayData();
  data.note = val;
  saveTodayData(data);
}

function saveTaskLabel(ci, ti, newText) {
  const cats = getCategories();
  if (cats[ci] && cats[ci].tasks[ti] !== undefined) {
    cats[ci].tasks[ti] = newText.trim() || cats[ci].tasks[ti];
    saveCategories(cats);
  }
}

function saveCatTitle(ci, newTitle) {
  const cats = getCategories();
  if (cats[ci]) { cats[ci].title = newTitle.trim() || cats[ci].title; saveCategories(cats); }
}

function addTask(ci) {
  const cats = getCategories();
  cats[ci].tasks.push('New task — click to edit');
  saveCategories(cats);
  renderTrackerGrid();
  showToast('Task added — click to rename');
}

function deleteTask(ci, ti) {
  const cats = getCategories();
  cats[ci].tasks.splice(ti, 1);
  saveCategories(cats);
  // also clean up check data
  const data = getTodayData();
  const newChecks = {};
  Object.keys(data.checks || {}).forEach(k => {
    const [c, t] = k.split('-').map(Number);
    if (c === ci && t === ti) return;
    const newT = c === ci && t > ti ? t - 1 : t;
    newChecks[`${c}-${newT}`] = data.checks[k];
  });
  data.checks = newChecks;
  saveTodayData(data);
  renderTrackerGrid();
}

// ══════════════════════════════════════════
// ── FINANCE ──
// ══════════════════════════════════════════

// Category colors for chart
const CAT_COLORS = {
  salary:       '#2563eb',
  freelance:    '#0284c7',
  groceries:    '#f59e0b',
  food:         '#d97706',
  shopping:     '#dc2626',
  bills:        '#7c3aed',
  transport:    '#059669',
  health:       '#10b981',
  education:    '#0891b2',
  entertainment:'#db2777',
  investment:   '#16a34a',
  other:        '#6b7280',
};

const CAT_LABELS = {
  salary:'Salary',freelance:'Freelance',groceries:'Groceries',food:'Food',
  shopping:'Shopping',bills:'Bills',transport:'Transport',health:'Health',
  education:'Education',entertainment:'Entertainment',investment:'Investment',other:'Other'
};

function loadFinance() {
  const month = document.getElementById('financeMonth')?.value || 'March';
  const key   = 'finance_' + month;
  const data  = JSON.parse(localStorage.getItem(key) || '{"transactions":[]}');
  const navi  = document.getElementById('naviSip');
  const gold  = document.getElementById('goldEtf');
  if (navi) navi.value = data.naviSip || '';
  if (gold) gold.value = data.goldEtf || '';
  renderTransactions(data.transactions || []);
  calcSummary(data);
  renderCategoryChart(data.transactions || []);
}

function saveFinance() {
  const month = document.getElementById('financeMonth')?.value || 'March';
  const key   = 'finance_' + month;
  const data  = JSON.parse(localStorage.getItem(key) || '{"transactions":[]}');
  data.naviSip = document.getElementById('naviSip')?.value || '';
  data.goldEtf = document.getElementById('goldEtf')?.value || '';
  localStorage.setItem(key, JSON.stringify(data));
  calcSummary(data);
}

function addTransaction() {
  const desc     = document.getElementById('txDesc')?.value.trim();
  const amount   = parseFloat(document.getElementById('txAmount')?.value);
  const type     = document.getElementById('txType')?.value;
  const category = document.getElementById('txCategory')?.value || 'other';
  if (!desc || !amount || isNaN(amount)) return;
  const month = document.getElementById('financeMonth')?.value || 'March';
  const key   = 'finance_' + month;
  const data  = JSON.parse(localStorage.getItem(key) || '{"transactions":[]}');
  data.transactions = data.transactions || [];
  data.transactions.unshift({ id:Date.now(), desc, amount, type, category, date:new Date().toLocaleDateString('en-IN') });
  localStorage.setItem(key, JSON.stringify(data));
  document.getElementById('txDesc').value = '';
  document.getElementById('txAmount').value = '';
  renderTransactions(data.transactions);
  calcSummary(data);
  renderCategoryChart(data.transactions);
}

function deleteTransaction(txId) {
  const month = document.getElementById('financeMonth')?.value || 'March';
  const key   = 'finance_' + month;
  const data  = JSON.parse(localStorage.getItem(key) || '{"transactions":[]}');
  data.transactions = (data.transactions || []).filter(t => t.id !== txId);
  localStorage.setItem(key, JSON.stringify(data));
  renderTransactions(data.transactions);
  calcSummary(data);
  renderCategoryChart(data.transactions);
}

function renderTransactions(txns) {
  const el = document.getElementById('transactionList');
  if (!el) return;
  if (!txns || txns.length === 0) {
    el.innerHTML = '<p style="font-size:11px;color:var(--text3);text-align:center;padding:10px 0;font-family:var(--font-body);">No transactions yet</p>';
    return;
  }
  el.innerHTML = txns.slice(0, 15).map(t => {
    const cat   = t.category || 'other';
    const color = CAT_COLORS[cat] || CAT_COLORS.other;
    const label = CAT_LABELS[cat] || cat;
    return `
    <div class="tx-item">
      <div class="tx-cat-dot" style="background:${color};box-shadow:0 0 6px ${color}55;"></div>
      <span class="tx-desc" title="${t.desc}">${t.desc}</span>
      <span class="tx-cat-label">${label}</span>
      <span class="${t.type === 'income' ? 'tx-amt-income' : 'tx-amt-expense'}">
        ${t.type === 'income' ? '+' : '−'}₹${Number(t.amount).toLocaleString('en-IN')}
      </span>
      <button class="tx-delete" onclick="deleteTransaction(${t.id})" title="Delete">✕</button>
    </div>`;
  }).join('');
}

function calcSummary(data) {
  const txns    = data.transactions || [];
  const income  = txns.filter(t => t.type === 'income').reduce((s,t) => s + Number(t.amount), 0);
  const expense = txns.filter(t => t.type === 'expense').reduce((s,t) => s + Number(t.amount), 0);
  const sip     = parseFloat(data.naviSip || 0) + parseFloat(data.goldEtf || 0);
  const savings = income - expense - sip;
  const fmt = v => Math.max(0, v).toLocaleString('en-IN');
  const set = (id, v) => { const el = document.getElementById(id); if (el) el.textContent = v; };
  set('totalIncome',   income.toLocaleString('en-IN'));
  set('totalExpenses', expense.toLocaleString('en-IN'));
  set('totalSavings',  fmt(savings));
  set('totalSip',      sip.toLocaleString('en-IN'));
}

let finChart = null;
let currentChartType = 'bar';

function renderCategoryChart(txns) {
  const canvas = document.getElementById('financeChart');
  if (!canvas || typeof Chart === 'undefined') return;
  if (finChart) { finChart.destroy(); finChart = null; }
  const ctx = canvas.getContext('2d');

  // aggregate by category
  const catTotals = {};
  txns.filter(t => t.type === 'expense').forEach(t => {
    const c = t.category || 'other';
    catTotals[c] = (catTotals[c] || 0) + Number(t.amount);
  });

  const labels = Object.keys(catTotals).map(c => CAT_LABELS[c] || c);
  const values = Object.values(catTotals);
  const colors = Object.keys(catTotals).map(c => CAT_COLORS[c] || CAT_COLORS.other);
  const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
  const textColor = isDark ? '#8a7a5a' : '#6b7280';
  const gridColor = isDark ? 'rgba(245,158,11,0.06)' : 'rgba(0,0,0,0.05)';

  // update legend
  const leg = document.getElementById('chartLegend');
  if (leg) {
    leg.innerHTML = Object.keys(catTotals).map(c => `
      <div class="legend-item">
        <div class="legend-dot" style="background:${CAT_COLORS[c]};box-shadow:0 0 6px ${CAT_COLORS[c]}66;"></div>
        ${CAT_LABELS[c] || c}
      </div>`).join('');
  }

  if (labels.length === 0) {
    ctx.clearRect(0,0,canvas.width,canvas.height);
    return;
  }

  if (currentChartType === 'pie') {
    finChart = new Chart(ctx, {
      type: 'doughnut',
      data: { labels, datasets: [{ data:values, backgroundColor:colors, borderColor:colors.map(c=>c+'44'), borderWidth:2, hoverOffset:8 }] },
      options: { responsive:true, maintainAspectRatio:false, plugins:{ legend:{display:false}, tooltip:{ callbacks:{ label:c=>` ₹${Number(c.raw).toLocaleString('en-IN')}` } } }, cutout:'58%' }
    });
    return;
  }

  const isLine = currentChartType === 'line';
  finChart = new Chart(ctx, {
    type: isLine ? 'line' : 'bar',
    data: {
      labels,
      datasets: [{
        label:'Expenses by Category',
        data: values,
        backgroundColor: isLine ? colors.map(c=>c+'33') : colors,
        borderColor: colors,
        borderWidth: 2,
        fill: isLine,
        tension: 0.4,
        pointRadius: isLine ? 5 : 0,
        pointHoverRadius: 7,
        pointBackgroundColor: colors,
      }]
    },
    options: {
      responsive:true, maintainAspectRatio:false,
      plugins:{ legend:{display:false}, tooltip:{ callbacks:{ label:c=>` ₹${Number(c.raw).toLocaleString('en-IN')}` } } },
      scales:{
        x:{ grid:{color:gridColor}, ticks:{font:{size:10,family:'Share Tech Mono'},color:textColor} },
        y:{ grid:{color:gridColor}, ticks:{font:{size:10,family:'Share Tech Mono'},color:textColor, callback:v=>'₹'+v.toLocaleString('en-IN')}, beginAtZero:true }
      }
    }
  });
}

function switchChart(type) {
  currentChartType = type;
  document.querySelectorAll('.chart-toggle').forEach(b => b.classList.remove('active'));
  document.getElementById('tog-' + type)?.classList.add('active');
  const month = document.getElementById('financeMonth')?.value || 'March';
  const data  = JSON.parse(localStorage.getItem('finance_' + month) || '{"transactions":[]}');
  renderCategoryChart(data.transactions || []);
}

// ── BUCKET LIST ──
let currentTab = 'hardware';

function switchTab(tab, btn) {
  currentTab = tab;
  document.querySelectorAll('.tab').forEach(b => b.classList.remove('active'));
  if (btn) btn.classList.add('active');
  renderBucket();
}

function renderBucket() {
  const all      = JSON.parse(localStorage.getItem('bucketlist') || '[]');
  const filtered = all.filter(i => i.category === currentTab);
  const el       = document.getElementById('bucketContent');
  if (!el) return;
  if (filtered.length === 0) {
    el.innerHTML = `<div class="empty-grid-msg">No items yet. Click <strong>+ Add Item</strong></div>`;
    return;
  }
  el.innerHTML = filtered.map(item => {
    const idx = all.indexOf(item);
    return `
    <div class="bucket-card ${item.done ? 'done' : ''}">
      <div class="bc-name"><span>${item.name}</span>${item.done ? '<span>✅</span>' : ''}</div>
      ${item.desc ? `<div class="bc-desc">${item.desc}</div>` : ''}
      ${item.link ? `<a class="bc-link" href="${item.link}" target="_blank" rel="noopener">🔗 ${item.link}</a>` : ''}
      <div style="display:flex;gap:7px;margin-top:6px;">
        <button class="bc-done-btn" onclick="toggleDone(${idx})">${item.done ? 'Undo' : 'Mark Done'}</button>
        <button class="bc-done-btn" style="color:var(--red);border-color:rgba(239,68,68,0.3);" onclick="deleteBucketItem(${idx})">Delete</button>
      </div>
    </div>`;
  }).join('');
}

function openBucketModal()  { document.getElementById('bucketModal').classList.add('open'); }
function closeBucketModal() {
  document.getElementById('bucketModal').classList.remove('open');
  ['bName','bDesc','bLink'].forEach(id => { const el=document.getElementById(id); if(el)el.value=''; });
}

function saveBucketItem() {
  const name = document.getElementById('bName')?.value.trim();
  if (!name) return;
  const all = JSON.parse(localStorage.getItem('bucketlist') || '[]');
  all.push({ name, desc:document.getElementById('bDesc')?.value||'', link:document.getElementById('bLink')?.value||'', category:document.getElementById('bCat')?.value||'hardware', done:false });
  localStorage.setItem('bucketlist', JSON.stringify(all));
  closeBucketModal(); renderBucket();
}

function toggleDone(idx) {
  const all = JSON.parse(localStorage.getItem('bucketlist') || '[]');
  if (all[idx]) all[idx].done = !all[idx].done;
  localStorage.setItem('bucketlist', JSON.stringify(all)); renderBucket();
}

function deleteBucketItem(idx) {
  if (!confirm('Delete this item?')) return;
  const all = JSON.parse(localStorage.getItem('bucketlist') || '[]');
  all.splice(idx, 1);
  localStorage.setItem('bucketlist', JSON.stringify(all)); renderBucket();
}

// ── JOURNAL ──
let activeJournalId = null;

function renderJournalList() {
  const all    = JSON.parse(localStorage.getItem('journals') || '[]');
  const search = document.getElementById('journalSearch')?.value.toLowerCase() || '';
  const el     = document.getElementById('journalList');
  if (!el) return;
  const filtered = all.filter(j => j.title.toLowerCase().includes(search) || j.content.toLowerCase().includes(search));
  if (filtered.length === 0) {
    el.innerHTML = '<p style="font-size:11px;color:var(--text3);padding:12px 4px;font-family:var(--font-body);">No entries yet</p>';
    return;
  }
  el.innerHTML = filtered.map(j => `
    <div class="entry-item ${activeJournalId===j.id?'active':''}" onclick="openJournal('${j.id}')">
      <div class="ei-title">${j.title||'Untitled'}</div>
      <div class="ei-date">${j.date}</div>
      <div class="ei-preview">${j.content.slice(0,70)}...</div>
    </div>`).join('');
}

function newJournal() {
  activeJournalId = 'j_' + Date.now();
  showEditor('journalWrite', 'journalEmpty');
  document.getElementById('journalTitle').value = '';
  document.getElementById('journalContent').value = '';
  document.getElementById('journalMeta').textContent = new Date().toLocaleDateString('en-IN',{weekday:'long',year:'numeric',month:'long',day:'numeric'});
}

function openJournal(id) {
  const all = JSON.parse(localStorage.getItem('journals') || '[]');
  const e   = all.find(j => j.id === id);
  if (!e) return;
  activeJournalId = id;
  showEditor('journalWrite','journalEmpty');
  document.getElementById('journalTitle').value   = e.title;
  document.getElementById('journalContent').value = e.content;
  document.getElementById('journalMeta').textContent = e.date;
  renderJournalList();
}

function showEditor(writeId, emptyId) {
  const empty = document.getElementById(emptyId);
  const write = document.getElementById(writeId);
  if (empty) empty.style.display = 'none';
  if (write) { write.style.display = 'flex'; write.style.flexDirection='column'; write.style.height='100%'; write.style.padding='24px 26px'; write.style.gap='11px'; }
}

function saveJournal() {
  const title   = document.getElementById('journalTitle')?.value.trim() || 'Untitled';
  const content = document.getElementById('journalContent')?.value || '';
  const all     = JSON.parse(localStorage.getItem('journals') || '[]');
  const idx     = all.findIndex(j => j.id === activeJournalId);
  const entry   = { id:activeJournalId, title, content, date:new Date().toLocaleDateString('en-IN',{weekday:'long',year:'numeric',month:'long',day:'numeric'}) };
  if (idx >= 0) all[idx]=entry; else all.unshift(entry);
  localStorage.setItem('journals', JSON.stringify(all));
  renderJournalList(); refreshDashboard(); showToast('Entry saved ✓');
}

function deleteJournal() {
  if (!activeJournalId || !confirm('Delete this entry?')) return;
  const all = JSON.parse(localStorage.getItem('journals') || '[]');
  localStorage.setItem('journals', JSON.stringify(all.filter(j=>j.id!==activeJournalId)));
  activeJournalId = null;
  const e=document.getElementById('journalEmpty'), w=document.getElementById('journalWrite');
  if (e) e.style.display='flex'; if (w) w.style.display='none';
  renderJournalList(); refreshDashboard();
}

// ── BOOK ──
let activeChapterId = null;

function renderChapterList() {
  const all = JSON.parse(localStorage.getItem('chapters') || '[]');
  const el  = document.getElementById('chapterList');
  if (!el) return;
  el.innerHTML = all.map((c,i) => `
    <div class="chapter-item ${activeChapterId===c.id?'active':''}" onclick="openChapter('${c.id}')">
      <div class="ch-num">Chapter ${i+1}</div>
      <div>${c.title||'Untitled'}</div>
    </div>`).join('');
  const total = all.reduce((s,c) => s + (c.content||'').split(/\s+/).filter(Boolean).length, 0);
  const cc=document.getElementById('chapterCount'), wc=document.getElementById('wordCount');
  if (cc) cc.textContent = all.length;
  if (wc) wc.textContent = total.toLocaleString('en-IN');
}

function newChapter() {
  activeChapterId = 'c_' + Date.now();
  showEditor('bookWrite','bookEmpty');
  document.getElementById('chapterTitle').value = '';
  document.getElementById('chapterContent').value = '';
  const all = JSON.parse(localStorage.getItem('chapters') || '[]');
  document.getElementById('chapterMeta').textContent = `Chapter ${all.length+1}  ·  ${new Date().toLocaleDateString('en-IN')}`;
}

function openChapter(id) {
  const all = JSON.parse(localStorage.getItem('chapters') || '[]');
  const ch  = all.find(c=>c.id===id);
  if (!ch) return;
  activeChapterId = id;
  showEditor('bookWrite','bookEmpty');
  document.getElementById('chapterTitle').value   = ch.title;
  document.getElementById('chapterContent').value = ch.content;
  const idx = all.findIndex(c=>c.id===id);
  const words = (ch.content||'').split(/\s+/).filter(Boolean).length;
  document.getElementById('chapterMeta').textContent = `Chapter ${idx+1}  ·  ${ch.date}  ·  ${words} words`;
  renderChapterList();
}

function saveChapter() {
  const title   = document.getElementById('chapterTitle')?.value.trim() || 'Untitled';
  const content = document.getElementById('chapterContent')?.value || '';
  const all     = JSON.parse(localStorage.getItem('chapters') || '[]');
  const idx     = all.findIndex(c=>c.id===activeChapterId);
  const entry   = { id:activeChapterId, title, content, date:new Date().toLocaleDateString('en-IN') };
  if (idx>=0) all[idx]=entry; else all.push(entry);
  localStorage.setItem('chapters', JSON.stringify(all));
  renderChapterList(); refreshDashboard(); showToast('Chapter saved ✓');
}

function deleteChapter() {
  if (!activeChapterId || !confirm('Delete this chapter?')) return;
  const all = JSON.parse(localStorage.getItem('chapters') || '[]');
  localStorage.setItem('chapters', JSON.stringify(all.filter(c=>c.id!==activeChapterId)));
  activeChapterId = null;
  const e=document.getElementById('bookEmpty'), w=document.getElementById('bookWrite');
  if (e) e.style.display='flex'; if (w) w.style.display='none';
  renderChapterList(); refreshDashboard();
}

function liveWordCount() {
  const text  = document.getElementById('chapterContent')?.value || '';
  const words = text.split(/\s+/).filter(Boolean).length;
  const meta  = document.getElementById('chapterMeta');
  if (meta) meta.textContent = meta.textContent.replace(/·\s*\d+ words.*$/, '').trimEnd() + `  ·  ${words} words`;
}

// ── DOCUMENTS VAULT ──
const DOC_TYPE_ICONS = { pdf:'📄',image:'🖼️',link:'🔗',note:'📝',certificate:'🏅',resume:'📋',other:'📁' };
let currentFolderId = null;

function renderDocs() {
  const allItems   = JSON.parse(localStorage.getItem('vault_items')   || '[]');
  const allFolders = JSON.parse(localStorage.getItem('vault_folders') || '[]');
  const search     = document.getElementById('docsSearch')?.value.toLowerCase() || '';
  const el         = document.getElementById('docsGrid');
  if (!el) return;

  let foldersToShow, docsToShow;
  if (search) {
    docsToShow    = allItems.filter(d => d.name.toLowerCase().includes(search) || (d.desc||'').toLowerCase().includes(search));
    foldersToShow = [];
  } else {
    foldersToShow = allFolders.filter(f => f.parentId === currentFolderId);
    docsToShow    = allItems.filter(d => d.folderId === currentFolderId);
  }

  if (foldersToShow.length === 0 && docsToShow.length === 0) {
    el.innerHTML = `<div class="docs-empty">📂 ${search?'No results found.':'This vault is empty.'}<br><small style="opacity:0.5">Use + Add File to store documents</small></div>`;
    return;
  }

  const folderHTML = foldersToShow.map(f => {
    const count = allItems.filter(d=>d.folderId===f.id).length;
    return `
    <div class="doc-folder" ondblclick="openFolder('${f.id}')">
      <button class="doc-delete-btn" onclick="event.stopPropagation();deleteFolder('${f.id}')">✕</button>
      <span class="folder-icon">📂</span>
      <div class="folder-name">${f.name}</div>
      <div class="folder-count">${count} file${count!==1?'s':''} · double-click to open</div>
    </div>`;
  }).join('');

  const docsHTML = docsToShow.map(d => {
    const icon = DOC_TYPE_ICONS[d.type] || '📄';
    return `
    <div class="doc-card" onclick="viewDoc('${d.id}')">
      <button class="doc-delete-btn" onclick="event.stopPropagation();deleteDoc('${d.id}')">✕</button>
      <span class="doc-type-icon">${icon}</span>
      <div class="doc-name">${d.name}</div>
      ${d.desc?`<div class="doc-desc">${d.desc}</div>`:''}
      <span class="doc-cat">${d.category}</span>
    </div>`;
  }).join('');

  el.innerHTML = folderHTML + docsHTML;
}

function openFolder(id) {
  const folders = JSON.parse(localStorage.getItem('vault_folders') || '[]');
  const folder  = folders.find(f=>f.id===id);
  if (!folder) return;
  currentFolderId = id;
  const bc = document.getElementById('docsBreadcrumb');
  if (bc) bc.innerHTML = `<span class="bc-item" onclick="navToRoot()">🏠 My Vault</span><span class="bc-sep">›</span><span class="bc-item active">${folder.name}</span>`;
  renderDocs();
}

function navToRoot() {
  currentFolderId = null;
  const bc = document.getElementById('docsBreadcrumb');
  if (bc) bc.innerHTML = `<span class="bc-item active" onclick="navToRoot()">🏠 My Vault</span>`;
  renderDocs();
}

function openFolderModal()  { document.getElementById('folderModal').classList.add('open'); setTimeout(()=>document.getElementById('folderName')?.focus(),60); }
function closeFolderModal() { document.getElementById('folderModal').classList.remove('open'); document.getElementById('folderName').value=''; }

function saveFolder() {
  const name = document.getElementById('folderName')?.value.trim();
  if (!name) return;
  const folders = JSON.parse(localStorage.getItem('vault_folders') || '[]');
  folders.push({ id:'f_'+Date.now(), name, parentId:currentFolderId });
  localStorage.setItem('vault_folders', JSON.stringify(folders));
  closeFolderModal(); renderDocs(); showToast('Folder created ✓');
}

function deleteFolder(id) {
  if (!confirm('Delete this folder and all its files?')) return;
  const folders = JSON.parse(localStorage.getItem('vault_folders') || '[]');
  const items   = JSON.parse(localStorage.getItem('vault_items')   || '[]');
  localStorage.setItem('vault_folders', JSON.stringify(folders.filter(f=>f.id!==id)));
  localStorage.setItem('vault_items',   JSON.stringify(items.filter(d=>d.folderId!==id)));
  renderDocs();
}

function openDocModal()  { document.getElementById('docModal').classList.add('open'); setTimeout(()=>document.getElementById('docName')?.focus(),60); }
function closeDocModal() {
  document.getElementById('docModal').classList.remove('open');
  ['docName','docDesc','docLink'].forEach(id=>{const el=document.getElementById(id);if(el)el.value='';});
}

function saveDoc() {
  const name = document.getElementById('docName')?.value.trim();
  if (!name) { showToast('Please enter a file name'); return; }
  const items = JSON.parse(localStorage.getItem('vault_items') || '[]');
  items.unshift({
    id:'d_'+Date.now(), name,
    desc:     document.getElementById('docDesc')?.value     || '',
    link:     document.getElementById('docLink')?.value     || '',
    type:     document.getElementById('docType')?.value     || 'other',
    category: document.getElementById('docCategory')?.value || 'education',
    folderId: currentFolderId,
    added:    new Date().toLocaleDateString('en-IN')
  });
  localStorage.setItem('vault_items', JSON.stringify(items));
  closeDocModal(); renderDocs(); showToast('Document saved ✓');
}

function viewDoc(id) {
  const items = JSON.parse(localStorage.getItem('vault_items') || '[]');
  const doc   = items.find(d=>d.id===id);
  if (!doc) return;
  const icon = DOC_TYPE_ICONS[doc.type] || '📄';
  document.getElementById('dvTitle').textContent = icon + ' ' + doc.name;
  document.getElementById('dvBody').innerHTML = `
    <div class="dv-row"><span class="dv-label">Category</span><span class="dv-val">${doc.category}</span></div>
    <div class="dv-row"><span class="dv-label">Type</span><span class="dv-val">${doc.type}</span></div>
    <div class="dv-row"><span class="dv-label">Added</span><span class="dv-val">${doc.added}</span></div>
    ${doc.desc?`<div class="dv-row"><span class="dv-label">Notes</span><span class="dv-val">${doc.desc}</span></div>`:''}
    ${doc.link?`<div class="dv-row"><span class="dv-label">Link</span><span class="dv-val" style="color:var(--accent);word-break:break-all;">${doc.link}</span></div>`:''}`;
  const openBtn = document.getElementById('dvOpenLink');
  if (doc.link) { openBtn.href=doc.link; openBtn.style.display='inline-flex'; } else openBtn.style.display='none';
  document.getElementById('dvDelete').onclick = () => { if(confirm('Delete this document?')){deleteDoc(id);closeDocView();} };
  document.getElementById('docViewModal').classList.add('open');
}

function closeDocView() { document.getElementById('docViewModal').classList.remove('open'); }

function deleteDoc(id) {
  const items = JSON.parse(localStorage.getItem('vault_items') || '[]');
  localStorage.setItem('vault_items', JSON.stringify(items.filter(d=>d.id!==id)));
  renderDocs();
}

// ── COSMOS ──
const QUOTES = [
  'Rid of all pull-back habits.',
  'Build the engineer from fundamentals.',
  'Write the book. Publish the story.',
  '4x gym. 3L water. 8 hrs sleep.',
  'SIP every month. Gold every month.',
  '1 reel per week. Show up.',
  'Learn JKD. Master the discipline.',
  'Read 12 books. Live 12 months fully.',
  'The Experience is being written.',
  'RFIC Engineer in the making.',
];

function initCosmos() {
  const canvas = document.getElementById('cosmosCanvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  canvas.width  = window.innerWidth;
  canvas.height = window.innerHeight;

  const stars = Array.from({length:250}, ()=>({ x:Math.random()*canvas.width, y:Math.random()*canvas.height, r:Math.random()*1.4+0.2, speed:Math.random()*0.3+0.05, tw:Math.random()*Math.PI*2, op:Math.random()*0.7+0.2 }));
  const orbs  = [
    {x:canvas.width*0.2, y:canvas.height*0.3, r:140, color:'rgba(245,158,11,', dx:0.3,  dy:0.2},
    {x:canvas.width*0.8, y:canvas.height*0.6, r:110, color:'rgba(217,119,6,',  dx:-0.2, dy:0.25},
    {x:canvas.width*0.5, y:canvas.height*0.8, r:90,  color:'rgba(251,191,36,', dx:0.15, dy:-0.2},
  ];

  let qi=0;
  const qEl = document.getElementById('cosmosQuote');
  function nextQ() {
    if (!qEl) return;
    qEl.style.opacity='0';
    setTimeout(()=>{ qEl.textContent='> '+QUOTES[qi%QUOTES.length]; qEl.style.opacity='1'; qi++; },500);
  }
  nextQ();
  const qTimer = setInterval(nextQ, 4200);

  let frame;
  function draw() {
    ctx.clearRect(0,0,canvas.width,canvas.height);
    orbs.forEach(o=>{
      const g=ctx.createRadialGradient(o.x,o.y,0,o.x,o.y,o.r);
      g.addColorStop(0,o.color+'0.12)'); g.addColorStop(1,o.color+'0)');
      ctx.beginPath(); ctx.arc(o.x,o.y,o.r,0,Math.PI*2); ctx.fillStyle=g; ctx.fill();
      o.x+=o.dx; o.y+=o.dy;
      if(o.x<-o.r||o.x>canvas.width+o.r)o.dx*=-1;
      if(o.y<-o.r||o.y>canvas.height+o.r)o.dy*=-1;
    });
    stars.forEach(s=>{
      s.tw+=0.012;
      const op=s.op*(0.6+0.4*Math.sin(s.tw));
      ctx.beginPath(); ctx.arc(s.x,s.y,s.r,0,Math.PI*2);
      ctx.fillStyle=`rgba(245,158,11,${op})`; ctx.fill();
      s.y+=s.speed;
      if(s.y>canvas.height){s.y=0;s.x=Math.random()*canvas.width;}
    });
    frame=requestAnimationFrame(draw);
  }
  draw();
  window._cleanupCosmos=()=>{ cancelAnimationFrame(frame); clearInterval(qTimer); };
  refreshDashboard();
}

// ── CURSOR (dark mode) ──
function initCursor() {
  const cursor=document.getElementById('cursor');
  const ring  =document.getElementById('cursor-ring');
  if(!cursor||!ring) return;
  let rx=0,ry=0,cx=0,cy=0;
  document.addEventListener('mousemove', e=>{ cx=e.clientX; cy=e.clientY; cursor.style.left=cx+'px'; cursor.style.top=cy+'px'; });
  function animRing(){ rx+=(cx-rx)*0.12; ry+=(cy-ry)*0.12; ring.style.left=rx+'px'; ring.style.top=ry+'px'; requestAnimationFrame(animRing); }
  animRing();
}

// ── PARTICLES ──
let particleFrame = null;
function stopParticles() { if(particleFrame){cancelAnimationFrame(particleFrame);particleFrame=null;} const c=document.getElementById('particleCanvas'); if(c){const ctx=c.getContext('2d');ctx.clearRect(0,0,c.width,c.height);} }

function initParticles() {
  stopParticles();
  const canvas=document.getElementById('particleCanvas');
  if(!canvas) return;
  const ctx=canvas.getContext('2d');
  canvas.width=window.innerWidth; canvas.height=window.innerHeight;
  window.addEventListener('resize',()=>{canvas.width=window.innerWidth;canvas.height=window.innerHeight;});
  const pts=Array.from({length:70},()=>({ x:Math.random()*canvas.width, y:Math.random()*canvas.height, vx:(Math.random()-0.5)*0.4, vy:(Math.random()-0.5)*0.4, r:Math.random()*1.4+0.4, op:Math.random()*0.4+0.1 }));
  function draw(){
    ctx.clearRect(0,0,canvas.width,canvas.height);
    pts.forEach(p=>{
      p.x+=p.vx; p.y+=p.vy;
      if(p.x<0||p.x>canvas.width)p.vx*=-1;
      if(p.y<0||p.y>canvas.height)p.vy*=-1;
      ctx.beginPath(); ctx.arc(p.x,p.y,p.r,0,Math.PI*2); ctx.fillStyle=`rgba(245,158,11,${p.op})`; ctx.fill();
    });
    for(let i=0;i<pts.length;i++) for(let j=i+1;j<pts.length;j++){
      const dx=pts[i].x-pts[j].x, dy=pts[i].y-pts[j].y, dist=Math.sqrt(dx*dx+dy*dy);
      if(dist<110){ ctx.beginPath(); ctx.moveTo(pts[i].x,pts[i].y); ctx.lineTo(pts[j].x,pts[j].y); ctx.strokeStyle=`rgba(245,158,11,${0.07*(1-dist/110)})`; ctx.lineWidth=0.5; ctx.stroke(); }
    }
    particleFrame=requestAnimationFrame(draw);
  }
  draw();
}

// ── SIDEBAR AUTO-HIDE ──
function initSidebar() {
  const sb=document.getElementById('sidebar');
  if(!sb) return;
  document.addEventListener('mousemove', e=>{
    if(sb.classList.contains('pinned')) return;
    if(e.clientX<10)       sb.classList.add('open');
    else if(e.clientX>270) sb.classList.remove('open');
  });
}

function toggleSidebarPin() {
  const sb=document.getElementById('sidebar');
  const btn=document.getElementById('sidebarPin');
  const pinned=sb.classList.toggle('pinned');
  btn?.classList.toggle('pinned', pinned);
  localStorage.setItem('mnvn_pinned', pinned);
}

function initSidebarPin() {
  if(localStorage.getItem('mnvn_pinned')==='true'){
    document.getElementById('sidebar')?.classList.add('pinned');
    document.getElementById('sidebarPin')?.classList.add('pinned');
  }
}

// ── BOOT SEQUENCE ──
function bootSequence() {
  const overlay=document.createElement('div');
  overlay.style.cssText='position:fixed;inset:0;background:#020304;z-index:99999;display:flex;flex-direction:column;align-items:center;justify-content:center;font-family:Share Tech Mono,monospace;color:#f59e0b;transition:opacity 0.6s ease;';
  const lines=['> MNVN OS 2026 INITIALIZING...','> LOADING PERSONAL DASHBOARD...','> VISION MATRIX: CONNECTED','> AMBER PROTOCOL: ACTIVE','> ALL SYSTEMS NOMINAL ■'];
  let i=0;
  const pre=document.createElement('pre');
  pre.style.cssText='font-size:13px;letter-spacing:0.12em;line-height:2.1;text-shadow:0 0 10px rgba(245,158,11,0.5);';
  overlay.appendChild(pre); document.body.appendChild(overlay);
  const iv=setInterval(()=>{
    if(i<lines.length){ pre.textContent+=(i===0?'':'\n')+lines[i]; i++; }
    else { clearInterval(iv); setTimeout(()=>{ overlay.style.opacity='0'; setTimeout(()=>overlay.remove(),600); },500); }
  },180);
}

// ── TOAST ──
function showToast(msg) {
  let t=document.getElementById('toast');
  if(!t){ t=document.createElement('div'); t.id='toast'; document.body.appendChild(t); }
  t.textContent=msg; t.style.opacity='1'; t.style.transform='translateY(0)';
  setTimeout(()=>{ t.style.opacity='0'; t.style.transform='translateY(8px)'; },2200);
}

// ── INIT ──
document.addEventListener('DOMContentLoaded', ()=>{
  initTheme();
  initCursor();
  const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
  if (isDark) initParticles();

  const firstVisit = !localStorage.getItem('mnvn_booted');
  if (firstVisit && isDark) { bootSequence(); localStorage.setItem('mnvn_booted','1'); }

  runLiveClock();
  initDateTime();
  initSidebarPin();
  initSidebar();
  setInterval(initDateTime, 60000);

  // quotes
  currentQuoteIdx = Math.floor(Math.random() * ALL_QUOTES.length);
  renderQuotes();
  startQuoteRotation();

  const months=['January','February','March','April','May','June','July','August','September','October','November','December'];
  const sel=document.getElementById('financeMonth');
  if(sel) sel.value=months[new Date().getMonth()];

  ['bucketModal','docModal','folderModal','docViewModal'].forEach(id=>{
    document.getElementById(id)?.addEventListener('click',function(e){ if(e.target===this) this.classList.remove('open'); });
  });
  document.getElementById('folderName')?.addEventListener('keydown', e=>{ if(e.key==='Enter') saveFolder(); });

  showPage('dashboard');
});
