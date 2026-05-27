# IELTS Master Platform

A complete offline IELTS preparation platform built with React + TypeScript + Tailwind CSS.

## How to Run

### Step 1 — Install Node.js (if not already installed)
Download from: https://nodejs.org (LTS version)

### Step 2 — Open a terminal in this folder
Right-click the `ielts-platform` folder → "Open in Terminal" (or use VS Code)

### Step 3 — Install dependencies
```bash
npm install
```

### Step 4 — Start the development server
```bash
npm run dev
```

### Step 5 — Open in browser
Visit: http://localhost:5173

---

## Build for Production (optional)
```bash
npm run build
```
This creates a `dist/` folder you can open directly in a browser.

---

## How to Add Future Units

1. Create a new folder: `src/data/unit2/`
2. Add these files:
   - `speaking.ts`
   - `reading.ts`
   - `listening.ts`
   - `writing.ts`
   - `grammar.ts`
   - `vocabulary.ts`
   - `idioms.ts`
3. In `src/data/units.ts`, set `isUnlocked: true` for Unit 2
4. In `src/App.tsx`, add routes for `/unit/unit2/*`

---

## Tech Stack
- React 18 + TypeScript
- React Router v6
- Tailwind CSS v3
- Vite 5
- 100% offline — no backend needed

## Features
- 🎤 Speaking: 3 topics with sample answers, vocabulary, idioms, quiz
- 📖 Reading: Skimming/scanning, 8 question types, passages, word formation, band score table
- 🎧 Listening: 4 sections overview, 7 question types, transcripts, distractors
- ✍️ Writing: Essay structure, templates, linking words, sample essays, band descriptors
- 📐 Grammar: Subject-verb agreement, conditionals, irregular verbs, future forms
- 📚 Vocabulary: Flashcards, collocations, vocabulary upgrades, topic filters
- 💬 Idioms: All idioms, phrasal verbs, flashcard mode
- 🎯 Speaking Criteria: All 4 criteria with band descriptors
- 🌙 Dark/Light mode
- 📱 Responsive mobile design
- 🏆 Progress tracking with points system
