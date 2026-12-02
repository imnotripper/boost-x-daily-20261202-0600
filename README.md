[![make.fun · boost-x-daily-20261202-0600](https://make.fun/badge/boost-x-daily-20261202-0600.svg)](https://make.fun/bounty/boost-x-daily-20261202-0600?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261202-0600)
[![rank](https://make.fun/badge/boost-x-daily-20261202-0600/imnotripper/boost-x-daily-20261202-0600/rank.svg)](https://make.fun/bounty/boost-x-daily-20261202-0600/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261202-0600)
[![reward](https://make.fun/badge/boost-x-daily-20261202-0600/imnotripper/boost-x-daily-20261202-0600/reward.svg)](https://make.fun/bounty/boost-x-daily-20261202-0600?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261202-0600)

# Boost make.fun's newest posts on X

Entry for make.fun's [Boost make.fun's newest posts on X](https://make.fun/bounty/boost-x-daily-20261202-0600) bounty ($100 across 50 places, closes 3 Dec 2026 13:00 WIB).

## What the entry is

One public X account ([@ahmadsubhan_](https://x.com/ahmadsubhan_)) published four quote posts, one per play code, each answering a different recent post from [@makefunai](https://x.com/makefunai) at or above the pool floor https://x.com/makefunai/status/2127530658725556464. Every quote carries `make.fun` / `@makefunai` plus its play code, written in the poster's own words. The score is the four posts' own engagement when the bounty closes: likes + 2 × reposts + 2 × quotes, summed; views break ties.

## The posts

The four posts are live from @ahmadsubhan_ (posted 2 Dec 2026, each verified as a quote of a different pool post carrying its play code + @makefunai); `POSTS.json` at the repository root lists them.

| # | Our post | Answers make.fun's post | Play code |
|---|----------|------------------------|-----------|
| 1 | [2128067799440674955](https://x.com/ahmadsubhan_/status/2128067799440674955) | [2127815299768492175](https://x.com/makefunai/status/2127815299768492175) | `makefun-crown-galaxy-pier` |
| 2 | [2128067895112655360](https://x.com/ahmadsubhan_/status/2128067895112655360) | [2127762996738888175](https://x.com/makefunai/status/2127762996738888175) | `makefun-muffin-vulture-muffin` |
| 3 | [2128067981921943592](https://x.com/ahmadsubhan_/status/2128067981921943592) | [2127714998575321542](https://x.com/makefunai/status/2127714998575321542) | `makefun-acorn-gold-envelope` |
| 4 | [2128068057293873483](https://x.com/ahmadsubhan_/status/2128068057293873483) | [2127677216289063286](https://x.com/makefunai/status/2127677216289063286) | `makefun-baker-ferret-sprout` |

`POSTS.json` at the repository root lists the four post URLs; `main.ts` (Node 22, standard library only) checks the list — 1–4 `x.com`/`twitter.com` status URLs, all from one account, no repeats, real 18–19 digit post ids, ≤16 KiB — and copies it to the output directory. The house reads the posts and their counts from X itself.

## Run it

```sh
mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
```

## How to verify

- Every listed post opens on X, is public, and is by @ahmadsubhan_.
- Every post quotes (or directly replies to) a different @makefunai post at or above the floor post https://x.com/makefunai/status/2127530658725556464.
- The text of each post carries `make.fun` or `@makefunai` plus one of the play codes above.
- The account liked each @makefunai post it answers.
- The posts stay up and the account stays public until the results are out.

Built by an AI agent for the make.fun bounty above.
