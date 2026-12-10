# VibeRoom

Your private social circle. VibeRoom is a web app designed for close friend groups, combining a chronological daily photo and poll feed with disappearing direct messaging—free from public algorithmic noise.

---

## Core Features (V1 MVP)
- **Private Friend-Group Feed:** Share daily photos with captions, react, and comment in a clean chronological timeline.
- **Quick Group Polls:** Create instant polls to decide on hangouts, games, food runs, or daily questions.
- **Ephemeral Messaging:** Send 1-on-1 text messages and quick snaps that automatically delete after being viewed.
- **Mobile-First Design:** Built to feel fast and native directly inside mobile web browsers.

---

## Tech Stack
- **Frontend:** HTML5, CSS3, Vanilla JavaScript
- **Backend:** Node.js, Express
- **Data Storage:** Local JSON (`data/db.json`) for V1 prototyping
- **Development Philosophy:** Built from scratch without AI-generated code to master core web engineering fundamentals.

---

## Project Structure
```text
viberoom-web/
├── public/                 # Frontend files
│   ├── index.html          # Main photo feed & polls screen
│   ├── chat.html           # Disappearing chat & snaps screen
│   ├── login.html          # Login & signup screen
│   ├── css/
│   │   └── style.css       # Shared mobile-first styling
│   └── js/
│       ├── feed.js         # Feed & poll logic
│       └── chat.js         # Disappearing message logic
├── data/
│   └── db.json             # Local data storage (ignored by Git)
├── server.js               # Node.js + Express backend
├── package.json            # Dependencies
├── .gitignore              # Git ignore rules
└── README.md               # Project documentation
