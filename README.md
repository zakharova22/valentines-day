# LoveOS Uptime

[Status](#)
[Uptime](#)
[License](#)

> A fake terminal that displays real-time "love uptime" — because what better way to say *I love you* than with a `uptime` command?

---

## Features

- **Live timer** — Years, days, hours, minutes, seconds from your start date
- **Terminal aesthetic** — macOS-style window, monospace, nerdy vibes
- **Easter eggs** — Hidden logs, Konami code (↑↑↓↓←→←→BA), click uptime for hearts
- **Copy to clipboard** — Share your uptime with one click
- **Zero dependencies** — Vanilla HTML/CSS/JS, no build step
- **Responsive** — Works on desktop and mobile

---

## Interactive Commands

Type a command in the terminal input and press **Enter**. Try:

| Command       | Output                    |
|---------------|---------------------------|
| `help`        | List all commands         |
| `love`        | 💘 + hearts|
| `kiss`        | 💋 mwah + hearts          |
| `forever`     | Romantic quote            |
| `whoami`      | Sweet message             |
| `uptime`      | Current uptime            |
| `ls`          | Fake file listing         |
| `date`        | Today's date + message    |
| `fortune`     | Random love fortune       |
| `anniversary` | Days until next May 29    |
| `exit`        | Funny "can't exit"        |
| `clear`       | Clear command history     |
| `sudo kiss`   | Kiss with extra affection |

---

## Setup (after cloning)

**Prerequisites:** Node.js (for `npx serve`) — or none if you open the file directly.

```bash
# 1. Clone the repo
git clone https://github.com/YOUR_USERNAME/valentines-day.git
cd valentines-day

# 2. Run locally — pick one option:

# Option A: Using npx (no install)
npx serve .

# Option B: Open directly in browser (may have CORS issues with some features)
open index.html
# or on Windows: start index.html

# Option C: Python (if you have it)
python -m http.server 8000
# then open http://localhost:8000
```

Open `http://localhost:3000` (npx serve) or `http://localhost:8000` (Python) in your browser.

**Note:** Some features (e.g. clipboard) work best when served over HTTP rather than `file://`.

---

## Personalization

Edit `main.js` and tweak the `CONFIG` object:

```javascript
const CONFIG = {
  // Your relationship start date (ISO format)
  startDate: '2024-02-14T00:00:00',

  // Custom log messages (IT + romantic)
  loveLogs: [
    '[INFO] System boot: heart initialized',
    '[INFO] Connection established with <3',
    '[DEBUG] Butterflies in stomach: confirmed',
    // add your own...
  ],
};
```

---

## Project Structure

```
valentines-day/
├── index.html   # Terminal markup
├── styles.css   # Terminal theme, animations
├── main.js      # Timer logic, interactivity
└── README.md    # You are here
```

---

## Tech Stack

- **HTML5** — Semantic structure
- **CSS3** — Custom properties, keyframe animations
- **Vanilla JS** — No frameworks, no regrets

---

## Deployment

- **GitHub Pages** — Push to `gh-pages` branch
- **Netlify / Vercel** — Drag & drop the folder
- **USB stick** — Copy folder, open on their laptop (old school romantic)

---

## Contributing

This repo is **feature-complete** by design. If you fork it for your own partner, all contributions are welcome. 💕

---

## License

**Forever.** ❤️