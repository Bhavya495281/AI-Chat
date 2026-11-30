# My AI Assistant

A streaming AI chat app (Next.js 14 + Anthropic API). Ready for VS Code, Git, and Vercel.

## Run locally in VS Code

1. Install Node.js 18+ from https://nodejs.org
2. Unzip, then in VS Code: File → Open Folder → `ai-chat`
3. Open the terminal (Ctrl+`) and run:
   ```
   npm install
   cp .env.example .env.local
   ```
4. Edit `.env.local` and paste your key from https://console.anthropic.com
5. Run `npm run dev` and open http://localhost:3000

## Push to GitHub

```
git init
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin https://github.com/<your-username>/ai-chat.git
git push -u origin main
```
(Create the empty repo on github.com first.)

## Deploy on Vercel

1. Go to https://vercel.com/new and import your GitHub repo.
2. Under **Environment Variables** add `ANTHROPIC_API_KEY` (and optionally `ANTHROPIC_MODEL`).
3. Click **Deploy**. Vercel gives you a live `https://<project>.vercel.app` link.
   Every `git push` to `main` redeploys automatically.

## Notes

- Your API key stays on the server (`app/api/chat/route.js`) and is never sent to the browser.
- A public link lets anyone use your API credits. Set a spend limit in the Anthropic console, or add login/rate limiting before sharing widely.
- Customize behavior with the "Assistant instructions" box, or edit `DEFAULT_SYSTEM` in the API route.
