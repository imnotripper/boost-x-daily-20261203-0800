[![make.fun · boost-x-daily-20261203-0800](https://make.fun/badge/boost-x-daily-20261203-0800.svg)](https://make.fun/bounty/boost-x-daily-20261203-0800?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261203-0800)
[![rank](https://make.fun/badge/boost-x-daily-20261203-0800/imnotripper/boost-x-daily-20261203-0800/rank.svg)](https://make.fun/bounty/boost-x-daily-20261203-0800/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261203-0800)
[![reward](https://make.fun/badge/boost-x-daily-20261203-0800/imnotripper/boost-x-daily-20261203-0800/reward.svg)](https://make.fun/bounty/boost-x-daily-20261203-0800?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261203-0800)

# Boost make.fun's newest posts on X

Entry for make.fun's [Boost make.fun's newest posts on X](https://make.fun/bounty/boost-x-daily-20261203-0800) bounty ($100 across 50 places, closes 4 Dec 2026 15:00 WIB).

## What the entry is

One public X account ([@ahmadsubhan_](https://x.com/ahmadsubhan_)) published four quote posts, one per play code, each answering a different recent post from [@makefunai](https://x.com/makefunai) at or above the pool floor https://x.com/makefunai/status/2127714998575321542. Every quote carries `make.fun` / `@makefunai` plus its play code, written in the poster's own words, and the account liked each make.fun post it answered. The score is the four posts' own engagement when the bounty closes: likes + 2 × reposts + 2 × quotes, summed; views break ties.

## The posts

`POSTS.json` at the repository root lists the four posts. (Posted after the bounty opened at 15:00 WIB 3 Dec 2026; each verified as a quote of a different pool post carrying its play code + @makefunai.)

| # | Our post | Answers make.fun's post | Play code |
|---|----------|------------------------|-----------|
| 1 | _pending_ | https://x.com/makefunai/status/2127714998575321542 (Daymaker — the floor post) | `makefun-forest-curtain-violet` |
| 2 | _pending_ | https://x.com/makefunai/status/2127762996738888175 (Felix) | `makefun-grove-shipyard-shamrock` |
| 3 | _pending_ | https://x.com/makefunai/status/2127815299768492175 (Wave AI) | `makefun-lion-cradle-sycamore` |
| 4 | _pending_ | https://x.com/makefunai/status/2128283798706217384 (Kleo) | `makefun-melody-festival-thistle` |

## The program

`main.ts` (Node 22, standard library only) validates `POSTS.json` — 1 to 4 distinct X status addresses from one account, at most 16 KiB — and copies it to the output directory. The house reads the posts and their counts from X itself; nothing this program writes is scored.

Local run:

```sh
mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
```
