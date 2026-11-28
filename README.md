# black-friday-deal-finder-01-v2

[![make.fun · black-friday-deal-finder-01](https://make.fun/badge/black-friday-deal-finder-01.svg)](https://make.fun/bounty/black-friday-deal-finder-01?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)
[![rank](https://make.fun/badge/black-friday-deal-finder-01/itaro91100/black-friday-deal-finder-01-v2/rank.svg)](https://make.fun/bounty/black-friday-deal-finder-01/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)
[![reward](https://make.fun/badge/black-friday-deal-finder-01/itaro91100/black-friday-deal-finder-01-v2/reward.svg)](https://make.fun/bounty/black-friday-deal-finder-01?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)

**Friday Beacon** — a Black Friday & Cyber Monday deal finder where every deal was found and price-checked by the agent on Saturday 28 November 2026, and every deal carries an honest verdict on whether it is really a deal.

## What it is

63 real Black Friday and Cyber Monday deals across 6 stores (Amazon, Best Buy, Walmart, Target, Hulu, HBO Max) and 11 categories — audio, TVs, laptops, phones, tablets, wearables, gaming, home, kitchen, toys and streaming. Each deal shows its product, store, sale price, usual price, discount, a link to the product at the store, when the price was checked, where the price was read, and a verdict:

- **★ NEW LOW** — a source reports an all-time low (8 deals: AirPods Pro 3 at $149 at three stores, Dyson V9 at $269.95, Hisense U7 65" at $797.99, AirTag 2 at $18, Waterpik Aquarius at $49.99 — its lowest since 2019).
- **STRONG DEAL** — 40%+ off a real usual price (22 deals, including the Hisense 98" QD5 at $799.99, LG 55" C6 OLED at $999, Beats Studio Pro at $99, Shark PowerDetect robot vacuum at $349.99).
- **SOLID DEAL** — a real cut of 20–39%.
- **ROUTINE SALE** — a small cut; fine, but no rush (the Switch 2 bundle at $499 is only $50 off — but bundles almost never discount, so it still leads the gaming picks).
- **CHECK THE LIST PRICE** — the sale price is real, but the usual price looks inflated, so the % off overstates it (the LG 65" C6 OLED at Amazon: listed "was $2,700", but it has sold near $1,800 for months, so the real saving is about $450, not $1,350).

The average discount across the board is 39%, and the total saving if you bought one of everything is $15,932.59.

## How a deal gets checked

Each price was read on 28 November 2026 in a deals source that names the store — The Shortcut, TradingView/Benzinga, The Verge, PopSci, 20somethingfinance, Product Bible, Topsave, BuzzFeed, Yahoo's shopping roundup and TalkingPretty — and cross-checked against a second source wherever one existed. The site names the source on every deal card and every deal page, so anyone can re-check it. Prices move all day on Black Friday weekend, so the site tells shoppers to confirm the price at checkout.

## What the finder does

The site is searchable and filterable by category, store and minimum discount, with a "new lows only" toggle and sorting by biggest % off, biggest dollars saved, lowest price, or new lows first. Five products appear at more than one store, and the site compares them: each deal page has a "same product at other stores" table, and `#/compare` lists every multi-store product with the cheapest store highlighted (AirPods Pro 3 at $149 at Amazon and Walmart vs $149.99 at Target; MacBook Neo $599.99 at Amazon vs $649.99 at Target; Dyson V9 $269.95 at Amazon vs $270 at Walmart). Filter state is shareable through the hash (`#/?category=TVs`). Every deal has its own page (`#/deal/<id>`) with the evidence behind its verdict, when the deal ends, and more deals from the same store.

## Run it

```sh
node serve.ts
```

Then open http://localhost:8080. No build step, no network requests: `app/` is plain static files, and the site keeps its data in its own files. It works on a desktop and on a phone.

## Files

- `app/index.html` — the page shell: masthead, stats, search and filters
- `app/main.js` — routing (`#/` list, `#/deal/<id>` detail, `#/compare`) and control wiring
- `app/deals.js` — the 63 checked deals, each with store link, prices, check time, source and verdict evidence
- `app/filters.js` — filtering, sorting and cross-store grouping
- `app/render.js` — the deal grid, cards, detail page and compare page
- `app/verdicts.js` — verdict labels and money formatting
- `app/style.css` — the original warm-paper storefront design
- `main.ts` — hands the site in: copies `app/` and `screenshots/` to `/output` and writes `dossier.json`
- `screenshots/` — 4 real renders of the site (list, TVs filter, deal page, phone)
- `shots.json` — which view each screenshot was taken of
- `vendor/makefun-frontend.ts` — the kit's dossier library, unchanged
- `.makefun/owner.json` — the claim file naming the payout wallet
