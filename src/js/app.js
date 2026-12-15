const CAMPUSES = [
  "University of Mindanao Tagum Campus - Mabini Campus",
  "University of Mindanao Tagum Campus - Visayan Campus"
];

const CATEGORIES = [
  "All Categories",
  "Calculators & Tech",
  "PE & NSTP Uniforms",
  "Lab & Engineering Gear",
  "Textbooks & Reviewers"
];

const INITIAL_LISTINGS = [
  {
    id: "hb-101",
    title: "Casio fx-991EX Classwiz Scientific Calculator",
    category: "Calculators & Tech",
    type: "borrow",
    price: 0,
    depositOrNote: "₱150 refundable deposit • Borrow up to 7 days",
    campus: CAMPUSES[0],
    meetupSpot: "Mabini Campus Main Lobby / Library Entrance",
    condition: "Like New",
    owner: "Maya Santos",
    ownerId: "2024-01842",
    verified: true,
    description: "Solar & battery powered scientific calculator with fresh battery."
  },
  {
    id: "hb-102",
    title: "PATHFit 2 PE Uniform Set (Medium)",
    category: "PE & NSTP Uniforms",
    type: "buy",
    price: 380,
    depositOrNote: "Fixed student price • Ready for campus meetup",
    campus: CAMPUSES[1],
    meetupSpot: "Visayan Campus Covered Court / Student Lounge",
    condition: "Gently Used",
    owner: "Carlo Mendoza",
    ownerId: "2023-01109",
    verified: true,
    description: "Clean one-semester PE set including shirt and jogging pants."
  }
];

const state = {
  listings: [...INITIAL_LISTINGS],
  typeFilter: "all",
  categoryFilter: "All Categories",
  searchQuery: "",
  selectedListingId: null,
  uploadedImageDataUrl: "",
  user: null
};

function $(id) {
  return document.getElementById(id);
}

function escapeHtml(str = "") {
  return String(str)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

let toastTimer = null;
function showToast(message) {
  const toast = $("toast");
  if (!toast) return;
  toast.textContent = message;
  toast.classList.remove("hidden");
  toast.classList.add("show");

  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    toast.classList.remove("show");
    setTimeout(() => toast.classList.add("hidden"), 220);
  }, 2600);
}

function getFilteredListings() {
  return state.listings.filter((item) => {
    const matchesType = state.typeFilter === "all" || item.type === state.typeFilter;
    const matchesCategory =
      state.categoryFilter === "All Categories" || item.category === state.categoryFilter;
    const text = `${item.title} ${item.category} ${item.campus} ${item.meetupSpot} ${item.description}`.toLowerCase();
    const matchesSearch = !state.searchQuery || text.includes(state.searchQuery);
    return matchesType && matchesCategory && matchesSearch;
  });
}

function setTypeFilter(type) {
  state.typeFilter = type;
  document.querySelectorAll("[data-type-filter]").forEach((btn) => {
    btn.classList.toggle("active", btn.getAttribute("data-type-filter") === type);
  });
  renderListings();
}

function setCategoryFilter(category) {
  state.categoryFilter = category;
  renderCategoryPills();
  renderListings();
}

function renderCategoryPills() {
  const container = $("categoryPills");
  if (!container) return;
  container.innerHTML = CATEGORIES.map((cat) => `
    <button type="button" class="category-pill ${state.categoryFilter === cat ? "active" : ""}"
      onclick="setCategoryFilter('${escapeHtml(cat)}')">
      ${escapeHtml(cat)}
    </button>
  `).join("");
}

function renderListings() {
  const grid = $("listingsGrid");
  const countEl = $("resultsCount");
  if (!grid) return;

  const items = getFilteredListings();
  if (countEl) countEl.textContent = `${items.length} items available`;

  if (items.length === 0) {
    grid.innerHTML = `<div class="empty-state"><h3>No items found</h3><p>Try another keyword or reset filters.</p></div>`;
    return;
  }

  grid.innerHTML = items.map((item) => {
    const isBorrow = item.type === "borrow";
    const priceText = isBorrow ? "Borrow (Free)" : `₱${Number(item.price).toLocaleString()}`;
    return `
      <article class="listing-card" onclick="openDetailModal('${escapeHtml(item.id)}')">
        <div class="listing-body">
          <div class="listing-top-row">
            <span class="listing-category">${escapeHtml(item.category)}</span>
            <span class="listing-price">${escapeHtml(priceText)}</span>
          </div>
          <h3 class="listing-title">${escapeHtml(item.title)}</h3>
          <p class="listing-desc">${escapeHtml(item.description)}</p>
          <div class="meta-line"><strong>Campus:</strong> ${escapeHtml(item.campus)}</div>
          <div class="meta-line"><strong>Meetup:</strong> ${escapeHtml(item.meetupSpot)}</div>
        </div>
      </article>
    `;
  }).join("");
}