# 🎙 VoiceAgent

An AI-powered voice assistant that listens, transcribes, organises your notes, extracts tasks, and sends reminders. Works as an installable app on **Android** and **Windows**.

---

## Features

- 🎙 Real-time voice transcription
- 🧠 AI analysis via Claude (tasks, tags, summary)
- ✅ Task extraction with checkboxes
- ⏰ System notifications for time-based reminders
- 📱 Installable PWA — works offline

---

## Setup

### 1. Get an API Key
Go to [console.anthropic.com](https://console.anthropic.com) → create an API key.

### 2. Deploy to Netlify
1. Go to [netlify.com](https://netlify.com) and create a **free account**
2. Click **"Add new site" → "Import from Git"**
3. Connect your GitHub account
4. Select this repository
5. Click **Deploy** — your app is live at a public URL

### 3. Open in Chrome
- **Android:** open the URL in Chrome → tap menu → *Add to Home Screen*
- **Windows:** open the URL in Chrome → click install icon in address bar

### 4. Enter API Key
On first launch, paste your Anthropic API key. It's stored locally on your device only.

---

## How to Use

1. Tap the mic button
2. Speak naturally — transcription streams in real time
3. Tap **Analyse with AI**
4. Claude extracts tasks, tags, and a summary
5. Any time mentions (*"tomorrow"*, *"in 2 hours"*) trigger automatic reminders

---

## Privacy

- Audio is **never uploaded** anywhere
- Notes and tasks are stored **on your device only**
- Netlify only hosts the 3 code files — no user data touches it
- Your API key is stored in your browser's local storage

---

## Files

| File | Purpose |
|------|---------|
| `index.html` | Full app (UI + logic) |
| `sw.js` | Service worker (offline + notifications) |
| `manifest.json` | PWA install config |

---

## Requirements

- Chrome browser (Android or Windows)
- Anthropic API key (free tier available)
