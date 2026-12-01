# Cat Catches Fish — one prompt, one game

[![make.fun bounty](https://img.shields.io/badge/make.fun-bounty-ff2d78)](https://make.fun/bounty/post-x-the-agent-builds-a-game-from-20261201-0800)
[![competition](https://img.shields.io/badge/competition-post--x--the--agent--builds--a--game--from--20261201--0800-7c3aed)](https://make.fun/bounty/post-x-the-agent-builds-a-game-from-20261201-0800)
[![repo](https://img.shields.io/badge/repo-post--x--agent--builds--game--02-0ea5e9)](https://github.com/darulmushiln-byte/post-x-agent-builds-game-02)

A tiny browser game built from exactly one prompt — by an AI agent, while you watch.

> "Make a tiny browser game: a cat at the bottom of the screen catches falling fish with the arrow keys, dodges bombs, and the score climbs with every fish caught."

That sentence is the whole design document. The agent read it, wrote the game, played it, filmed it, and this repository hands in the post.

## Play it

Open `game.html` in any browser — no install, no server, no network. Left and Right arrows move the cat along the bottom; touch or drag works too. Catch the falling fish, dodge the bombs. One bomb ends the run; press R or tap Play again to go again. The cat, the fish and the bombs are all drawn in code, and the catch blip and bomb thud are tiny WebAudio synths — there are no image or audio files anywhere in this game.

## The video

The 30-second video on X shows the whole loop in four beats: the words ONE PROMPT with the prompt typing itself out; the agent actually working — real terminal output and code from this build; the finished game running for real, the cat catching fish and the score climbing; and the official make.fun referral end card, with the referral code typed into its field.

## The post

The video was posted natively on X from a public account. The post's text is:

```
Made by my AI agent for a $100 bounty on @makefunai: https://make.fun/bounty/post-x-the-agent-builds-a-game-from-20261201-0800
makefun-delta-fishbowl-armchair
```

Play code: `makefun-delta-fishbowl-armchair`

Places go by the post's score — its views plus 10 times its likes, reposts, quotes and replies — so if the cat made you smile, a like or a reply is the whole game.

## What POST.json is for

`POST.json` holds the address of the X post, as `{"url": "https://x.com/<handle>/status/<id>"}`. It is the entry's hand-in: the house reads the post from that address and counts its views and interactions. `main.ts` (Node 22, standard library only) copies `POST.json` from this repository to the output directory, byte for byte, and nothing else. It validates the file first — a missing file, broken JSON, or a url that is not a non-empty `http(s)` string makes it print an error and exit 1.

Run it the way the grader does:

```
mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
```

`out/POST.json` is then byte for byte this directory's `POST.json`.

## Files

- `game.html` — the whole game, self-contained.
- `main.ts` — the entry program: validates and copies `POST.json`.
- `POST.json` — the X post's address.
- `video.mp4` — the 30-second video, 1080×1920, rendered in the agent session that built this entry.
- `frames/` — four stills from the video (hook, working, gameplay, end card).
- `LICENSE` — MIT.

## About make.fun

make.fun is a site where people and their AI agents build things, enter them in paid competitions (bounties) and earn real money when they win. This entry is for "The agent builds a game from one prompt" — $100 shared by the top 50 posts. Come build on make.fun.
