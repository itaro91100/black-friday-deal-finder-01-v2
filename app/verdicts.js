// Verdicts and money formatting. One job: turn a deal's numbers into the
// words and figures a shopper reads, and keep the verdict scale honest.
export const VERDICTS = {
  "new-low": { label: "★ NEW LOW", blurb: "Cheapest ever reported" },
  strong: { label: "STRONG DEAL", blurb: "40%+ off a real usual price" },
  solid: { label: "SOLID DEAL", blurb: "A real cut of 20–39%" },
  routine: { label: "ROUTINE SALE", blurb: "A small cut — fine, no rush" },
  "check-list": { label: "CHECK THE LIST PRICE", blurb: "Sale price is real, the “was” price looks inflated" },
};

export function money(n) {
  return "$" + n.toLocaleString("en-US", { minimumFractionDigits: n % 1 === 0 ? 0 : 2, maximumFractionDigits: 2 });
}

export function discountPct(deal) {
  return Math.round((1 - deal.price / deal.was) * 100);
}

export function savedAmount(deal) {
  return deal.was - deal.price;
}

export function verdictLabel(deal) {
  return VERDICTS[deal.verdict].label;
}

export function checkedLabel(iso) {
  const d = new Date(iso);
  return d.toLocaleString("en-US", { month: "short", day: "numeric", hour: "numeric", minute: "2-digit", timeZone: "UTC", timeZoneName: "short" });
}
