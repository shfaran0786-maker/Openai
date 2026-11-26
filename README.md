# Farhan AI — Vercel Web App

## Deploy
1. Upload all files and the `api` folder to a GitHub repository.
2. Import that repository into Vercel and deploy.
3. In Vercel → Project → Settings → Environment Variables, add:
   - `OPENAI_API_KEY` = your secret API key
   - Optional: `OPENAI_MODEL` = `gpt-4.1-mini`
4. Redeploy after adding the environment variable.

Never put the API key in `index.html` or commit it to GitHub.

## What works
- Urdu/English text chat through the secure `/api/chat` server endpoint.
- Browser speech recognition where supported (Chrome support varies by device).
- Spoken AI replies using browser text-to-speech.

## Limits
This is a Vercel web app, not an Android APK. A website cannot universally open WhatsApp chats or control other Android apps. That requires a native Android companion app and user-granted permissions. Voice recognition and speech playback depend on browser/device support and may require internet.
