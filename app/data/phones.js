// Friday Beacon deals: Phones (3 deals). Every deal was found
// and price-checked on 28 November 2026; see ../deals.js for the field
// guide and how the full list's order is assembled.
import { CHECKED_AT } from "./checked-at.js";

export const phonesDeals = [
  {
    id: "galaxy-s26-ultra-amazon",
    product: "Samsung Galaxy S26 Ultra 256GB",
    title: "Samsung Galaxy S26 Ultra 256GB",
    store: "Amazon",
    category: "Phones",
    price: 949.99,
    was: 1399.99,
    url: "https://www.amazon.com/s?k=Samsung+Galaxy+S26+Ultra+256GB",
    checked: CHECKED_AT,
    source: "The Shortcut Black Friday deals, 28 Nov 2026; TradingView/Benzinga, 27 Nov 2026",
    verdict: "solid",
    note: "$450 off Samsung's flagship phone.",
    evidence: "The Shortcut lists $949.99 (was $1,399.99) among Amazon's standouts; TradingView/Benzinga confirms the $450 saving.",
    ends: "Cyber Monday, 30 Nov 2026"
  },
  {
    id: "galaxy-s26-fe-bestbuy",
    product: "Samsung Galaxy S26 FE",
    title: "Samsung Galaxy S26 FE",
    store: "Best Buy",
    category: "Phones",
    price: 499.99,
    was: 699.99,
    url: "https://www.bestbuy.com/site/searchpage.jsp?st=Samsung+Galaxy+S26+FE",
    checked: CHECKED_AT,
    source: "TradingView/Benzinga, 27 Nov 2026",
    verdict: "solid",
    note: "$200 off the Fan Edition phone.",
    evidence: "TradingView/Benzinga reports $499.99, saving shoppers $200.",
    ends: "Doorbusters end 28 Nov 2026"
  },
  {
    id: "iphone-air-bestbuy",
    product: "Apple iPhone Air",
    title: "Apple iPhone Air",
    store: "Best Buy",
    category: "Phones",
    price: 799,
    was: 1099,
    url: "https://www.bestbuy.com/site/searchpage.jsp?st=iPhone+Air",
    checked: CHECKED_AT,
    source: "The Shortcut Black Friday deals, 28 Nov 2026",
    verdict: "solid",
    note: "$300 off Apple's thinnest iPhone.",
    evidence: "The Shortcut lists $799 (was $1,099) among Best Buy's five doorbusters to grab first.",
    ends: "Doorbusters end 28 Nov 2026"
  },
];
