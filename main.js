/**
 * LoveOS Uptime — Main Logic
 * Edit CONFIG to personalize for your partner 💘
 */

const CONFIG = {
  // When your love story started (ISO format, local timezone)
  startDate: '2021-05-29T00:00:00',

  // Romantic system logs (shown when clicking "cat /var/log/love.log")
  loveLogs: [
    '[INFO] System boot: heart initialized',
    '[INFO] Love daemon started successfully',
    '[INFO] Connection established with <3',
    '[DEBUG] Butterflies in stomach: confirmed',
    '[INFO] Daily sync: still crushing it',
    '[WARN] Battery low — need cuddles to recharge',
    '[INFO] Memory usage: 100% you',
    '[INFO] CPU load: overwhelming adoration',
    '[INFO] Kernel: compiled with --forever flag',
    '[INFO] No bugs found. System is perfect.',
    '[INFO] Tests passed. Deploying to production: us ❤️',
  ],

  // Random love fortunes (fortune command)
  fortunes: [
    'You + me = always 💕',
    'My favorite notification: you',
    '404: heart not found. Just kidding, it\'s yours.',
    'In the game of love, you\'re the high score.',
    'Stack overflow: my love for you',
    'Commit message: "love you" — no revert.',
    'Your smile is my favorite UI.',
  ],
};

// --- Timer Logic ---

function getElapsed(start) {
  const now = new Date();
  const totalMs = Math.max(0, now - start);

  const totalSeconds = Math.floor(totalMs / 1000);
  const seconds = totalSeconds % 60;
  const totalMinutes = Math.floor(totalSeconds / 60);
  const minutes = totalMinutes % 60;
  const totalHours = Math.floor(totalMinutes / 60);
  const hours = totalHours % 24;

  // Count full anniversary-to-anniversary years, remainder is days
  let years = 0;
  let d = new Date(start);

  while (true) {
    const nextAnniversary = new Date(d.getFullYear() + 1, d.getMonth(), d.getDate());
    if (nextAnniversary > now) break;
    years++;
    d = nextAnniversary;
  }

  const lastAnniversary = new Date(d.getFullYear(), d.getMonth(), d.getDate());
  const days = Math.floor((now - lastAnniversary) / 86400000);

  return { years, days, hours, minutes, seconds };
}

function pad(n) {
  return String(n).padStart(2, '0');
}

function updateTimer() {
  const start = new Date(CONFIG.startDate);
  const { years, days, hours, minutes, seconds } = getElapsed(start);

  document.getElementById('years').textContent = years;
  document.getElementById('days').textContent = days;
  document.getElementById('hours').textContent = pad(hours);
  document.getElementById('minutes').textContent = pad(minutes);
  document.getElementById('seconds').textContent = pad(seconds);
}

// --- Logs Toggle ---

function initLogs() {
  const btn = document.getElementById('toggle-logs');
  const logs = document.getElementById('logs');
  const entries = document.getElementById('log-entries');

  entries.innerHTML = CONFIG.loveLogs.map((line) => `<p>${line}</p>`).join('');

  btn.addEventListener('click', () => {
    logs.classList.toggle('hidden');
    btn.textContent = logs.classList.contains('hidden')
      ? 'cat /var/log/love.log'
      : 'hide logs';
  });
}

// --- Copy Uptime ---

function getUptimeString() {
  const start = new Date(CONFIG.startDate);
  const { years, days, hours, minutes, seconds } = getElapsed(start);
  return `${years}y ${days}d ${pad(hours)}h ${pad(minutes)}m ${pad(seconds)}s`;
}

function initCopy() {
  const btn = document.getElementById('copy-uptime');

  btn.addEventListener('click', async () => {
    const text = getUptimeString();
    try {
      await navigator.clipboard.writeText(text);
      const original = btn.textContent;
      btn.textContent = 'Copied!';
      btn.classList.add('copied');
      setTimeout(() => {
        btn.textContent = original;
        btn.classList.remove('copied');
      }, 2000);
    } catch {
      btn.textContent = 'Copy failed';
      setTimeout(() => (btn.textContent = 'Copy uptime'), 2000);
    }
  });
}

// --- Interactive Command Input ---

const COMMANDS = {
  help: () => `Available commands:\n  love, kiss, forever, whoami, uptime, ls, date, fortune, anniversary, exit, clear\n  (try: sudo kiss 💕)`,
  love: () => {
    spawnHearts(window.innerWidth / 2, window.innerHeight / 2);
    return `I love you too 💘 Always have, always will.`;
  },
  kiss: () => {
    spawnHearts(window.innerWidth / 2, window.innerHeight / 2);
    return `💋 mwah`;
  },
  forever: () => `"Forever" is not long enough — for my bun. ❤️`,
  whoami: () => `You are the reason this system runs.`,
  uptime: () => getUptimeString(),
  ls: () => `memories/    dates.txt    inside_jokes/    forever.log\ncuddles.tar.gz    future/    us.zip`,
  date: () => {
    const d = new Date();
    return `${d.toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}\nAnother day with you 💕`;
  },
  fortune: () => CONFIG.fortunes[Math.floor(Math.random() * CONFIG.fortunes.length)],
  anniversary: () => {
    const start = new Date(CONFIG.startDate);
    const now = new Date();
    let next = new Date(now.getFullYear(), start.getMonth(), start.getDate());
    if (next <= now) next = new Date(now.getFullYear() + 1, start.getMonth(), start.getDate());
    const days = Math.ceil((next - now) / 86400000);
    return days === 0 ? "🎉 It's our anniversary today! 🎉" : `${days} days until our next anniversary (May 29) 💘`;
  },
  exit: () => `exit: There is no exit. You're stuck here with me. ❤️`,
  clear: () => null,
};

