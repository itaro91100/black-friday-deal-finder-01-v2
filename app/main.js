// Entry point. One job: wire the controls to the filters, route the hash
// (#/ list, #/deal/<id> detail, #/compare) and render the right page.
import { deals } from "./deals.js";
import { uniqueValues, applyFilters, applySort } from "./filters.js";
import { renderStats, renderGrid, renderDetail, renderCompare } from "./render.js";

const beacon = document.getElementById("beacon");
const statsEl = document.getElementById("stats");
const countEl = document.getElementById("count");
const searchEl = document.getElementById("search");
const categoryEl = document.getElementById("category");
const storeEl = document.getElementById("store");
const discountEl = document.getElementById("discount");
const sortEl = document.getElementById("sort");
const newLowsEl = document.getElementById("newlows");

function option(value, label) {
  const o = document.createElement("option");
  o.value = value;
  o.textContent = label;
  return o;
}

function fillSelects() {
  categoryEl.append(option("", "All categories"));
  for (const c of uniqueValues(deals, "category")) categoryEl.append(option(c, c));
  storeEl.append(option("", "All stores"));
  for (const s of uniqueValues(deals, "store")) storeEl.append(option(s, s));
}

function readState() {
  const params = new URLSearchParams(location.hash.slice(2).split("?")[1] || "");
  return {
    query: searchEl.value,
    category: categoryEl.value,
    store: storeEl.value,
    minDiscount: Number(discountEl.value),
    sort: sortEl.value,
    newLowsOnly: newLowsEl.checked,
    hashParams: params,
  };
}

function applyHashParams() {
  const params = new URLSearchParams(location.hash.slice(2).split("?")[1] || "");
  if (params.get("category")) categoryEl.value = params.get("category");
  if (params.get("store")) storeEl.value = params.get("store");
  if (params.get("q")) searchEl.value = params.get("q");
  if (params.get("sort")) sortEl.value = params.get("sort");
}

function renderList() {
  const state = readState();
  const shown = applySort(applyFilters(deals, state), state.sort);
  beacon.innerHTML = renderGrid(shown, deals);
  const clear = document.getElementById("clear-filters");
  if (clear) clear.addEventListener("click", () => {
    searchEl.value = "";
    categoryEl.value = "";
    storeEl.value = "";
    discountEl.value = "0";
    sortEl.value = "pct";
    newLowsEl.checked = false;
    renderList();
  });
  countEl.innerHTML = `Showing <b>${shown.length}</b> of <b>${deals.length}</b> deals — sorted by ${sortEl.options[sortEl.selectedIndex].text.toLowerCase()}.`;
}

function route() {
  const hash = location.hash || "#/";
  const path = hash.slice(2).split("?")[0];
  if (path.startsWith("deal/")) {
    const deal = deals.find((d) => d.id === path.slice(5));
    beacon.innerHTML = deal ? renderDetail(deal, deals) : `<div class="empty"><p>That deal is gone.</p><p><a href="#/">Back to all deals</a></p></div>`;
    countEl.textContent = "";
    window.scrollTo(0, 0);
    return;
  }
  if (path === "compare") {
    beacon.innerHTML = renderCompare(deals);
    countEl.textContent = "";
    window.scrollTo(0, 0);
    return;
  }
  applyHashParams();
  renderList();
}

for (const el of [searchEl, categoryEl, storeEl, discountEl, sortEl, newLowsEl]) {
  el.addEventListener("input", () => {
    if ((location.hash || "#/").startsWith("#/deal/") || location.hash.startsWith("#/compare")) {
      location.hash = "#/";
    }
    renderList();
  });
}

fillSelects();
statsEl.innerHTML = renderStats(deals);
window.addEventListener("hashchange", route);
route();
