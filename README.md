# JARVIS — Android-friendly starter

This is a mobile-first **Progressive Web App (PWA)** with an Iron Man-inspired blue HUD, browser speech recognition, and spoken English replies.

## What works now
- Voice input in supported browsers (Chrome on Android is the intended target).
- Spoken replies using the phone's built-in text-to-speech voices.
- Time/date commands.
- Open Google and YouTube commands.
- Installable home-screen experience when hosted over HTTPS.

## Important note about the GitHub project
The repository you supplied describes a Python voice assistant using ElevenLabs voice synthesis and includes web search, file creation, website building and image generation ideas. This mobile starter adapts the voice-assistant concept and interface for Android; it is not a direct port of that desktop Python project.

## Run it on Android
1. Put these files in a GitHub repository (or deploy this folder to a static HTTPS host).
2. Open the hosted site in Chrome on Android.
3. Allow microphone access.
4. Use Chrome's menu → **Add to Home screen** (or **Install app**, if shown).

Microphone recognition requires a supported browser and an HTTPS page (localhost is also accepted for development). Voice availability depends on voices installed on the phone.

## Enable AI answers (optional backend)
The app calls `/api/chat` for general questions. Without a backend it still supports local commands and voice, but it will explain that the AI brain is not connected.

For a secure backend, create a server-side `/api/chat` endpoint that accepts `{ "message": "..." }` and returns `{ "reply": "..." }`. Keep any AI provider API key on the server in an environment variable. **Never paste API keys into `app.js`, HTML, or a public GitHub repository.**

## Safety and privacy
- The microphone is activated only when you tap the mic button.
- The app does not listen continuously or run a hidden wake-word service.
- Website opening is limited to explicit commands.
- Review any backend provider's privacy and billing settings before connecting it.
