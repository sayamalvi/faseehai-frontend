# faseehai (Frontend)

Open-source real-time AI voice language tutor built with **React**, **TypeScript**, **Vite**, and **Tailwind CSS**.

> **Current status:** Single-screen UI prototype with dark/light theme and interactive dummy session state (connect/disconnect, configuration selectors, and sample transcript).

## Running Locally

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Configure your own API key (when connecting a live voice provider):**
   ```bash
   cp .env.example .env.local
   ```
   Add your key to `.env.local` (`.env*` is gitignored).

3. **Start the dev server:**
   ```bash
   npm run dev
   ```

4. **Type-check & production build:**
   ```bash
   npm run build
   ```
