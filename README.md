# Labyrinth of Lore

A playable 3D browser-based third-person **Ancient City Treasure Hunt & Educational Quiz Action Game** built with **React 19**, **Three.js**, **Tailwind CSS**, **Express**, and the **Google Gemini API** (100% pure JavaScript/JSX).

Explore procedurally rotating ancient city districts, gather Waystone Relics to unseal Shrine Chests, answer adaptive curriculum trials from **Class 1 through Undergraduate / Competitive**, wield a Witcher-style silver sword against patrolling demons, and unlock ancient portals into deeper sectors.

---

## Key Features

### 1. Exploratory Ancient City Districts (No 3-Lane Auto-Runner)
- **Zero Auto-Running:** Your explorer stands completely still until you move. Every step, turn, sprint, jump, evade, and sword strike is manually controlled.
- **Four Distinct Rotating District Archetypes** that scale endlessly:
  1. **Heritage Bazaar** — Cobblestone alleys, spice alcoves, and clocktower passages (*Portal Blessing: Silver Blade Temper +15 PWR*)
  2. **Sunken Aqueduct** — Jade cross-bridges and Waystone vaults (*Portal Blessing: Aqueduct Vitality heal*)
  3. **Crimson Citadel** — Twin cloister loops and brazier arcades (*Portal Blessing: Citadel Iron Aegis Shield*)
  4. **Starlit Observatory** — Four-colonnade royal labyrinth (*Portal Blessing: Astral Bounty +50 Gold*)
- **Branching Routes & Checkpoints:** Steer freely into West, Central, or East streets at district courtyards to claim route checkpoints, find alcoves with **Gold Coins**, **Vitality Orbs (+25% HP)**, and **Iron Aegis Shields**, and avoid jumping/ducking stone traps.

### 2. Adaptive Curriculum Selector (Class 1 to UG + Gemini AI)
- **Stage 1 · School (Class 1 – Class 10):** Individual class selection with scaled vocabulary, arithmetic, science, grammar, and syllabus pacing.
- **Stage 2 · Higher Secondary (Class 11 – Class 12):** Stream-specific question banks for **Commerce**, **Science**, and **Arts / Humanities**.
- **Stage 3 · UG / College & Competitive:** **B.Com / BBA**, **B.A.**, **B.Sc.**, **B.E. / B.Tech / BCA**, **Medical / Pharmacy**, and **Competitive Aptitude**.
- **Custom Focus Topic:** Enter any specific chapter or topic (e.g., *Fractions*, *Partnership Accounts*, *Data Structures*) to prioritize matching questions or guide AI generation.
- **Offline Lore Bank + Fresh AI Questions:** Play immediately offline using the built-in multi-tier question bank, or click **Generate Fresh AI Questions** to fetch custom 3-option questions (`Recall`, `Application`, `Analytical`) from `/api/questions/generate` via Gemini (`@google/genai`).

### 3. Waystone Relics, Dual-Trial Chests & Branching Paths
- Collect any required **Waystone Relics** (`W`) scattered across side wings to unseal the plaza **Shrine Chest**.
- Opening a chest triggers **two timed back-to-back quiz trials**:
  - **Trial 1 (Blade Temper):** A correct answer boosts `Weapon Power` (`PWR`), increments your streak multiplier, and upgrades your silver blade rank (*Dulled Steel -> Tempered Silver -> Runed Silver -> Masterwork Blade*). A wrong answer weakens your blade power, resets your streak, and increases enemy damage (`+8%` per miss, up to `+24%`).
  - **Trial 2 (Gate & Path Unlock):**
    - **Correct Answer:** Unlocks the **Golden Main Avenue** with standard guards, bonus coins, and a **Scholar's Heal (+12% HP)** if both trials were answered right.
    - **Wrong Answer:** Locks the main gate and forces you down a **Cursed Back-Alley Detour** with extra traps and a stronger **Cursed Duelist** guarding the exit.
- **Ancient Portal & Purge Bounty:** Clearing the sector trial activates the shimmering **Ancient Portal** to advance into the next district. Defeating every demon in the current district awards a **District Purge Bounty (+50 Gold & +5 Blade PWR)**.

### 4. Witcher-Style Close Combat & Percentage Vitality
- **0% – 100% Vitality HUD:** Real-time percentage health bar with low-vitality warning at `<= 30%`, Iron Aegis shield absorption, and `75%` HP checkpoint respawns.
- **3-Hit Silver Sword Combo & Whirlwind Cleave:** Chain light-to-heavy silver arcs (`0.88x -> 1.08x -> 1.42x`), build **Adrenaline / Fury (0–100%)**, and unleash a 360° **Whirlwind Silver Cleave** at `100%` Fury (`1.85x` damage, shatters shields, `+10% HP` on kill).
- **Directional Dodge Evade & Perfect Dodge:** Duck/Evade triggers a directional dodge roll with brief invulnerability frames (`0.30s`); evading right as an enemy swings triggers **Perfect Dodge (+28% Fury)**.
- **Counter-Parry & Telegraphs:** Demons display a pulsing ground attack telegraph ring during their windup—striking during windup interrupts standard foes for a **Counter-Parry** bonus.
- **Distinct Demon Archetypes:**
  - **Stalker:** Agile flanking skirmisher.
  - **Sentinel:** Armored shield-bearer—blocks frontal blows (flank from behind or shatter with Whirlwind).
  - **Berserker:** Heavy crusher with unstoppable windup poise against light strikes.
  - **Cursed Duelist:** Empowered guardian defending Cursed Detour exits.

