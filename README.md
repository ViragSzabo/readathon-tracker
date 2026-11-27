# 🏰 The Traveler's Reading Ledger
An interactive, storybook-inspired reading challenge dashboard built with React and Tailwind CSS. Designed to track year-long, multi-track readathons in one cohesive workspace—combining fantasy quest logs (**Once Upon A Year**) with tabletop campus board progression (**Romanceopoly 2027**) and a unified Double-Dip Bookshelf.

🔗 Live Demo: [...]

## ✨ Key Features
### 🏰 Once Upon A Year (OYAY) — Quest Chronicle
- **Traveler Profile & Guild Roles:** Track your annual book goal alongside interactive lore badges (Herald's Call, Spurriers, and Village Readers).
- **Multi-Volume Chapter Tracking:** Organize Core Quests (Realm Points), Companion Quests (Guild Tokens), and collapsible seasonal side stories across Volume 1 and Volume 2.
- **Drag-and-Drop Book Swapping:** Drag any assigned book card onto another quest slot—or use the Move / Swap modal—to reorganize your reads while automatically recalculating points and tokens.
- **Custom Quest & Point Builder:** Adjust point/token weights inline or add custom prompts and chapters as your reading year evolves.

### 🎓 Romanceopoly 2027 — Academic Board & Extracurriculars
- **Interactive 20-Space Campus Board:** Roll the animated board dice to advance your customizable pawn around the track, edit prompts inline, and toggle between Board Track and Syllabus Checklist views.
- **Dynamic Major & Minor Faculties:** Choose from five academic departments (Dark Psychology, Fantasy Theory, Historical Studies, Romantic Arts, and Paranormal Studies) to automatically populate your degree requirements.
- **Clubs, Seasonal Leagues & Seals:** Track Campus Clubs, Seasonal Sports Events, and Jan–Dec 2027 Study Sessions to unlock 9 scholarly achievement seals (Romanceopoly Degree, Dean's List, Valedictorian, and more).

### 📚 Master Bookshelf & Double-Dip Registry
- **Unified Library & TBR Pool:** Search and filter every book by status (Completed, Currently Reading, Planned TBR), realm, or unassigned shelf items.
- **Cross-Readathon Double-Dipping:** Assign a single book to fulfill prompts in both OYAY and Romanceopoly 2027 simultaneously with automatic ✨ Double-Dip badges.

### 🎲 Fate Dice & Local-First Backups
- **Oracle & Fate Dice Roller:** Roll an animated D6 (for page-count challenges or board movement) or D20 (to randomly select an open prompt from either readathon).
- **Zero-Backend Persistence:** All progress saves automatically to localStorage, complete with one-click .json export and import for portable backups.

## 🚀 Getting Started Locally
1. Create a new Vite + React project:
`npm create vite@latest travelers-reading-ledger -- --template react
cd travelers-reading-ledger`

2. Install dependencies (lucide-react and Tailwind CSS):
`npm install lucide-react
npm install -D tailwindcss @tailwindcss/vite`

3. Add the dashboard component:
- Copy TheTravelersReadingLedger.jsx into src/App.jsx.
- Ensure Tailwind is imported in src/index.css (@import "tailwindcss";).

4. Start the development server:
`npm run dev`

## 📄 License
Distributed under the MIT License. Feel free to fork, customize the prompts, and adapt the ledger for your own reading challenges!
