# Happy Birthday, Jiya — A Digital Scrapbook by Dear 14

A personal, interactive digital birthday scrapbook created by **Toshal (Dear 14)** for **Jiya**, built with React, Vite, Tailwind CSS, Framer Motion, and Lucide React.

No backend services, databases, or paid APIs are required.

---

## Features

- **Cinematic Opening Screen**: Textured cream paper, floating hearts and sparkles, animated corner flowers, and a handmade envelope reveal.
- **Our Little Memories**: Vintage Polaroid-style photo gallery (`public/images/`) with category filters and a keyboard-accessible Lightbox viewer.
- **Things About You**: Interactive tap-to-open appreciation note cards.
- **Things I Might Not Say Often Enough...**: Sealed envelope with `"14"` wax seal that unfolds into a handwritten letter with gradual scroll-triggered reveals.
- **Our Little Inside Jokes**: Playful, colourful sticky-note pinboard with interactive reactions.
- **To The Girl Who's Going Places...**: Dreamy starry wishes section.
- **A Wish For You & Final Celebration**: Interactive candle blow-out birthday cake, 14-wish card deck, confetti/glowing lights finale, and a peaceful closing Polaroid page.
- **Optional Background Music**: Play/pause music control (starts paused, never autoplays).

---

## Local Setup

1. **Install dependencies**:
   ```bash
   npm install
   ```
2. **Start the development server**:
   ```bash
   npm run dev
   ```
3. **Build for production**:
   ```bash
   npm run build
   ```
4. **Preview the production build locally**:
   ```bash
   npm run preview
   ```

---

## Customizing Photos, Text & Music

- **Photos**: Add or replace images in `public/images/` and update paths/captions in `src/data/memoriesData.js`.
- **Scrapbook Text & Wishes**: Edit `src/data/scrapbookData.js`.
- **Optional Custom Music**: Place an MP3 file at `public/audio/birthday-melody.mp3`. If no file is provided, the player automatically uses a gentle built-in Web Audio API melody.

---

## Deploying to Vercel

### Option 1: Deploy via GitHub + Vercel Dashboard (Recommended)

1. Push this project folder to a GitHub, GitLab, or Bitbucket repository.
2. Go to [vercel.com](https://vercel.com) and click **Add New → Project**.
3. Import your repository.
4. Vercel will automatically detect **Vite** with:
   - **Build Command**: `npm run build`
   - **Output Directory**: `dist`
5. Click **Deploy**. SPA routing is already configured in `vercel.json`.

### Option 2: Deploy via Vercel CLI

1. Install the Vercel CLI globally (if not already installed):
   ```bash
   npm install -g vercel
   ```
2. Run inside the project directory:
   ```bash
   vercel
   ```
3. Follow the prompts, and when ready for production:
   ```bash
   vercel --prod
   ```
