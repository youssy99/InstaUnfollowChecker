# InstaUnfollowChecker

A fast, privacy-first web application to find out which Instagram accounts you follow that don't follow you back — **100% client-side**, directly in your browser.

**Live Demo:** [youssy99.github.io/InstaUnfollowChecker](https://youssy99.github.io/InstaUnfollowChecker)

---

## Features

- **100% Private & Local:** Your Instagram data `.zip` archive is processed entirely in your browser using `JSZip`. No files or personal data are ever uploaded to a server, and no Instagram login is required.
- **Drag & Drop Upload:** Simple drag-and-drop (or file picker) interface supporting Instagram data export `.zip` files up to 100 MB.
- **Multi-file Support:** Automatically merges split follower exports (`followers_1.json`, `followers_2.json`, etc.) and supports multiple Instagram JSON schemas.
- **Account Statistics:** At-a-glance overview of your **Followers**, **Following**, **Mutuals**, **Not Following Back**, and **Ignored** counts.
- **Search & Sort:** Filter unfollowers by `@username` and sort alphabetically or by follow date.
- **Direct Profile Links:** Click any `@username` in the results list to open their Instagram profile in a new tab.
- **Ignore List Management:**
  - Ignore individual accounts (e.g., celebrities, brands, or creators) or ignore all current unfollowers at once.
  - Restore ignored users back into your active results or clear the entire ignore list anytime.
  - Persists automatically in your browser's `localStorage`.
- **Import & Export:**
  - Export your unfollowers list as a `.txt` file.
  - Export and import your ignored users list as a `.json` file for backup or cross-device transfer.

---

## How to Get Your Instagram Data

1. Open **Instagram** and go to **Settings and activity** -> **Accounts Center**.
2. Select **Your information and permissions** -> **Download your information**.
3. Click **Download or transfer information** and select your Instagram account.
4. Choose **Some of your information**, then select **Followers and following** under *Connections*.
5. Choose **Download to device**.
6. Set **Format** to **JSON** *(important: HTML format is not supported)*.
7. Wait for Instagram to prepare your export, download the `.zip` file, and drop it into **InstaUnfollowChecker**.

---

## Tech Stack

- [React 19](https://react.dev/)
- [Vite 7](https://vite.dev/)
- [JSZip](https://stuk.github.io/jszip/) — Client-side `.zip` extraction
- [react-dropzone](https://react-dropzone.js.org/) — Drag-and-drop file upload
- [gh-pages](https://github.com/tschaub/gh-pages) — GitHub Pages deployment

---

## Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) (v18 or higher recommended)
- `npm`

### Installation & Local Development

```bash
# Clone the repository
git clone https://github.com/youssy99/InstaUnfollowChecker.git
cd InstaUnfollowChecker

# Install dependencies
npm install

# Start the development server
npm run dev
```

### Available Scripts

| Command | Description |
| :--- | :--- |
| `npm run dev` | Starts the Vite development server with HMR |
| `npm run build` | Builds the production bundle into `dist/` |
| `npm run preview` | Previews the production build locally |
| `npm run lint` | Runs ESLint across the project |
| `npm test` | Runs unit tests for the Instagram data parser |
| `npm run deploy` | Builds and deploys `dist/` to GitHub Pages |

---

## Project Structure

```text
InstaUnfollowChecker/
├── public/
│   └── instaFollowers.svg          # App favicon
├── src/
│   ├── components/                 # Modular UI components
│   │   ├── DropzoneArea.jsx
│   │   ├── HowToModal.jsx
│   │   ├── IgnoredUsersPanel.jsx
│   │   ├── StatsGrid.jsx
│   │   └── UnfollowersList.jsx
│   ├── hooks/
│   │   └── useIgnoredUsers.js      # localStorage & import/export hook
│   ├── utils/
│   │   ├── instagramAnalyzer.js      # Pure JSON normalization & diff logic
│   │   ├── instagramAnalyzer.test.js # Unit tests
│   │   └── instagramParser.js        # ZIP extraction via JSZip
│   ├── App.jsx                     # Main application layout
│   ├── App.css                     # Application styles
│   ├── index.css                   # Global styles & theme variables
│   └── main.jsx                    # React entry point
├── index.html
├── package.json
└── vite.config.js
```

---

## Privacy & Disclaimer

- This tool runs **entirely on your device**. Nothing is sent to any external server or third party.
- This project is not affiliated with, endorsed by, or connected to Instagram or Meta Platforms, Inc.

---

## License

This project is licensed under the **MIT License** — see the [LICENSE](LICENSE) file for details.
