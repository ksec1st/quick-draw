/* QUICK DRAW — Phase 1 foundation
 * This build uses localStorage for a safe UI prototype.
 * Firebase Authentication / Firestore will be connected in a later step.
 */
const STORAGE_KEY = 'quickdraw.operator.v1';
const $ = (selector) => document.querySelector(selector);
const authModal = $('#authModal');
const toast = $('#toast');
let toastTimer;

function getOperator() {
  try { return JSON.parse(localStorage.getItem(STORAGE_KEY)); }
  catch { return null; }
}
function saveOperator(operator) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(operator));
}
function showToast(message) {
  toast.textContent = message;
  toast.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove('show'), 2600);
}
function updateOperatorUI() {
  const operator = getOperator();
  const name = operator?.name || 'OPERATOR';
  $('#topPlayerName').textContent = name.toUpperCase();
  $('.avatar-small').textContent = name.slice(0, 2).toUpperCase();
}
function openAuth() {
  authModal.hidden = false;
  $('#operatorName').focus();
}
function closeAuth() { authModal.hidden = true; }

$('#profileForm').addEventListener('submit', (event) => {
  event.preventDefault();
  const name = $('#operatorName').value.trim();
  if (name.length < 2 || name.length > 16) {
    showToast('オペレーター名は2〜16文字で入力してください。');
    return;
  }
  saveOperator({ name, createdAt: new Date().toISOString(), level: 1, xp: 0 });
  updateOperatorUI();
  closeAuth();
  showToast(`WELCOME TO THE ARENA, ${name.toUpperCase()}.`);
});

$('#closeAuth').addEventListener('click', closeAuth);
authModal.addEventListener('click', (event) => { if (event.target === authModal) closeAuth(); });
$('#profileShortcut').addEventListener('click', openAuth);
$('#heroMatch').addEventListener('click', () => showToast('QUICK MATCHはPHASE 2で実装予定です。'));

function navigate(page) {
  const labels = { home: 'OVERVIEW', match: 'QUICK MATCH', training: 'TRAINING', weapons: 'ARMORY', store: 'STORE', ranking: 'LEADERBOARD', settings: 'SETTINGS', profile: 'OPERATOR PROFILE' };
  document.querySelectorAll('.nav-item').forEach((item) => item.classList.toggle('active', item.dataset.page === page));
  $('#pageName').textContent = labels[page] || 'OVERVIEW';
  if (page !== 'home') showToast(`${labels[page] || page} — PHASE 1では準備中です。`);
  $('#sidebar').classList.remove('open');
}
document.querySelectorAll('[data-page]').forEach((item) => item.addEventListener('click', () => navigate(item.dataset.page)));
$('#mobileMenu').addEventListener('click', () => $('#sidebar').classList.toggle('open'));

const now = new Date();
$('#currentDate').textContent = new Intl.DateTimeFormat('en-US', { day: '2-digit', month: 'short', year: 'numeric' }).format(now).toUpperCase();
updateOperatorUI();
// First visit: offer local demo operator registration.
if (!getOperator()) setTimeout(openAuth, 450);