### 5. Post-Run Revision Chest
- On Game Over, inspect your **Revision Chest** summary: districts explored, total gold, accuracy, best streak, and a full breakdown of every missed question with its explanation—then **Respawn at Last Checkpoint** (at `75%` HP) or launch a fresh expedition.

---

## Controls

| Action | Keyboard / Mouse | On-Screen HUD |
| :--- | :--- | :--- |
| **Walk Forward / Back** | `W` / `S` or `↑` / `↓` | Bottom-Left Analog Joystick |
| **Turn Left / Right** | `A` / `D`, `←` / `→`, or Drag Canvas | Bottom-Left Analog Joystick |
| **Sprint (Hold / Toggle)** | `Shift` | **SPRINT** button |
| **Jump** | `Spacebar` | **JUMP** button |
| **Duck / Dodge Evade** | `C` or `Ctrl` | **DUCK / EVADE** button |
| **Silver Sword Slash / Whirlwind** | `J`, `Q`, or `Left Click` | **SLASH** / **WHIRLWIND** button |
| **Open Shrine Chest** | `E` or `Enter` (near chest) | **OPEN CHEST** context button |
| **Answer Quiz Trial** | `1`, `2`, `3` | Click / Tap answer option |
| **Pause / Resume** | `P` or `Esc` | Top-Right **Pause** button |

---

## Tech Stack

- **Frontend:** React 19, Three.js (`RoomEnvironment`, procedural meshes & canvas textures), Tailwind CSS v4, Lucide React
- **Audio:** Procedural Web Audio API synthesizer (`soundEngine.js` — footsteps, sword slashes, parries, perfect dodge, chest chimes, portal warps)
- **Backend:** Express (`server.js`) serving Vite middleware in dev and `dist/` in production
- **AI Integration:** `@google/genai` (`gemini-4-hydrogen` structured JSON generation on `POST /api/questions/generate`)

---

## Project Structure

```text
.
├── server.js                        # Express server + Gemini /api/questions/generate route + Vite/dist serving
├── index.html                       # HTML entry & metadata
├── package.json                     # Scripts & dependencies (pure JS/JSX)
├── vite.config.js                   # Vite + React + Tailwind v4 plugin configuration
├── .env.example                     # Environment variable template
└── src/
    ├── main.jsx                     # React root mount
    ├── App.jsx                      # Top-level game state, AI question fetch, HUD/modal routing
    ├── index.css                    # Tailwind CSS import & custom font/scroll styles
    ├── components/
    │   ├── TitleScreen.jsx          # Start menu, Class 1–UG selector, custom topic & AI generator
    │   ├── GameHud.jsx              # 0–100% Vitality, Fury meter, combat callouts, controls, quiz overlay
    │   ├── MiniMapCompass.jsx       # Live top-down city district radar & objective markers
    │   └── RevisionChestModal.jsx   # Post-run performance summary & missed-question review
    ├── data/
    │   ├── curriculum.js            # Education stages, streams, UG courses, tier speed/timer tuning
    │   └── questionBank.js          # Multi-bucket offline Lore Bank + QuestionDeck scheduler
    └── game/
        ├── AncientCityEngine.js     # Three.js world builder, procedural districts, physics, AI, combat
        ├── models.js                # Procedural 3D rigs (Explorer, Demons, Chests, Portals, Traps)
        ├── textures.js              # Procedural cobblestone, sandstone, banner & shadow canvas textures
        └── soundEngine.js           # Zero-asset Web Audio API combat & UI sound effects
```

---

## Getting Started

### Prerequisites
- **Node.js 20+** (Node 22 recommended)

### 1. Install Dependencies
```bash
npm install
```

### 2. Configure Environment Variables (Optional for Offline Play)
Copy `.env.example` to `.env` if running locally and set your Gemini API key to enable **Generate Fresh AI Questions**:

```env
GEMINI_API_KEY="your_gemini_api_key_here"
```

> **Note:** The game is fully playable without an API key using the built-in offline Lore Bank covering Classes 1–12 and all UG/Competitive fields.

### 3. Run in Development
```bash
npm run dev
```
The Express + Vite dev server starts on `http://localhost:3000`.

### 4. Production Build & Start
```bash
npm run build
npm start
```

### 5. Syntax & JSX Verification
```bash
npm run lint
```

---

## API Endpoints

- `GET /api/health` — Returns `{ "ok": true }` when the server is running.
- `POST /api/questions/generate` — Generates `6–18` (default `12`) curriculum-aligned 3-option MCQs via Gemini.
  - **Request Body:** `{ stage, classOrCourse, stream?, focusTopic?, count? }`
  - **Response:** `{ questions: Array<{ id, prompt, options, correctIndex, difficultyTier, subject, explanation }> }`
