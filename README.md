# NahMachine

Press a button, get a reason to say no. There are 641 of them.

**[nahmachine.vercel.app](https://nahmachine.vercel.app)**

![NahMachine showing the reason "I'm two raccoons in a coat, and one of us is busy."](docs/screenshot.png)

## Why it exists

I saw the [No as a Service API](https://github.com/hotheadhacker/no-as-a-service) on Twitter and thought a UI on top of it would look interesting. So I built one.

I have never used any of these excuses on anyone.

## The interesting part

The reasons, in [`src/lib/reasons`](src/lib/reasons). They come in five moods: lazy, sarcastic, creative, relatable and professional. The site shuffles them all together, so "I have a hard deadline that I cannot shift." can be followed by "I'm teaching my goldfish how to yawn."

You can like, save, copy or share a reason. Likes and saves stay in your browser.

| Key | Does |
|---|---|
| R | New reason |
| L | Like or unlike |
| S | Save or unsave |
| C | Copy |
| Q | Show the shortcuts |

## What it doesn't do

- **No AI button.** There used to be one that sent your favourites to Gemini and asked for something similar. It had no login and no limit, so anyone could use up my quota. I removed it.
- **No picking a mood.** The five files are only for sorting. The site always draws from all of them.
- **No sync.** Clear your browser data and your favourites go with it.
- **No visible remove button in the drawer on a phone.** It only appears on hover. Open the reason and unlike it instead.

## Run it

```bash
git clone https://github.com/abhisheksharm-3/nahmachine.git
cd nahmachine
npm install
npm run dev
```

It opens on [localhost:3000](http://localhost:3000). `npm run build` writes plain files to `out/`, which any static host can serve. There are no keys to set.

## History

| Date | What happened |
|---|---|
| 2 May 2025 | First version: a UI over the No as a Service API, plus the AI button |
| 26 Aug 2025 | Swapped the API for a list of reasons kept in this repo |
| 30 Dec 2026 | AI button removed, 69 weak reasons rewritten, site made fully static |

## Parked

I built this in May 2025 because an API on Twitter looked fun and had no face. By that August the reasons lived in this repo, and the API was no longer needed. The AI button was the only part that needed a server or a key, so the last update took it out. What's left is a page and a list, with nothing to expire. It does the one thing it was built for, so it stops here.

## License

[MIT](LICENSE)
