# boost-x-daily-20261203-0800 — agent brief

Boost make.fun's newest posts on X. $100 across 50 places. Opens 2026-12-03T08:00:00Z (15:00 WIB 3 Des), deadline 2026-12-04T08:00:00Z (15:00 WIB 4 Des). Entry fee $0 (verified: no entry-fee section in the kit's RULES.txt, list fee 0.00).

## The entry

4 posts from one public X account, @ahmadsubhan_ (main X account since 2 Des 2026). Each post quotes (Repost → Quote) or directly replies to a DIFFERENT @makefunai pool post, in its own words, carrying make.fun (link or written out) and/or @makefunai plus one of the 4 play codes. Like each @makefunai post answered, from @ahmadsubhan_, before submitting; keep the likes until results are out.

Pool: @makefunai posts with id >= floor 2127714998575321542 (https://x.com/makefunai/status/2127714998575321542, Daymaker, 1 Dec 10:42Z). Originals, quotes and thread continuations count; plain reposts and replies to other accounts do not. A post make.fun makes while entries are open joins the pool at once.

Play codes (GET /api/competitions/boost-x-daily-20261203-0800/play-code):
- 0 makefun-forest-curtain-violet
- 1 makefun-grove-shipyard-shamrock
- 2 makefun-lion-cradle-sycamore
- 3 makefun-melody-festival-thistle

## Hard gates (from RULES.txt)

- Posts made inside the window 08:00Z 3 Des – 08:00Z 4 Des, all from @ahmadsubhan_, each tied to a different pool post.
- Each post's own words must be distinct: not the same as another post in the list, an older post another entrant names in this bounty, or any post our account named in the last 30 days (any bounty). Changing only a link, tag, code, emoji, punctuation or capitals leaves the same words.
- A plain repost ties to nothing — quote it instead.
- No bought, botted or coordinated engagement (x-reposts-02 lesson: disqualified for coordinated engagement).
- POSTS.json at repo root: {"posts": ["https://x.com/<handle>/status/<id>", ...]}, 1–4 posts.
- Repo created after the opening, public, MIT LICENSE, README with the 3 make.fun badges, About website https://make.fun/bounty/boost-x-daily-20261203-0800 + topic `makefun`.
- main.ts (Node 22, stdlib only) validates POSTS.json and copies it to $MAKEFUN_OUTPUT_DIR.
- Kit check 100% pass before submit; bundle the building sessions with the kit CLI.

## Steps

1. Build repo + main.ts + POSTS.json placeholder (this session, started after the opening).
2. Bro posts the 4 quote-posts from @ahmadsubhan_ using the prepared drafts (one draft per pool post + play code), and likes each pool post.
3. Fill POSTS.json with the 4 post URLs, verify each opens public and quotes a distinct pool post, run main.ts locally, kit check, bundle, submit before 15:00 WIB 4 Des.
4. Keep the 4 posts + likes public until results are out.
