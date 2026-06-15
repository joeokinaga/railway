# Railway Puzzle Game

A browser-based puzzle game where you place rails on a grid to form a complete closed loop.
Built with vanilla HTML/CSS/JavaScript — no frameworks, no install required.

![thumbnail](pics/screens/thumbnail.png)

## Screenshots

| Menu | Gameplay |
|------|----------|
| ![menu](pics/screens/menu_screen_with_name.png) | ![play](pics/screens/playscreen.png) |

---

## Getting Started

1. リポジトリをクローン
```bash
git clone https://github.com/joeokinaga/sabori_majin.git
cd sabori_majin
```
2. Open `index.html` in a browser (Chrome recommended)
3. Enter your name → select difficulty → click Start

> No server or Node.js required.

---

## How to Play

- **Goal**: Complete a closed rail loop that passes through every required cell on the grid
- **Left click**: Place a rail tile
- **Right click**: Rotate a rail tile

### Tile Rules

| Tile | Constraint |
|------|------------|
| Bridge | Straight rail only |
| Mountain | 90° curve only |
| Oasis | Cannot be placed on |
| Empty | Any rail type |

### Difficulty

| Level | Grid Size | Maps |
|-------|-----------|------|
| Easy  | 5 × 5     | 5    |
| Hard  | 7 × 7     | 5    |

---

## File Structure

```
railway/
├── index.html      # Entry point and UI structure
├── index.js        # Game logic, event handling, validation, rendering
├── boardData.js    # All level definitions (board layouts)
├── style.css       # Styles
└── pics/
    ├── tiles/      # Rail tile images
    ├── levels/     # Level preview images
    └── screens/    # Screenshots
```

---

## Tech Stack

- HTML5 / CSS3 / JavaScript (Vanilla)
- Web Storage API (LocalStorage) — leaderboard persistence
- No external libraries or frameworks

---

## Notes

- Desktop/PC browser only — touch/mobile not supported
- Use Chrome for best LocalStorage compatibility when opening via `file://`
