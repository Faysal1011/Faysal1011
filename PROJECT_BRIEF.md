# Project Brief — THE THINGS WE KEPT

## Core idea
A short, interactive illustrated literary archive celebrating a year of shared ordinary things. Subtitle: **An archive of one very particular year.** This is not a standard website, photo gallery, chronological timeline, or scrapbook grid. It should feel like an elegant naturalist's field journal mixed with a correspondence archive and a small, playful mystery.

## Dates and delivery
- Anniversary: December 11, 2026. A link is intended to be sent through WhatsApp.
- The couple can meet on December 13, when a physical envelope/letter may continue the experience.
- User is a beginner and is vibe-coding. Keep the app achievable and reliable.

## Person and aesthetic
Recipient is analytical, practical, mature, extroverted, curious, academically ambitious, appreciates both grand and subtle gestures, loves handmade things, mysteries, letters, literature, art, graphic design, cats, crafts and thoughtful hidden meanings. She likes soft colours and white themes.
- Warm white / ivory base; pale sage, dusty rose, lavender, soft yellow accents.
- Editorial serif headings + highly readable sans-serif body type.
- Delicate hand-drawn botanical motifs: sunflower, lily, tulip, lotus/water lily, lily of the valley, leaves, dragonflies.
- Sparse Bengali alpana / nakshi-kantha-inspired ornament, not heavy decoration.
- Warm, literary, sophisticated, playful in a few places. Avoid generic romance templates, giant hearts, pink gradients, dark terminal styling and excessive animation.

## User's supplied personal assets
All local personal assets are in `public/assets/personal/`:
- `certificate-of-appreciation.png` — her handmade Certificate of Appreciation; preserve it as-is, don't recreate its design.
- `preserved-sunflower.webp` — the first flower she gave him, which he preserved.
- `fyodor-and-midori-keyholders.jpeg` — matching plush keyholders named Fyodor (his) and Midori (hers); she bought the first at MR. DIY beside her Shantinagar home after class; he insisted on getting the matching one.
- `eid-day-photo.webp` — the user's favourite Eid-day couple photo in matching red outfits.
- `lotus-popup-card.png` — her handmade popup lotus card, with lily pads, pink lotuses, dragonflies and his September 28 birthday.
- `starry-night-painting.png` — their jointly painted Starry Night.
- `playdough-figures.png` — her pink octopus and his less successful figure; their long-delayed play-dough date.
- `handmade-black-cat-keychain.png` — her handmade cat keychain.
- `early-days-photo-as-described-by-user.png` — early-days/orientation photo per user's description; preserve the user's description, do not infer its date from visual decorations.
- `birthday-bag-detail.png` — detail photo of a bag she gave him after remembering he wanted it.
- `paper-flower-bouquet.png` — handmade paper-flower bouquet with Starry Night painting in the background.

Do not use the uploaded `Maliha.m4a` voice recording; it is not part of the agreed concept. No private chat screenshots, intimate photos, or sexual details.

## Relationship facts and details
- They call each other “Boka”; “Khanedojjal” makes her laugh; often say the same thing at once (“copycat”); shared phrase “most bestest”.
- First kiss: December 11, 2025 at Nayori restaurant in Robindro Shorobor, Dhanmondi Lake.
- They attended Daffodil Polytechnic Institute in Shobhanbagh, Dhanmondi; both left after about a year. They shared event anchoring, an English poster presentation, and a humorous Islamic-themed Mario/Python class project.
- They ate fried chicken after classes.
- Eid outing she fondly remembers: matching red outfits, white lilies, traffic delay, sitting at Brutown near her home in Shantinagar, his tiramisu, her blueberry shake, conversation and photos.
- Kayaking at Uttara Diabari: midday heat and sunburn, a small lake, but they enjoyed the clear sky, wind and coconut afterwards.
- She once told him, “I am not going anywhere, Boka.” Use sparingly and only if it fits naturally.
- She is clearheaded, persistent and fair; she is academically ambitious and has enrolled at university. Acknowledge her as an individual, not only as a girlfriend. Avoid pressuring her to make time for dates.
- He admires her thoughtfulness in making gifts: lotus card, origami flowers, keychain, certificate, bag, socks, scented candle and more.
- Her favourite flowers include lilies, tulips, lotus / water lily, lily of the valley and sunflower. She likes cats, especially her former black cat Kalon.
- The couple's shared song is “Hum Tere Pyar Mein Sara Aalam Kho Baithe” (Akanksha Grover cover). Do not include copyrighted lyrics or autoplay music.
- Crunch Labs space selfie registration is a pending future curiosity, not an emotionally loaded promise.

## Suggested archive collections
1. **Before We Knew** — orientation / early-days photo and the beginnings at Daffodil Polytechnic Institute. Use the user's caption, not guesses.
2. **Things Worth Preserving** — sunflower, lotus popup card, Certificate of Appreciation.
3. **Two Unusual Specimens** — Fyodor and Midori with one or two gentle comedic interruptions. The real plushies look somewhat frog-like in the photo; a playful “classification under review” joke is acceptable, but don't rename them.
4. **The Things We Made** — Starry Night, play-dough figures, black-cat keychain, paper flower bouquet, college projects and event anchoring.
5. **A Friday in Red** — Eid photograph and Brutown story.
6. **The Person Behind the Pages** — her clearheadedness, persistence, fairness, creativity and academic ambitions.
7. **Things That Haven't Happened Yet** — future outings, food, crafts and the pending space selfie; no deadlines or pressure.

## Correspondence Room
- This is the emotional centrepiece.
- Use a subtle animated envelope opening onto warm ivory stationery.
- Use the exact letter in `LETTER.md`; do not rewrite or truncate it.
- Full letter must be accessible immediately, without puzzles, passwords, timers or forced interactions.
- Do not reproduce the first letter, which is described by the user but is not provided as a separate file.

## Interaction and technical scope
- React + Vite + plain JavaScript + CSS.
- No backend, database, accounts, analytics, paid APIs or complex state management.
- 3–4 optional discoveries at most; never make it feel like an exam.
- Mobile-first for Huawei P30 Lite, also polished on Windows laptop.
- Accessible keyboard focus, alt text, reduced-motion preference and readable contrast.
- Sound is optional, muted by default; no autoplay.
- Build first as a reliable local web app. Add PWA/offline support only if core experience is already stable.
- Do not create a native app or heavy 3D scene.
- Do not deploy or push to any remote repository without explicit user approval.
- Personal assets are in `public/assets/personal/` and are ignored by `.gitignore` to reduce accidental commits. Static hosting exposes deployed public assets to anyone who can access the site; an unlisted link / noindex is not real access control.
