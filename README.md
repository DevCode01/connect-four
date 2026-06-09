# Connect Four

A classic two-player Connect Four game built with vanilla HTML, CSS, and JavaScript — drop pieces into a 7×6 grid and be the first to connect four in a row.

## Features

- **Two-player mode** — take turns dropping red and yellow discs
- **Smooth animations** — pieces slide into place with CSS transitions
- **Win detection** — automatically detects 4-in-a-row (horizontal, vertical, diagonal)
- **Draw detection** — recognizes a full board
- **Reset button** — start a new game at any time
- **Keyboard support** — use 1–7 keys to drop into a column
- **Responsive design** — plays great on desktop and mobile
- **Zero dependencies** — no libraries, no frameworks, no CDN

## Getting Started

Open `index.html` in any modern browser:

```bash
open index.html
# or
xdg-open index.html
# or just double-click the file
```

### How to Play

1. Players take turns clicking a column (or pressing 1–7) to drop their disc
2. Red goes first
3. The first player to get four discs in a row (horizontal, vertical, or diagonal) wins
4. If the board fills with no winner, the game is a draw
5. Click **New Game** to reset

## Project Structure

```
connect-four/
├── index.html    # Game layout and markup
├── style.css     # Visual design and animations
├── script.js     # Game logic and interactivity
└── README.md     # This file
```

## License

MIT
