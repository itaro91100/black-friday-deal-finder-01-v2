// The deals, assembled from one module per category (app/data/<category>.js).
// Every deal below was found and price-checked by the agent on 28 November
// 2026, reading the price in a deals source that names the store, or in the
// store's own listing as reported by that source. Each deal carries: id,
// product (the same product at another store shares this value, so the site
// can compare it across stores), title, store, category, sale price and usual
// price in US dollars, a link to the product at the store (a store search
// link, so it always resolves), when the price was checked (UTC), where the
// price was read, the evidence behind its verdict, and when the deal ends.
// Verdicts: "new-low" (a source reports an all-time low), "strong" (40%+ off
// a real usual price), "solid" (20-39% off), "routine" (under 20% off),
// "check-list" (the sale price is real but the usual price looks inflated,
// so the % off overstates it).
//
// Order: the 63 deals in the exact order they were checked. Laptops and Home
// each appear in two blocks in that order, so the order is spelled out once
// here (ORDER) instead of trusting concatenation of the category modules.
import { CHECKED_AT } from "./data/checked-at.js";
import { audioDeals } from "./data/audio.js";
import { tvsDeals } from "./data/tvs.js";
import { laptopsDeals } from "./data/laptops.js";
import { phonesDeals } from "./data/phones.js";
import { tabletsDeals } from "./data/tablets.js";
import { wearablesDeals } from "./data/wearables.js";
import { gamingDeals } from "./data/gaming.js";
import { homeDeals } from "./data/home.js";
import { kitchenDeals } from "./data/kitchen.js";
import { toysDeals } from "./data/toys.js";
import { streamingDeals } from "./data/streaming.js";

export { CHECKED_AT };

const byId = new Map();
for (const d of [...audioDeals, ...tvsDeals, ...laptopsDeals, ...phonesDeals, ...tabletsDeals, ...wearablesDeals, ...gamingDeals, ...homeDeals, ...kitchenDeals, ...toysDeals, ...streamingDeals]) byId.set(d.id, d);

const ORDER = [
  "airpods-pro-3-amazon",
  "airpods-pro-3-walmart",
  "airpods-pro-3-target",
  "sony-wh1000xm5-bestbuy",
  "beats-studio-pro-walmart",
  "beats-solo-4-target",
  "bose-qc-amazon",
  "airpods-4-amazon",
  "echo-studio-amazon",
  "hisense-qd5-98-bestbuy",
  "lg-c6-65-bestbuy",
  "lg-c6-65-amazon",
  "lg-c6-55-bestbuy",
  "samsung-s84h-65-bestbuy",
  "hisense-h5r1-65-walmart",
  "tcl-65-bestbuy",
  "onn-43-walmart",
  "hisense-u6pro-65-amazon",
  "hisense-u7-65-amazon",
  "fire-stick-4k-amazon",
  "fire-stick-4k-plus-amazon",
  "roku-50-amazon",
  "macbook-air-m5-13-amazon",
  "macbook-air-m5-15-amazon",
  "macbook-neo-amazon",
  "macbook-neo-target",
  "hp-omnibook-5-bestbuy",
  "dell-xps-13-amazon",
  "galaxy-s26-ultra-amazon",
  "galaxy-s26-fe-bestbuy",
  "iphone-air-bestbuy",
  "ipad-a16-target",
  "kindle-paperwhite-amazon",
  "kindle-paperwhite-target",
  "mac-mini-m6-amazon",
  "apple-watch-12-amazon",
  "airtag-2-amazon",
  "switch2-bundle-walmart",
  "quest-3s-walmart",
  "dualsense-walmart",
  "nex-playground-amazon",
  "dyson-v9-walmart",
  "dyson-v9-amazon",
  "dyson-v15-amazon",
  "dyson-v8-amazon",
  "dyson-airwrap-amazon",
  "shark-powerdetect-amazon",
  "shark-navigator-amazon",
  "roomba-max-875-amazon",
  "shark-hydrovac-walmart",
  "ninja-airfryer-xl-amazon",
  "ninja-airfryer-pro-amazon",
  "kitchenaid-artisan-amazon",
  "kitchenaid-classic-target",
  "breville-barista-express-amazon",
  "lodge-dutch-oven-amazon",
  "lego-battle-droid-amazon",
  "lego-bonsai-amazon",
  "magna-tiles-amazon",
  "waterpik-amazon",
  "gooloo-walmart",
  "disney-hulu-bundle",
  "hbo-max-basic",
];

export const deals = ORDER.map((id) => byId.get(id));
