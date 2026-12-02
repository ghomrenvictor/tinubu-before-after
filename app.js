const state = {
  selectedId: "", // Empty by default so nothing is pre-selected
  selectedCategory: "All",
  searchQuery: ""
};

// Elements
const lastUpdatedEl = document.getElementById("last-updated");
const selectEl = document.getElementById("commodity-select");
const searchEl = document.getElementById("search-input");
const categoryFiltersEl = document.getElementById("category-filters");
const featuredEl = document.getElementById("featured-comparison");
const gridEl = document.getElementById("commodities-grid");
const resultsCountEl = document.getElementById("results-count");

function formatNaira(amount) {
  const num = Number(amount);
  if (Number.isNaN(num)) return "₦0";
  const hasDecimals = num % 1 !== 0;
  return "₦" + num.toLocaleString("en-NG", {
    minimumFractionDigits: hasDecimals ? 2 : 0,
    maximumFractionDigits: 2
  });
}

function calculateChange(beforePrice, afterPrice) {
  if (!beforePrice || beforePrice === 0) {
    return { pct: 0, diff: afterPrice - beforePrice, direction: "flat" };
  }
  const diff = afterPrice - beforePrice;
  const pct = (diff / beforePrice) * 100;
  let direction = "flat";
  if (pct > 0.01) direction = "increase";
  else if (pct < -0.01) direction = "decrease";

  return { pct, diff, direction };
}

function formatChangeBadge(change) {
  const sign = change.pct > 0 ? "+" : "";
  const formattedPct = `${sign}${change.pct.toFixed(1)}%`;
  const arrow = change.direction === "increase" ? "▲" : change.direction === "decrease" ? "▼" : "•";
  return `<span class="change-badge ${change.direction}">${arrow} ${formattedPct}</span>`;
}

function getFilteredCommodities() {
  return COMMODITIES.filter((item) => {
    const matchesCategory =
      state.selectedCategory === "All" || item.category === state.selectedCategory;
    const q = state.searchQuery.trim().toLowerCase();
    const matchesSearch =
      !q ||
      item.name.toLowerCase().includes(q) ||
      item.category.toLowerCase().includes(q) ||
      item.unit.toLowerCase().includes(q);
    return matchesCategory && matchesSearch;
  });
}

function renderCategories() {
  const categories = ["All", ...new Set(COMMODITIES.map((c) => c.category))];
  categoryFiltersEl.innerHTML = "";

  categories.forEach((cat) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = `pill-btn ${state.selectedCategory === cat ? "active" : ""}`;
    btn.textContent = cat;
    btn.addEventListener("click", () => {
      state.selectedCategory = cat;
      renderCategories();
      renderAll();
    });
    categoryFiltersEl.appendChild(btn);
  });
}

function renderSelectOptions() {
  const currentValue = state.selectedId;
  selectEl.innerHTML = `<option value="">-- Choose a commodity --</option>`;

  COMMODITIES.forEach((item) => {
    const opt = document.createElement("option");
    opt.value = item.id;
    opt.textContent = `${item.name} (${item.unit})`;
    if (item.id === currentValue) {
      opt.selected = true;
    }
    selectEl.appendChild(opt);
  });
}

