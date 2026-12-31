# Divi Devi Sri Naga Prasad — 3D Developer Portfolio

An interactive, futuristic 3D developer portfolio built with **React 19**, **Vite 8**, **TypeScript**, **Three.js**, **React Three Fiber**, **Drei**, **GSAP (ScrollTrigger)**, **Framer Motion**, **Tailwind CSS v4**, and **Lucide React**.

---

## How to Run Locally on macOS

### 1. Prerequisites
Make sure you have **Node.js** (version 18 or newer — Node 22 recommended) installed on your Mac.

Check in **Terminal** (`Cmd + Space` → type `Terminal` → Enter):
```bash
node -v
npm -v
```
If Node.js is not installed, download the **LTS** installer from [https://nodejs.org](https://nodejs.org) (or install via Homebrew: `brew install node`).

### 2. Unzip & Open the Project
Double-click `portfolio.zip` in Finder to extract the `portfolio` folder.

Then open **Terminal** and move into the extracted folder (for example, if it's in `Downloads`):
```bash
cd ~/Downloads/portfolio
```
*(Tip: you can type `cd ` with a trailing space in Terminal and drag the extracted `portfolio` folder directly into the Terminal window, then press Enter.)*

### 3. Install Dependencies
```bash
npm install
```

### 4. Start the Local Development Server
```bash
npm run dev
```
Open the local URL printed in Terminal (typically `http://localhost:5173`) in Safari, Chrome, or Arc.

To stop the dev server, press `Ctrl + C` in Terminal.

---

## Other Useful Commands

```bash
# Build the production bundle into dist/
npm run build

# Preview the built production bundle locally
npm run preview

# Run linter
npm run lint
```

---

## Personalize Before Publishing

Update your personal details and links in `src/data/portfolio.ts`:

- `emailPlaceholder`: Replace `[ADD_EMAIL]` with your real email address.
- `githubPlaceholder`: Replace `[ADD_GITHUB_URL]` with your GitHub profile URL.
- `PROJECTS`: Add each project's real repository URL in `githubUrl` (currently `null`, which shows an honest placeholder notice instead of a fake link).

### Enabling Live Contact Form Submissions
The contact form in `src/components/sections/ContactSection.tsx` performs full client-side validation and lets visitors copy their message draft or reach out on LinkedIn without pretending to send emails. To deliver emails automatically, connect a form backend service such as [Formspree](https://formspree.io), [EmailJS](https://www.emailjs.com), or [Resend](https://resend.com).

---

## Free Hosting Options

### Option A: GitHub Pages (Workflow Already Included)
This project already includes `base: './'` in `vite.config.ts` and `.github/workflows/deploy.yml` for automatic deployment:

1. Create a new public repository on GitHub (for example, `portfolio`).
2. Push this folder to the `main` branch:
   ```bash
   git init -b main
   git add .
   git commit -m "Initial commit: 3D developer portfolio"
   git remote add origin https://github.com/<your-username>/<your-repo>.git
   git push -u origin main
   ```
3. On GitHub, open **Settings → Pages → Build and deployment → Source** and choose **GitHub Actions**.
4. Your site will automatically build and go live at:
   `https://<your-username>.github.io/<your-repo>/`

### Option B: Netlify Drop (Fastest, No Git Needed)
A pre-built production bundle is included inside the `dist/` folder.

1. Open [https://app.netlify.com/drop](https://app.netlify.com/drop).
2. Drag and drop the `dist` folder onto the page to get a free live HTTPS URL immediately.

---

## Project Structure

```text
portfolio/
├── .github/workflows/deploy.yml   # Automated GitHub Pages deployment
├── dist/                          # Pre-built production bundle
├── public/favicon.svg             # Custom D/DEV favicon
├── src/
│   ├── components/
│   │   ├── layout/                # Navbar, Footer
│   │   ├── sections/              # Hero, About, Skills, Projects, Modal, Journey, Contact
│   │   ├── three/                 # Procedural 3D HeroScene, AboutScene, WebGL fallbacks
│   │   └── ui/                    # LoadingScreen, CustomCursor, MagneticButton, BrandIcons
│   ├── data/portfolio.ts          # All content & project metadata
│   ├── hooks/                     # WebGL, reduced-motion, and responsive viewport hooks
│   ├── App.tsx
│   └── index.css                  # Design tokens, glassmorphism, animations
├── index.html
├── package.json
└── vite.config.ts
```

---

## Troubleshooting on macOS

- **`command not found: npm`**: Install Node.js from [https://nodejs.org](https://nodejs.org), then close and reopen Terminal.
- **Port `5173` already in use**: Vite automatically picks the next open port (check the URL printed in Terminal), or pass `npm run dev -- --port 3000`.
- **3D canvas looks static or fallback appears**: Check that hardware acceleration / WebGL is enabled in your browser settings. The portfolio automatically includes graceful CSS orbital fallbacks and respects macOS **Reduce Motion** accessibility settings.
- **Fresh reinstall if something breaks**:
  ```bash
  rm -rf node_modules package-lock.json
  npm install
  npm run dev
  ```
