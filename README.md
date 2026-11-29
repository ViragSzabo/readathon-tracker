# 🏰 The Traveler's Reading Ledger

An interactive, storybook-inspired reading challenge dashboard built with **React**, **Vite**, and **Tailwind CSS**. Designed to help readers shop their existing bookshelves and track **six year-long readathons** in one cohesive workspace—complete with separate Character Sheets, an interactive Realm Map, and cross-challenge Double-Dipping.

🔗 **Live Demo:** *(Add your Vercel or GitHub Pages URL here)*

---

## ✨ Key Features

### 🧭 Command Center Overview & Interactive Realm Map
- **Cartography of the Reading Realms:** Clickable parchment world map linking all six readathons with live completion badges and active character avatars.
- **Languages & Pages Read Tracker:** Automatically tracks total pages read and per-language breakdowns (Hungarian, English, French, Italian, Dutch, Korean, Japanese, and more) from your book tags.
- **Shelf Declutter Summary:** Sort physical books into **Keep Forever**, **Gift / Donate**, **Sell / Trade**, or **Library / Digital** as you finish them.

### 🎭 Separate Character Sheets (6 Custom Dossiers)
- Maintain a distinct character, portrait emblem, specialty, and backstory for each readathon while tracking live Realm Points, Guild Tokens, Gold Stars, Collectible Trinkets, and Academic Seals.

### 📚 The 6 Tracked Readathons
1. **Once Upon A Year (OYAY — Volumes 1 & 2):** Guild roles (*Herald's Call, Spurriers, Village Readers*), Core Quests (Points), Companion Quests (Tokens), drag-and-drop book swapping, and inline D6 page rolls.
2. **Romanceopoly 2027:** Interactive 20-space campus board with animated dice pawn movement, dynamic Major & Minor departments, Campus Clubs, Seasonal Events, and 9 unlockable scholarly seals.
3. **Probably Reading Challenge:** 16 chapters (70 prompts), Gold Star cards, a visual **16-item Collectible Trinket Tin**, and automatic **Book Pass** accounting.
4. **A Cosy Whimsathon 2027:** Monthly branching storyline (`Choice A` vs. `Choice B`) to restore the abandoned Whimsimere bookshop alongside town characters.
5. **2027 Read Your Bookshelf (*The Grammar Games*):** 12 title-only grammar prompts with a built-in **Smart Shelf Matcher** that scans your existing book titles for matches.
6. **2027 Journey Through Time:** 12 monthly *"This or That"* historical era duels.

### ✨ Master Bookshelf & "Match Book Everywhere"
- **Cross-Challenge Double-Dipping:** Open **Match Book Everywhere** on any book to check off prompts across all six readathons from a single searchable checklist.
- **Local-First Persistence:** Auto-saves to `localStorage` with one-click `.json` export and import backups.

---

## 🗂️ Project Structure

```text
src/
├── components/
│   ├── layout/          # DashboardHeader, DashboardFooter
│   ├── modals/          # BookEditorModal, MatchBookEverywhereModal, FateDiceModal, QuestSlotModal
│   ├── overview/        # RealmWorldMap
│   └── sections/        # HomeOverviewSection, CharacterRosterSection, BookshelfSection & 6 Challenge tabs
├── data/                # Character defaults & challenge prompt datasets
├── hooks/               # useLedgerActions (state & persistence), useStorybookTheme
├── utils/               # Board builder, score/trinket calculators & language/page analytics
└── Dashboard.jsx        # Top-level view orchestrator
```

---

## 🚀 Getting Started Locally

1. **Clone the repository and install dependencies:**
   ```bash
   git clone [https://github.com/ViragSzabo/readathon-tracker.git](https://github.com/ViragSzabo/readathon-tracker.git)
   cd readathon-tracker
   npm install
   ```

2. **Start the development server:**
   ```bash
   npm run dev
   ```

---

## 📄 License

Distributed under the **MIT License**. Feel free to fork, customize the prompts, and adapt the ledger for your own reading challenges!