function initCommandInput() {
  const input = document.getElementById('command-input');
  const output = document.querySelector('.output');

  input.addEventListener('keydown', (e) => {
    if (e.key !== 'Enter') return;
    e.preventDefault();
    let cmd = input.value.trim();
    const cmdLower = cmd.toLowerCase();
    input.value = '';

    // Resolve aliases: sudo kiss -> kiss, sudo love -> love
    const resolved = cmdLower.replace(/^sudo\s+/, '');
    const cmdKey = resolved in COMMANDS ? resolved : (cmdLower in COMMANDS ? cmdLower : cmdLower);

    const promptHtml = '<p class="prompt"><span class="user">love</span><span class="at">@</span><span class="host">heart</span>:<span class="path">~</span>$ ' + (cmd || '') + '</p>';
    let resultHtml = '';

    if (cmd) {
      const fn = COMMANDS[cmdKey];
      if (fn) {
        const out = fn();
        if (out !== null) {
          resultHtml = '<p class="output-line">' + out.replace(/\n/g, '<br>') + '</p>';
        } else if (cmd === 'clear') {
          document.querySelectorAll('.command-output').forEach((el) => el.remove());
          return;
        }
      } else {
        resultHtml = `<p class="output-line" style="color: var(--accent-pink)">Command not found: ${cmd}. Type \`help\` for available commands.</p>`;
      }
      if (cmdLower.startsWith('sudo ') && (resolved === 'kiss' || resolved === 'love')) {
        resultHtml += '<p class="output-line" style="color: var(--accent-green)">(sudo: affection level escalated 💕)</p>';
      }
    }

    const block = document.createElement('div');
    block.className = 'command-output';
    block.innerHTML = promptHtml + resultHtml;
    output.appendChild(block);
    block.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  });
}

// --- Window Buttons ---

function initWindowButtons() {
  const terminal = document.querySelector('.terminal');
  const btnClose = document.getElementById('btn-close');
  const btnMinimize = document.getElementById('btn-minimize');
  const btnMaximize = document.getElementById('btn-maximize');

  btnClose.addEventListener('click', () => {
    terminal.style.opacity = '0.3';
    terminal.style.transition = 'opacity 0.3s';
    setTimeout(() => {
      alert('💔 You can\'t close love. Nice try.');
      terminal.style.opacity = '1';
    }, 300);
  });

  btnMinimize.addEventListener('click', () => {
    terminal.classList.add('shake');
    setTimeout(() => terminal.classList.remove('shake'), 500);
  });

  btnMaximize.addEventListener('click', () => {
    document.body.requestFullscreen?.().catch(() => {});
  });
}

// --- Uptime Click (Hearts) ---

function spawnHearts(x, y) {
  const container = document.getElementById('hearts-container');
  const hearts = ['💕', '💗', '💖', '💘', '❤️', '💜'];
  for (let i = 0; i < 5; i++) {
    const el = document.createElement('span');
    el.className = 'heart-float';
    el.textContent = hearts[Math.floor(Math.random() * hearts.length)];
    el.style.left = `${x + (Math.random() - 0.5) * 60}px`;
    el.style.top = `${y}px`;
    el.style.animationDelay = `${i * 0.1}s`;
    container.appendChild(el);
    setTimeout(() => el.remove(), 2100);
  }
}

function initUptimeClick() {
  const el = document.getElementById('uptime-clickable');
  el.addEventListener('click', (e) => spawnHearts(e.clientX, e.clientY));
}

// --- Konami Code ---

function initKonami() {
  const seq = ['ArrowUp', 'ArrowUp', 'ArrowDown', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'ArrowLeft', 'ArrowRight', 'b', 'a'];
  let i = 0;
  document.addEventListener('keydown', (e) => {
    i = e.key === seq[i] ? i + 1 : 0;
    if (i === seq.length) {
      spawnHearts(window.innerWidth / 2, window.innerHeight / 2);
      spawnHearts(window.innerWidth / 2 - 40, window.innerHeight / 2);
      spawnHearts(window.innerWidth / 2 + 40, window.innerHeight / 2);
      i = 0;
    }
  });
}

// --- Init ---

updateTimer();
setInterval(updateTimer, 1000);
initLogs();
initCopy();
initCommandInput();
initWindowButtons();
initUptimeClick();
initKonami();
