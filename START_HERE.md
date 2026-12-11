# THE THINGS WE KEPT — Start Here

## Recommended Antigravity model (Free)
- **Model:** Gemini 4 Hydrogen
- **Thinking:** Medium for the main build; Low for small, clearly specified fixes; use High only when stuck on a difficult architectural or debugging issue.
- The free plan's agent quota is weekly and consumption varies with task complexity. Avoid parallel agents, repeated broad audits, and asking the agent to re-explain plans.

## One-time setup
1. Extract this ZIP into a normal folder, e.g. `D:\The-Things-We-Kept`.
2. Open the extracted folder in Google Antigravity as the workspace.
3. Select Gemini 4 Hydrogen, Medium.
4. Open `PROJECT_BRIEF.md` and `LETTER.md` only if the agent asks; the first prompt tells it to read them. Do not paste their full contents into the chat as well.
5. Paste the **Single Build Prompt** below. Use one conversation for the whole project.

## Single Build Prompt (copy and paste)

You are the senior frontend engineer and product designer for this project. Read `PROJECT_BRIEF.md`, `LETTER.md`, and the asset filenames in `public/assets/personal/` once, then build the project. Follow those files as the source of truth; don't ask me to repeat their contents.

Create a polished, responsive React + Vite app using plain JavaScript and CSS. The experience is **THE THINGS WE KEPT**, a warm-white illustrated literary archive for a one-year anniversary. It must feel like an elegant editorial field journal/correspondence archive, not a generic landing page, timeline, or scrapbook grid. Use real supplied photographs; don't generate or substitute faces or personal artifacts. Use restrained pastel accents, botanical line art, generous whitespace, excellent mobile layout, and subtle motion. Keep content accurate and preserve `LETTER.md` verbatim in the Correspondence Room; the full letter must be readable immediately and must not be locked behind a puzzle.

Implement the collections described in `PROJECT_BRIEF.md`, with simple navigation, 3–4 optional playful discoveries, a light Fyodor/Midori interruption, and a tasteful envelope-opening transition for the letter. Keep sound off by default, respect reduced-motion preferences, and ensure every feature works without sound. Use semantic HTML, accessible focus states, descriptive image alt text, and no paid APIs, backend, database, analytics, or external stock-image calls.

First make a complete working version, not a long design proposal. Keep the code understandable and split into small components. Avoid unnecessary dependencies and subagents. Add a beginner-friendly README and `.gitignore`. Run `npm install` and `npm run build`; fix build errors. Do not deploy, publish, push to GitHub, or upload any images. Report only: what you built, how to run it, build/test results, and any remaining blockers. If a key detail is missing, make the safest conservative choice and note it in the summary rather than stopping for minor questions.

## Token/quota-saving workflow
- Keep this same Antigravity conversation open. Don't paste the entire brief or letter again.
- Let the agent read the project files once. Don't ask it to summarize them.
- Ask for the complete local version in the first build request. Don't ask for multiple competing concepts or repeated plans.
- After it finishes, run the app and inspect it yourself. Ask for **one focused fix at a time**, e.g. “On the mobile archive page, the card titles overlap the images. Fix only this issue; don't refactor other files.”
- Avoid repeated “review everything” or “make it more beautiful” prompts. Specify the screen, element, and desired result.
- Do one final build check only after the last fix: `npm run build`.
- Don't launch parallel agents or request generated images unless a real gap remains.

## Focused fix template
`Fix only this issue: [describe the visible problem]. It occurs on [page/device]. Expected result: [specific outcome]. Inspect the relevant component and CSS, make the smallest reliable change, and run the relevant check. Do not refactor unrelated files or restate the project brief.`

## Final QA prompt (use once)
`Do one concise release check of the existing project: run the production build, check the main navigation and letter access, verify all local image paths, and inspect mobile layout for overflow. Fix only concrete defects you find. Do not add features, refactor working code, or redesign the site. Report test results and remaining limitations.`

## Privacy warning
The personal images are included in `public/assets/personal/` for local development. The `.gitignore` excludes this folder from Git by default. A public static host still exposes deployed files to anyone with access to the website. Do not publish or push the images until an access-control/privacy approach has been chosen. `noindex` is not security.

## Local run
After the agent creates the app:
```bash
npm install
npm run dev
```
Then open the local URL printed by Vite. For a production build:
```bash
npm run build
```
