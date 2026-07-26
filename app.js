const tasks = [...document.querySelectorAll('[data-task]')];
const clock = document.querySelector('#live-clock');
const dateLabel = document.querySelector('#live-date');
const progressBar = document.querySelector('#progress-bar');
const progressNumber = document.querySelector('#progress-number');
const status = document.querySelector('#status-message');

function todayKey() { return new Date().toISOString().slice(0, 10); }
function storageKey() { return `daily-discipline-${todayKey()}`; }
function loadTasks() { return JSON.parse(localStorage.getItem(storageKey()) || '{}'); }
function saveTasks() { const done = Object.fromEntries(tasks.map(t => [t.dataset.task, t.checked])); localStorage.setItem(storageKey(), JSON.stringify(done)); }
function updateProgress() {
  const done = tasks.filter(task => task.checked).length;
  const percentage = Math.round((done / tasks.length) * 100);
  progressBar.style.width = `${percentage}%`;
  progressNumber.textContent = `${percentage}%`;
  status.textContent = percentage === 100 ? 'Day completed. Excellent work.' : done ? `${done} of ${tasks.length} tasks completed.` : 'Start with one task.';
}
function restoreTasks() { const saved = loadTasks(); tasks.forEach(task => { task.checked = Boolean(saved[task.dataset.task]); }); updateProgress(); }
function updateTime() {
  const now = new Date();
  clock.textContent = now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' });
  dateLabel.textContent = now.toLocaleDateString([], { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' });
}
tasks.forEach(task => task.addEventListener('change', () => { saveTasks(); updateProgress(); }));
document.querySelector('#reset-button').addEventListener('click', () => { localStorage.removeItem(storageKey()); restoreTasks(); });
restoreTasks(); updateTime(); setInterval(updateTime, 1000);