function renderFeatured() {
  const item = COMMODITIES.find((c) => c.id === state.selectedId);
  if (!item) {
    featuredEl.innerHTML = `
      <div class="empty-featured-box">
        <h2> Select a Commodity Above or Click Any Card Below</h2>
        <p>Compare prices from before May 29, 2023 against current figures and see the exact percentage change.</p>
      </div>
    `;
    return;
  }

  const change = calculateChange(item.beforePrice, item.afterPrice);
  const diffSign = change.diff > 0 ? "+" : change.diff < 0 ? "-" : "";
  const diffFormatted = `${diffSign}${formatNaira(Math.abs(change.diff))}`;

  featuredEl.innerHTML = `
    <article class="featured-card">
      <div class="featured-header">
        <div>
          <h2 class="featured-title">${item.name}</h2>
          <span class="unit-tag">${item.unit} • ${item.category}</span>
        </div>
        ${formatChangeBadge(change)}
      </div>

      <div class="price-comparison-boxes">
        <div class="price-box">
          <div class="price-box-label">Before (Pre-May 29, 2023)</div>
          <div class="price-box-value">${formatNaira(item.beforePrice)}</div>
        </div>

        <div class="price-box">
          <div class="price-box-label">After (Current / Latest)</div>
          <div class="price-box-value">${formatNaira(item.afterPrice)}</div>
        </div>

        <div class="price-box">
          <div class="price-box-label">Price Difference</div>
          <div class="price-box-value">${diffFormatted}</div>
        </div>
      </div>

      <div class="meta-details">
        <div><strong>Source:</strong> ${item.source}</div>
        <div><strong>Notes:</strong> ${item.notes}</div>
      </div>
    </article>
  `;
}

function renderGrid() {
  const filtered = getFilteredCommodities();
  resultsCountEl.textContent = `${filtered.length} ${filtered.length === 1 ? "item" : "items"}`;

  if (filtered.length === 0) {
    gridEl.innerHTML = `<p class="muted-text">No commodities match your current filter or search.</p>`;
    return;
  }

  gridEl.innerHTML = "";
  filtered.forEach((item) => {
    const change = calculateChange(item.beforePrice, item.afterPrice);
    const isSelected = item.id === state.selectedId;

    const card = document.createElement("article");
    card.className = `commodity-card ${isSelected ? "selected" : ""}`;
    card.tabIndex = 0;
    card.setAttribute("role", "button");
    card.setAttribute("aria-label", `Inspect ${item.name}`);

    card.innerHTML = `
      <div class="card-top">
        <div>
          <h3>${item.name}</h3>
          <span class="muted-text">${item.unit}</span>
        </div>
        ${formatChangeBadge(change)}
      </div>

      <div class="card-prices">
        <div class="card-price-col">
          <span>Before</span>
          <strong>${formatNaira(item.beforePrice)}</strong>
        </div>
        <div class="card-price-col" style="text-align: right;">
          <span>After</span>
          <strong>${formatNaira(item.afterPrice)}</strong>
        </div>
      </div>
    `;

    const selectItem = () => {
      state.selectedId = item.id;
      selectEl.value = item.id;
      renderAll();
      featuredEl.scrollIntoView({ behavior: "smooth", block: "nearest" });
    };

    card.addEventListener("click", selectItem);
    card.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        selectItem();
      }
    });

    gridEl.appendChild(card);
  });
}

function renderAll() {
  renderFeatured();
  renderGrid();
}

async function fetchLiveUsdRate() {
  const usdItem = COMMODITIES.find((c) => c.id === "usd-ngn" && c.isLiveApi);
  if (!usdItem) return;

  try {
    const response = await fetch("https://open.er-api.com/v6/latest/USD");
    if (!response.ok) return;
    const data = await response.json();
    const liveNgn = data?.rates?.NGN;
    if (typeof liveNgn === "number" && liveNgn > 0) {
      usdItem.afterPrice = Number(liveNgn.toFixed(2));
      usdItem.notes = `Live FX rate via ExchangeRate API (fallback baseline: ₦1,370.64).`;
      renderAll();
    }
  } catch {
    // Keep fallback value silently if offline or blocked
  }
}

// Event Listeners
selectEl.addEventListener("change", (e) => {
  if (e.target.value) {
    state.selectedId = e.target.value;
    renderAll();
  }
});

searchEl.addEventListener("input", (e) => {
  state.searchQuery = e.target.value;
  renderGrid();
});

// Initialize
lastUpdatedEl.textContent = `Updated: ${LAST_UPDATED}`;
renderCategories();
renderSelectOptions();
renderAll();
fetchLiveUsdRate();