// =========================================================================
// Application State, Mock Users & Campus Seed Data
// =========================================================================
const CATEGORIES = [
  'All items',
  'Books & notes',
  'Electronics',
  'Lab essentials',
  'Drawing & tools',
  'Others'
];

// Fallback mock users if opened via file:// without a local HTTP server
const FALLBACK_MOCK_USERS = [
  {
    id: 'usr-2026-001',
    name: 'Ashlee Venisse R. Fundal',
    studentId: '149733',
    email: 'ashlee.fundal@gmail.com',
    campusEmail: 'ashlee.fundal@campus.edu.ph',
    password: 'campuspass123',
    program: 'BS Computer Science',
    yearLevel: '2nd Year',
    verified: true,
    preferredMeetupSpot: 'Main Library, entrance'
  },
  {
    id: 'usr-2026-002',
    name: 'Jhulliene Mach D. Diwatin',
    studentId: '149734',
    email: 'jhulliene.diwatin@gmail.com',
    campusEmail: 'jhulliene.diwatin@campus.edu.ph',
    password: 'campuspass123',
    program: 'BS Computer Science',
    yearLevel: '2nd Year',
    verified: true,
    preferredMeetupSpot: 'Main Library, entrance'
  },
  {
    id: 'usr-2026-003',
    name: 'Chloe Reyes',
    studentId: '156789',
    email: 'chloe.reyes@gmail.com',
    campusEmail: 'chloe.reyes@campus.edu.ph',
    password: 'campuspass123',
    program: 'BS Chemistry',
    yearLevel: '3rd Year',
    verified: true,
    preferredMeetupSpot: 'Science Building Lobby'
  },
  {
    id: 'usr-2026-004',
    name: 'Noah Mendoza',
    studentId: '134678',
    email: 'noah.mendoza@gmail.com',
    campusEmail: 'noah.mendoza@campus.edu.ph',
    password: 'campuspass123',
    program: 'BS Architecture',
    yearLevel: '4th Year',
    verified: true,
    preferredMeetupSpot: 'Student Center Lobby'
  },
  {
    id: 'usr-2026-005',
    name: 'Sofia Bautista',
    studentId: '189405',
    email: 'sofia.bautista@gmail.com',
    campusEmail: 'sofia.bautista@campus.edu.ph',
    password: 'campuspass123',
    program: 'BS Computer Science',
    yearLevel: '2nd Year',
    verified: true,
    preferredMeetupSpot: 'Main Library, entrance'
  }
];

const state = {
  currentSpace: 'browse', // 'browse' | 'listings' | 'matches' | 'meetups' | 'saved'
  typeFilter: 'All', // 'All' | 'Borrow' | 'Lend' | 'Buy / Sell'
  categoryFilter: 'All items',
  sortBy: 'recent', // 'recent' | 'title' | 'price-low'
  searchQuery: '',
  currentUser: null, // { id, name, handle, studentId, program }
  mockUsers: [...FALLBACK_MOCK_USERS],
  savedItemIds: [],
  matchedItemIds: [1, 3],
  dismissedItemIds: [],
  items: [
    {
      id: 1,
      title: 'Casio fx-991ES Plus Scientific Calculator',
      category: 'Electronics',
      type: 'Borrow',
      listingSubType: 'Borrow',
      price: null,
      deposit: 'Student ID check · Up to 3 days',
      condition: 'Working great, solar + battery backup',
      owner: 'Liam Santos',
      department: 'BS Civil Engineering',
      campusSpot: 'Main Library, entrance',
      postedAgo: '2h ago',
      imageUrl: null,
      art: 'calculator'
    },
    {
      id: 2,
      title: 'Organic Chemistry Lab Coat (Medium)',
      category: 'Lab essentials',
      type: 'Borrow',
      listingSubType: 'Lend',
      price: null,
      deposit: 'Return before Friday 5 PM',
      condition: 'Freshly washed, clean cuffs',
      owner: 'Chloe Reyes',
      department: 'BS Chemistry',
      campusSpot: 'Science Building Lobby',
      postedAgo: '4h ago',
      imageUrl: null,
      art: 'labcoat'
    },
    {
      id: 3,
      title: 'Architectural Drafting T-Square & Set Squares',
      category: 'Drawing & tools',
      type: 'Buy / Sell',
      listingSubType: 'Buy / Sell',
      price: 350,
      deposit: null,
      condition: 'Minor ruler wear, edges straight',
      owner: 'Noah Mendoza',
      department: 'BS Architecture',
      campusSpot: 'Student Center Lobby',
      postedAgo: '1d ago',
      imageUrl: null,
      art: 'drafting'
    },
    {
      id: 4,
      title: 'Data Structures & Algorithms Lecture Notes + Workbook',
      category: 'Books & notes',
      type: 'Borrow',
      listingSubType: 'Borrow',
      price: null,
      deposit: '1 week loan',
      condition: 'Highlighted key chapters, intact binding',
      owner: 'Sofia Bautista',
      department: 'BS Computer Science',
      campusSpot: 'Main Library, entrance',
      postedAgo: '1d ago',
      imageUrl: null,
      art: 'book'
    }
  ],
  userListings: [],
  matches: [
    {
      itemId: 1,
      title: 'Casio fx-991ES Plus Scientific Calculator',
      peerName: 'Liam Santos',
      imageUrl: null,
      art: 'calculator',
      defaultSpot: 'Main Library, entrance',
      defaultTime: 'Today · 3:00 PM'
    },
    {
      itemId: 3,
      title: 'Architectural Drafting T-Square & Set Squares',
      peerName: 'Noah Mendoza',
      imageUrl: null,
      art: 'drafting',
      defaultSpot: 'Student Center Lobby',
      defaultTime: 'Tomorrow · 1:30 PM'
    }
  ],
  meetups: [
    {
      id: 'm-1',
      title: 'Casio fx-991ES Plus Scientific Calculator',
      peerName: 'Liam Santos',
      location: 'Main Library, entrance',
      timeSlot: 'Today · 4:00 PM',
      status: 'Confirmed'
    },
    {
      id: 'm-2',
      title: 'Organic Chemistry Lab Coat (Medium)',
      peerName: 'Chloe Reyes',
      location: 'Science Building Lobby',
      timeSlot: 'Tomorrow · 10:30 AM',
      status: 'Confirmed'
    }
  ]
};

let toastTimer = null;

async function loadMockUsers() {
  try {
    const response = await fetch('src/data/mockUsers.json', { cache: 'no-store' });
    if (!response.ok) return;
    const data = await response.json();
    if (data && Array.isArray(data.users) && data.users.length > 0) {
      state.mockUsers = data.users;
    }
  } catch (_) {
    // Keep FALLBACK_MOCK_USERS when running without an HTTP server or with a different filename
  }
}

// =========================================================================
// Formatting & Visual Helpers
// =========================================================================
function escapeHtml(str) {
  return String(str ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

const CATEGORY_DEFAULT_IMAGES = {
  'Books & notes': 'src/assets/images/books-notes.png',
  'Electronics': 'src/assets/images/electronics.png',
  'Lab essentials': 'src/assets/images/lab-essentials.png',
  'Drawing & tools': 'src/assets/images/drawing-tools.png',
  'Others': 'src/assets/images/others.png'
};

function getDefaultImageForCategory(category) {
  return CATEGORY_DEFAULT_IMAGES[category] || CATEGORY_DEFAULT_IMAGES['Others'];
}

function getItemVisualHtml(item, boxClass = 'w-16 h-16 rounded-2xl') {
  const title = item && item.title ? item.title : 'Campus item';
  const resolvedSrc = (item && item.imageUrl) || getDefaultImageForCategory(item && item.category);
  const fallbackPlaceholder = 'data:image/svg+xml,%3Csvg%20xmlns%3D%27http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%27%20viewBox%3D%270%200%20600%20400%27%3E%3Crect%20width%3D%27600%27%20height%3D%27400%27%20fill%3D%27%23E7EFE9%27%2F%3E%3Cg%20fill%3D%27%23fff%27%20stroke%3D%27%23265339%27%20stroke-width%3D%2710%27%20stroke-linecap%3D%27round%27%20stroke-linejoin%3D%27round%27%3E%3Crect%20x%3D%27200%27%20y%3D%27110%27%20width%3D%27200%27%20height%3D%27160%27%20rx%3D%2716%27%2F%3E%3Ccircle%20cx%3D%27260%27%20cy%3D%27170%27%20r%3D%2718%27%20fill%3D%27%23E7EFE9%27%2F%3E%3Cpath%20d%3D%27M215%20258l60-50%2040%2030%2040-40%2030%2060%27%20fill%3D%27none%27%2F%3E%3C%2Fg%3E%3C%2Fsvg%3E';

  return `
    <div class="${boxClass} bg-paperSubtle border border-line overflow-hidden flex items-center justify-center shrink-0">
      <img
        src="${escapeHtml(resolvedSrc)}"
        alt="${escapeHtml(title)}"
        onerror="this.onerror=null;this.src='${fallbackPlaceholder}';"
        class="w-full h-full object-cover"
      />
    </div>
  `;
}

function getMatchPreviewHtml(match) {
  return getItemVisualHtml(match, 'w-24 h-24 sm:w-28 sm:h-28 rounded-2xl');
}

// =========================================================================
// Toast Notification & Navigation Controls
// =========================================================================
function showToast(msg, action = null) {
  const bar = document.getElementById('statusToastBar');
  const text = document.getElementById('statusToastText');
  const actionBtn = document.getElementById('toastActionBtn');
  if (!bar || !text) return;

  text.textContent = msg;
  bar.classList.remove('hidden');

  if (actionBtn) {
    if (action) {
      actionBtn.textContent = action.label;
      actionBtn.classList.remove('hidden');
      actionBtn.onclick = () => action.onClick();
    } else {
      actionBtn.classList.add('hidden');
      actionBtn.onclick = null;
    }
  }

  if (toastTimer) clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    hideToast();
  }, action ? 8000 : 4200);
}

function hideToast() {
  const bar = document.getElementById('statusToastBar');
  if (bar) bar.classList.add('hidden');
  if (toastTimer) {
    clearTimeout(toastTimer);
    toastTimer = null;
  }
}


function syncSearchQuery(value) {
  state.searchQuery = value;
  const desktopSearch = document.getElementById('searchInput');
  const mobileSearch = document.getElementById('mobileSearchInput');
  const clearSearchBtn = document.getElementById('clearSearchBtn');
  const mobileClearSearchBtn = document.getElementById('mobileClearSearchBtn');

  if (desktopSearch && desktopSearch.value !== value) desktopSearch.value = value;
  if (mobileSearch && mobileSearch.value !== value) mobileSearch.value = value;
  const hasQuery = Boolean(value.trim());
  clearSearchBtn?.classList.toggle('hidden', !hasQuery);
  mobileClearSearchBtn?.classList.toggle('hidden', !hasQuery);
}

function setSpaceNav(space, options = {}) {
  const { resetFilters = false, scrollToFeed = false } = options;
  state.currentSpace = space;

  if (resetFilters) {
    state.typeFilter = 'All';
    state.categoryFilter = 'All items';
    state.sortBy = 'recent';
    syncSearchQuery('');
    const sortSelect = document.getElementById('sortSelect');
    if (sortSelect) sortSelect.value = 'recent';
    document.querySelectorAll('.type-tab').forEach(tabBtn => {
      const isAll = tabBtn.getAttribute('data-type-filter') === 'All';
      tabBtn.className = `type-tab inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl text-xs sm:text-sm transition cursor-pointer ${
        isAll
          ? 'font-semibold bg-paperCard text-ink shadow-xs'
          : 'font-medium text-inkMuted hover:text-ink'
      }`;
    });
    renderCategoryFilters();
  }

  document.querySelectorAll('.nav-item').forEach(btn => {
    const isActive = btn.getAttribute('data-nav') === space;
    btn.className = `nav-item w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-sm transition cursor-pointer ${
      isActive
        ? 'font-semibold bg-sageSoft text-sage'
        : 'font-medium text-inkMuted hover:text-ink hover:bg-paperSubtle'
    }`;
  });

  closeMobileDrawer();
  syncSpaceModeUI();
  renderAll();

  if (scrollToFeed) {
    const feedSection = document.getElementById('feed-section');
    if (feedSection) {
      feedSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
      feedSection.focus({ preventScroll: true });
    }
  }
}

function openBrowseFeed(shouldScroll = false, resetFilters = false) {
  setSpaceNav('browse', { resetFilters, scrollToFeed: shouldScroll });
}

function openMeetupsView() {
  setSpaceNav('meetups');
}

function syncSpaceModeUI() {
  const hero = document.getElementById('heroBanner');
  const filterBar = document.getElementById('filterControlsBar');
  const chipsRow = document.getElementById('categoryChipsRow');
  const countCampusRow = document.getElementById('countCampusRow');
  const titleEl = document.getElementById('viewTitle');
  const subtitleEl = document.getElementById('viewSubtitle');

  if (state.currentSpace === 'browse') {
    hero?.classList.remove('hidden');
    filterBar?.classList.remove('hidden');
    chipsRow?.classList.remove('hidden');
    countCampusRow?.classList.remove('hidden');
    if (titleEl) titleEl.textContent = 'Explore items';
    if (subtitleEl) subtitleEl.textContent = 'Fresh listings shared across campus today.';
  } else if (state.currentSpace === 'listings') {
    hero?.classList.add('hidden');
    filterBar?.classList.remove('hidden');
    chipsRow?.classList.remove('hidden');
    countCampusRow?.classList.remove('hidden');
    if (titleEl) titleEl.textContent = 'My listings';
    if (subtitleEl) subtitleEl.textContent = 'Your unused essentials, someone else’s fresh start.';
  } else if (state.currentSpace === 'matches') {
    hero?.classList.add('hidden');
    filterBar?.classList.add('hidden');
    chipsRow?.classList.add('hidden');
    countCampusRow?.classList.add('hidden');
    if (titleEl) titleEl.textContent = 'My matches';
    if (subtitleEl) subtitleEl.textContent = 'You’ve found your people. Take the next step.';
  } else if (state.currentSpace === 'meetups') {
    hero?.classList.add('hidden');
    filterBar?.classList.add('hidden');
    chipsRow?.classList.add('hidden');
    countCampusRow?.classList.add('hidden');
    if (titleEl) titleEl.textContent = 'Meetups';
    if (subtitleEl) subtitleEl.textContent = 'A clear plan. A friendly handoff.';
  } else if (state.currentSpace === 'saved') {
    hero?.classList.add('hidden');
    filterBar?.classList.remove('hidden');
    chipsRow?.classList.remove('hidden');
    countCampusRow?.classList.remove('hidden');
    if (titleEl) titleEl.textContent = 'Saved items';
    if (subtitleEl) subtitleEl.textContent = 'The things you’re keeping an eye on.';
  }

    const backBar = document.getElementById('mobileBackBar');
  if (backBar) {
    backBar.classList.toggle('hidden', state.currentSpace === 'browse');
  }
}

function syncScrollTopButton() {
  const btn = document.getElementById('scrollTopBtn');
  if (!btn) return;
  if (window.scrollY > 320) {
    btn.classList.remove('hidden');
  } else {
    btn.classList.add('hidden');
  }
}

// =========================================================================
// Filtering & Sorting Pipeline
// =========================================================================
function renderCategoryFilters() {
  const row = document.getElementById('categoryChipsRow');
  if (!row) return;

  row.innerHTML = CATEGORIES.map(cat => {
    const active = state.categoryFilter === cat;
    return `
      <button
        type="button"
        data-category="${escapeHtml(cat)}"
        class="cat-chip px-3.5 py-1.5 rounded-full text-xs sm:text-sm font-medium whitespace-nowrap border transition cursor-pointer ${
          active
            ? 'bg-sage text-onSage border-sage font-semibold shadow-2xs'
            : 'bg-paperCard text-inkMuted hover:text-ink border-line hover:bg-paperSubtle'
        }"
      >
        ${escapeHtml(cat)}
      </button>
    `;
  }).join('');

  row.querySelectorAll('.cat-chip').forEach(btn => {
    btn.addEventListener('click', () => {
      state.categoryFilter = btn.getAttribute('data-category');
      renderCategoryFilters();
      renderItems();
    });
  });
}

function setTypeFilter(typeVal) {
  state.typeFilter = typeVal;
  document.querySelectorAll('.type-tab').forEach(btn => {
    const active = btn.getAttribute('data-type-filter') === typeVal;
    btn.className = `type-tab inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl text-xs sm:text-sm transition cursor-pointer ${
      active
        ? 'font-semibold bg-paperCard text-ink shadow-xs'
        : 'font-medium text-inkMuted hover:text-ink'
    }`;
  });
  renderItems();
}

function getFilteredAndSortedItems(sourceList) {
  const q = state.searchQuery.trim().toLowerCase();

  const filtered = sourceList.filter(item => {
    if (state.dismissedItemIds.includes(item.id)) return false;
    if (state.typeFilter !== 'All') {
      const itemTabType = item.listingSubType === 'Lend' ? 'Lend' : item.type;
      if (itemTabType !== state.typeFilter) return false;
    }
    if (state.categoryFilter !== 'All items' && item.category !== state.categoryFilter) return false;
    if (q) {
      const hay = `${item.title} ${item.category} ${item.owner} ${item.department} ${item.campusSpot} ${item.condition}`.toLowerCase();
      if (!hay.includes(q)) return false;
    }
    return true;
  });

  const sorted = [...filtered];
  if (state.sortBy === 'title') {
    sorted.sort((a, b) => a.title.localeCompare(b.title));
  } else if (state.sortBy === 'price-low') {
    sorted.sort((a, b) => (a.price ?? 0) - (b.price ?? 0));
  }
  return sorted;
}

// =========================================================================
// View & Card Renderers
// =========================================================================
function renderListingsEmptyState() {
  return `
    <div class="rounded-3xl border border-dashed border-lineDashed bg-paperCard/60 px-6 py-16 sm:py-20 text-center flex flex-col items-center justify-center">
      <div class="w-12 h-12 rounded-2xl bg-sageSoft text-sage font-bold flex items-center justify-center mb-4 border border-line">
        📋
      </div>
      <h3 class="text-2xl font-bold text-ink tracking-tight">No essentials here just yet</h3>
      <p class="text-sm sm:text-base text-inkMuted mt-2 max-w-md">
        Try a different search or post what you’re looking for.
      </p>
      <button
        id="emptyPostFirstItemBtn"
        type="button"
        class="mt-6 px-6 py-3 rounded-xl bg-sage hover:bg-sageHover text-onSage text-sm font-semibold shadow-xs transition cursor-pointer"
      >
        Post your first item
      </button>
    </div>
  `;
}

function renderSavedEmptyState() {
  return `
    <div class="rounded-3xl border border-dashed border-lineDashed bg-paperCard/60 px-6 py-16 sm:py-20 text-center flex flex-col items-center justify-center">
      <div class="w-12 h-12 rounded-2xl bg-sageSoft text-sage font-bold flex items-center justify-center mb-4 border border-line">
        ♡
      </div>
      <h3 class="text-2xl font-bold text-ink tracking-tight">Keep your favorites close</h3>
      <p class="text-sm sm:text-base text-inkMuted mt-2 max-w-md">
        Tap the heart on any item to save it for later.
      </p>
      <button
        id="emptyBrowseAllItemsBtn"
        type="button"
        class="mt-6 px-6 py-3 rounded-xl bg-sage hover:bg-sageHover text-onSage text-sm font-semibold shadow-xs transition cursor-pointer"
      >
        Browse all items
      </button>
    </div>
  `;
}

function renderMatchesView(container) {
  const activeMatches = state.matches.filter(m => state.matchedItemIds.includes(m.itemId));

  if (activeMatches.length === 0) {
    container.innerHTML = `
      <div class="rounded-3xl border border-dashed border-lineDashed bg-paperCard/60 px-6 py-14 text-center space-y-3">
        <h3 class="text-xl font-bold text-ink">No campus matches yet</h3>
        <p class="text-sm text-inkMuted max-w-md mx-auto">
          Connect with a peer on any listing in Browse items to start a match and coordinate a campus handoff.
        </p>
        <button
          id="emptyMatchBrowseBtn"
          type="button"
          class="mt-2 px-5 py-2.5 rounded-xl bg-sage hover:bg-sageHover text-onSage text-sm font-semibold transition cursor-pointer"
        >
          Browse items
        </button>
      </div>
    `;
    document.getElementById('emptyMatchBrowseBtn')?.addEventListener('click', () => openBrowseFeed(true, true));
    return;
  }

  container.innerHTML = `
    <div class="space-y-4">
      ${activeMatches.map(m => `
        <div class="rounded-3xl bg-paperCard border border-line p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center gap-5 shadow-xs">
          ${getMatchPreviewHtml(m)}
          <div class="min-w-0 flex-1 space-y-1.5">
            <div class="text-[11px] font-bold uppercase tracking-wider text-sage">
              IT’S A CAMPUS MATCH
            </div>
            <h3 class="text-xl sm:text-2xl font-extrabold text-ink tracking-tight">
              ${escapeHtml(m.title)}
            </h3>
            <p class="text-sm text-inkMuted">
              ${escapeHtml(m.peerName)} is ready to connect. Skip the awkward intro and arrange a handoff.
            </p>
            <div class="pt-2 flex flex-wrap items-center gap-2">
              <button
                type="button"
                data-match-item-id="${m.itemId}"
                class="plan-meetup-btn inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-sage hover:bg-sageHover text-onSage text-sm font-semibold shadow-xs transition cursor-pointer"
              >
                <span>Plan a meetup</span>
                <span aria-hidden="true">→</span>
              </button>
              <button
                type="button"
                data-cancel-match-id="${m.itemId}"
                class="cancel-match-btn px-4 py-2.5 rounded-xl bg-paperSubtle hover:bg-paperHover text-ink text-sm font-semibold transition cursor-pointer"
              >
                Cancel match
              </button>
            </div>
          </div>
        </div>
      `).join('')}
    </div>
  `;
  container.querySelectorAll('.cancel-match-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      openCancelMatchModal(Number(btn.getAttribute('data-cancel-match-id')));
    });
  });

  container.querySelectorAll('.plan-meetup-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const itemId = Number(btn.getAttribute('data-match-item-id'));
      const matchObj = state.matches.find(x => x.itemId === itemId);
      openPlanMeetupModal(matchObj || {
        title: 'Campus item',
        peerName: 'Peer',
        defaultSpot: 'Main Library, entrance',
        defaultTime: 'Today · 3:00 PM'
      });
    });
  });
}

function renderMeetupsView(container) {
  if (state.meetups.length === 0) {
    container.innerHTML = `
      <div class="rounded-3xl border border-dashed border-lineDashed bg-paperCard/60 px-6 py-14 text-center space-y-2">
        <h3 class="text-xl font-bold text-ink">No meetups scheduled yet</h3>
        <p class="text-sm text-inkMuted">Plan a handoff from your campus matches to see it here.</p>
      </div>
    `;
    return;
  }

  container.innerHTML = `
    <div class="space-y-4">
      ${state.meetups.map(meetup => `
        <div class="rounded-3xl bg-paperCard border border-line p-5 sm:p-6 flex items-start justify-between gap-4 shadow-xs">
          <div class="flex items-start gap-4 min-w-0">
            <div class="w-14 h-14 sm:w-16 sm:h-16 rounded-2xl bg-sageSoft border border-line overflow-hidden flex items-center justify-center shrink-0 text-xl">
              <img src="src/assets/icons/location-icon.png" alt="" class="w-6 h-6 object-contain shrink-0 icon-tint-sage" />
            </div>
            <div class="min-w-0 space-y-1">
              <h3 class="text-lg sm:text-xl font-extrabold text-ink tracking-tight">
                ${escapeHtml(meetup.title)}
              </h3>
              <p class="text-sm text-inkMuted">
                with ${escapeHtml(meetup.peerName)}
              </p>
              <div class="pt-1.5 space-y-1 text-xs sm:text-sm text-inkMuted">
                <div class="flex items-center gap-2">
                  <img src="src/assets/icons/location-icon.png" alt="" class="w-3.5 h-3.5 object-contain shrink-0 icon-tint-sage" />
                  <span>${escapeHtml(meetup.location)}</span>
                </div>
                <div class="flex items-center gap-2">
                  <span>🕒</span>
                  <span>${escapeHtml(meetup.timeSlot)}</span>
                </div>
              </div>
            </div>
          </div>

          <div class="flex flex-col items-end gap-2 shrink-0">
            <span class="px-3 py-1 rounded-full bg-sageSoft text-sage text-xs font-semibold inline-flex items-center gap-1">
              <span>✓</span>
              <span>${escapeHtml(meetup.status || 'Confirmed')}</span>
            </span>
            <button
              type="button"
              data-cancel-meetup-id="${escapeHtml(String(meetup.id))}"
              class="cancel-meetup-btn mt-12 px-3 py-1.5 rounded-xl bg-paperSubtle hover:bg-paperHover text-ink text-xs font-semibold transition cursor-pointer"
            >
              Cancel meetup
            </button>
          </div>
        </div>
      `).join('')}
    </div>
  `;

    container.querySelectorAll('.cancel-meetup-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const meetup = state.meetups.find(m => String(m.id) === btn.getAttribute('data-cancel-meetup-id'));
      if (meetup) openCancelMeetupModal(meetup);
    });
  });
}

const TYPE_TAG_STYLES = {
  'Borrow': { dot: 'bg-[#2F7DB8]', cls: 'bg-[#E1EEF8] text-[#134B73] border-[#B9D5EC] dark:bg-[#1B3350] dark:text-[#9CC4F0] dark:border-[#2F4F78]' },
  'Lend': { dot: 'bg-[#2E8B57]', cls: 'bg-[#E1F3E8] text-[#17613A] border-[#B5DEC3] dark:bg-[#1B3A2B] dark:text-[#8FD1A8] dark:border-[#2C5A41]' },
  'Buy / Sell': { dot: 'bg-[#D98A1F]', cls: 'bg-[#FDF0D9] text-[#7A4A0C] border-[#F0D3A0] dark:bg-[#3A2D14] dark:text-[#F0C878] dark:border-[#5A4520]' }
};

function renderItemCard(item) {
  const isSaved = state.savedItemIds.includes(item.id);
  const displayType = item.listingSubType === 'Lend' ? 'Lend' : item.type;
  const isBorrowOrLend = displayType === 'Borrow' || displayType === 'Lend';
  const tagStyle = TYPE_TAG_STYLES[displayType] || TYPE_TAG_STYLES['Buy / Sell'];
  const priceText = isBorrowOrLend ? '' : `₱${Number(item.price || 0).toLocaleString()}`;

  return `
    <article
      data-item-id="${item.id}"
      class="item-card rounded-3xl bg-paperCard border border-line hover:border-sage/50 p-5 flex flex-col justify-between gap-4 shadow-xs hover:shadow-card transition cursor-pointer"
    >
      <div class="space-y-3.5">
        <div class="relative w-full">
          ${getItemVisualHtml(item, 'w-full h-36 sm:h-40 rounded-2xl')}

          <div class="absolute top-3 left-3 right-3 flex items-center justify-between gap-2 pointer-events-none">
            <span class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full border text-xs font-bold shadow-2xs ${tagStyle.cls}">
              <span class="w-1.5 h-1.5 rounded-full ${tagStyle.dot}" aria-hidden="true"></span>
              <span>${escapeHtml(displayType)}</span>
              ${priceText ? `<span class="font-extrabold">· ${escapeHtml(priceText)}</span>` : ''}
            </span>
            <button
              type="button"
              data-save-id="${item.id}"
              aria-label="${isSaved ? 'Remove from saved' : 'Save item'}"
              class="save-item-btn pointer-events-auto w-9 h-9 rounded-full border border-line bg-paperCard/95 hover:bg-paperSubtle flex items-center justify-center text-base shadow-2xs transition cursor-pointer ${
                isSaved ? 'text-sage bg-sageSoft' : 'text-inkMuted'
              }"
            >
              ${isSaved ? '♥' : '♡'}
            </button>
          </div>
        </div>

        <div>
          <div class="text-[11px] font-semibold uppercase tracking-wider text-inkMuted">
            ${escapeHtml(item.category)} · ${escapeHtml(item.postedAgo)}
          </div>
          <h3 class="text-lg font-bold text-ink leading-snug mt-0.5">
            ${escapeHtml(item.title)}
          </h3>
          <p class="text-xs sm:text-sm text-inkMuted mt-1">
            ${escapeHtml(item.condition)}
          </p>
        </div>
      </div>

      <div class="pt-3 border-t border-line flex items-center justify-between gap-2 text-xs text-inkMuted">
        <div class="min-w-0">
          <div class="font-semibold text-ink truncate">${escapeHtml(item.owner)}</div>
          <div class="truncate flex items-center gap-1 mt-0.5">
            <img src="src/assets/icons/location-icon.png" alt="" class="w-3.5 h-3.5 object-contain shrink-0 icon-tint-sage" />
            <span class="truncate">${escapeHtml(item.campusSpot)}</span>
          </div>
        </div>
        <button
          type="button"
          data-request-id="${item.id}"
          class="request-item-btn px-3.5 py-2 rounded-xl bg-sage hover:bg-sageHover text-onSage font-semibold shrink-0 transition cursor-pointer"
        >
          ${displayType === 'Borrow' ? 'Match/Offer item' : displayType === 'Lend' ? 'Request borrow' : 'Inquire'}
        </button>
      </div>
    </article>
  `;
}

function renderItems() {
  const container = document.getElementById('feedContainer');
  const countLabel = document.getElementById('resultsCountLabel');
  if (!container) return;

  if (state.currentSpace === 'matches') {
    renderMatchesView(container);
    return;
  }

  if (state.currentSpace === 'meetups') {
    renderMeetupsView(container);
    return;
  }

  if (state.currentSpace === 'listings') {
    const filteredUserListings = getFilteredAndSortedItems(state.userListings);
    if (countLabel) {
      countLabel.textContent = `${filteredUserListings.length} ${filteredUserListings.length === 1 ? 'essential' : 'essentials'} to discover`;
    }

    if (filteredUserListings.length === 0) {
      container.innerHTML = renderListingsEmptyState();
      document.getElementById('emptyPostFirstItemBtn')?.addEventListener('click', openPostItemModal);
      return;
    }

    container.innerHTML = `
    <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
      ${filteredUserListings.map(item => `
        <div class="space-y-2">
          ${renderItemCard(item)}
          <button
            type="button"
            data-delete-listing-id="${item.id}"
            class="delete-listing-btn w-full px-4 py-2.5 rounded-xl border border-line bg-paperCard hover:bg-paperSubtle text-red-600 dark:text-red-400 text-sm font-semibold transition cursor-pointer"
          >
            Delete listing
          </button>
        </div>
      `).join('')}
    </div>
  `;
  attachItemCardListeners(container);
  container.querySelectorAll('.delete-listing-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      deleteListing(Number(btn.getAttribute('data-delete-listing-id')));
    });
  });
    return;
  }

  if (state.currentSpace === 'saved') {
    const savedList = state.items.filter(item => state.savedItemIds.includes(item.id));
    const filteredSaved = getFilteredAndSortedItems(savedList);
    if (countLabel) {
      countLabel.textContent = `${filteredSaved.length} ${filteredSaved.length === 1 ? 'essential' : 'essentials'} to discover`;
    }

    if (filteredSaved.length === 0) {
      container.innerHTML = renderSavedEmptyState();
      document.getElementById('emptyBrowseAllItemsBtn')?.addEventListener('click', () => {
        openBrowseFeed(true, true);
      });
      return;
    }

    container.innerHTML = `
      <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
        ${filteredSaved.map(renderItemCard).join('')}
      </div>
    `;
    attachItemCardListeners(container);
    return;
  }

  const filteredBrowse = getFilteredAndSortedItems(state.items);
  if (countLabel) {
    countLabel.textContent = `${filteredBrowse.length} ${filteredBrowse.length === 1 ? 'essential' : 'essentials'} to discover`;
  }

  if (filteredBrowse.length === 0) {
    container.innerHTML = `
      <div class="rounded-3xl border border-dashed border-line bg-paperCard px-6 py-14 text-center space-y-3">
        <h3 class="text-lg font-bold text-ink">No matching items found</h3>
        <p class="text-sm text-inkMuted">Try clearing your search or switching categories.</p>
        <button
          id="resetFiltersBtn"
          type="button"
          class="px-4 py-2 rounded-xl bg-sage hover:bg-sageHover text-onSage text-xs font-semibold transition cursor-pointer"
        >
          Reset filters
        </button>
      </div>
    `;
    document.getElementById('resetFiltersBtn')?.addEventListener('click', () => {
      openBrowseFeed(false, true);
    });
    return;
  }

  container.innerHTML = `
    <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
      ${filteredBrowse.map(renderItemCard).join('')}
    </div>
  `;
  attachItemCardListeners(container);
}

function dismissItemAndMatch(item) {
  if (!item) return;

  const wasDismissed = state.dismissedItemIds.includes(item.id);
  const wasMatched = state.matchedItemIds.includes(item.id);
  const hadMatchEntry = state.matches.some(m => m.itemId === item.id);

  if (!wasDismissed) state.dismissedItemIds.push(item.id);
  if (!wasMatched) state.matchedItemIds.push(item.id);
  if (!hadMatchEntry) {
    state.matches.unshift({
      itemId: item.id,
      title: item.title,
      peerName: item.owner,
      imageUrl: item.imageUrl || null,
      art: item.art,
      defaultSpot: item.campusSpot,
      defaultTime: 'Today · 3:30 PM'
    });
  }

  renderAll();

  showToast(
    `"${item.title}" removed from active view and added to Campus Matches.`,
    {
      label: 'Undo',
      onClick: () => {
      state.dismissedItemIds = state.dismissedItemIds.filter(id => id !== item.id);
      if (!wasMatched) {
        state.matchedItemIds = state.matchedItemIds.filter(id => id !== item.id);
      }
      if (!hadMatchEntry) {
        state.matches = state.matches.filter(m => m.itemId !== item.id);
      }
      renderAll();
      showToast(`Restored "${item.title}".`);
      }
    }
  );
}

function attachItemCardListeners(container) {
  container.querySelectorAll('.save-item-btn').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      const id = Number(btn.getAttribute('data-save-id'));
      toggleSaveItem(id);
    });
  });

  container.querySelectorAll('.request-item-btn').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      const id = Number(btn.getAttribute('data-request-id'));
      const item = [...state.items, ...state.userListings].find(i => i.id === id);
      if (item) dismissItemAndMatch(item);
    });
  });

  container.querySelectorAll('.item-card').forEach(card => {
    card.addEventListener('click', () => {
      const id = Number(card.getAttribute('data-item-id'));
      const item = [...state.items, ...state.userListings].find(i => i.id === id);
      if (item) openItemDetailModal(item);
    });
  });
}

function toggleSaveItem(itemId) {
  const idx = state.savedItemIds.indexOf(itemId);
  if (idx >= 0) {
    state.savedItemIds.splice(idx, 1);
    showToast('Removed item from Saved items');
  } else {
    state.savedItemIds.push(itemId);
    showToast('Saved item for later');
  }
  renderCounts();
  renderItems();
}

function renderRailMeetups() {
  const rail = document.getElementById('railMeetupsList');
  if (!rail) return;

  rail.innerHTML = state.meetups.slice(0, 2).map(m => `
    <div class="rounded-2xl bg-paper p-3 border border-line space-y-1">
      <div class="text-xs font-bold text-ink truncate">${escapeHtml(m.title)}</div>
      <div class="text-[11px] text-inkMuted">with ${escapeHtml(m.peerName)} · ${escapeHtml(m.timeSlot)}</div>
      <div class="flex items-center gap-1.5 text-[11px] text-inkMuted min-w-0">
        <img src="src/assets/icons/location-icon.png" alt="" class="w-3.5 h-3.5 object-contain shrink-0 icon-tint-sage" />
        <span class="truncate">${escapeHtml(m.location)}</span>
      </div>
    </div>
  `).join('');
}

function renderCounts() {
  const listingsEl = document.getElementById('navListingsCount');
  const matchesEl = document.getElementById('navMatchesCount');
  const meetupsEl = document.getElementById('navMeetupsCount');
  const savedEl = document.getElementById('navSavedCount');

  if (listingsEl) listingsEl.textContent = String(state.userListings.length);
  const activeMatchesCount = state.matches.filter(m => state.matchedItemIds.includes(m.itemId)).length;
  if (matchesEl) matchesEl.textContent = String(activeMatchesCount);
  if (meetupsEl) meetupsEl.textContent = String(state.meetups.length);
  if (savedEl) savedEl.textContent = String(state.savedItemIds.length);
}

function renderAuthButton() {
  const btn = document.getElementById('authBtn');
  if (!btn) return;

  if (state.currentUser) {
    btn.textContent = state.currentUser.name;
    btn.className = 'px-3.5 py-2 rounded-xl bg-sageSoft hover:bg-sageSoftHover border border-sage/25 text-xs sm:text-sm font-semibold text-sage transition cursor-pointer whitespace-nowrap';
  } else {
    btn.textContent = 'Sign in';
    btn.className = 'px-3.5 py-2 rounded-xl bg-paperCard hover:bg-paperSubtle border border-line text-xs sm:text-sm font-semibold text-ink transition cursor-pointer whitespace-nowrap';
  }
}

function renderAll() {
  renderCounts();
  renderAuthButton();
  renderRailMeetups();
  renderItems();
}

// =========================================================================
// Modals: Post Item, Item Detail, Plan Meetup, Sign In / Member Account
// =========================================================================
function openModal(html) {
  const backdrop = document.getElementById('modalBackdrop');
  const card = document.getElementById('modalCard');
  if (!backdrop || !card) return;
  card.innerHTML = html;
  backdrop.classList.remove('hidden');
}

function closeModal() {
  const backdrop = document.getElementById('modalBackdrop');
  const card = document.getElementById('modalCard');
  if (backdrop) backdrop.classList.add('hidden');
  if (card) card.innerHTML = '';
}

function openPostItemModal() {
  let mode = 'Borrow';
  let uploadedPhoto = {
    dataUrl: null,
    fileName: ''
  };

  function buildPostDialogHtml(activeMode) {
    const isSell = activeMode === 'Buy / Sell';
    const isLend = activeMode === 'Lend';
    const conditionLabel = isSell ? 'Condition' : isLend ? 'Item Condition' : 'Need / Urgency';
    const conditionPlaceholder = isSell
      ? 'e.g., Good condition, lightly used'
      : isLend
        ? 'e.g., Clean & ready to lend'
        : 'e.g., Needed for 2 days';
    const rightFieldLabel = isSell
      ? 'Price (₱)'
      : isLend
        ? 'Borrow Duration / Terms'
        : 'Duration / Note';
    const rightFieldPlaceholder = isLend
      ? 'e.g., Up to 3 days · ID check'
      : 'e.g., 2 days';
    const hasPhoto = Boolean(uploadedPhoto.dataUrl && uploadedPhoto.fileName);

    return `
      <div class="-mx-6 -mt-6 px-6 py-4 border-b border-line flex items-start justify-between gap-3 mb-5">
        <div>
          <h3 class="text-lg sm:text-[19px] font-bold text-ink tracking-tight leading-snug">
            Post a Need or Listing
          </h3>
          <p class="text-xs sm:text-[13px] text-inkMuted mt-0.5">
            Share with verified students on campus
          </p>
        </div>
        <button
          type="button"
          id="closeModalX"
          aria-label="Close modal"
          class="w-8 h-8 rounded-lg hover:bg-paperSubtle text-inkMuted hover:text-ink flex items-center justify-center text-base transition cursor-pointer shrink-0"
        >
          ✕
        </button>
      </div>

      <form id="postItemForm" class="space-y-4" novalidate>
        <div class="grid grid-cols-3 p-1 rounded-xl bg-paperSubtle border border-line gap-1">
          <button
            type="button"
            id="modeBorrowBtn"
            class="py-2 px-2.5 rounded-lg text-xs sm:text-sm font-semibold transition cursor-pointer ${
              activeMode === 'Borrow'
                ? 'bg-paperCard text-sage shadow-2xs border border-line/60'
                : 'text-inkMuted hover:text-ink'
            }"
          >
            Borrow
          </button>
          <button
            type="button"
            id="modeLendBtn"
            class="py-2 px-2.5 rounded-lg text-xs sm:text-sm font-semibold transition cursor-pointer ${
              isLend
                ? 'bg-paperCard text-sage shadow-2xs border border-line/60'
                : 'text-inkMuted hover:text-ink'
            }"
          >
            Lend
          </button>
          <button
            type="button"
            id="modeSellBtn"
            class="py-2 px-2.5 rounded-lg text-xs sm:text-sm font-semibold transition cursor-pointer ${
              isSell
                ? 'bg-paperCard text-sage shadow-2xs border border-line/60'
                : 'text-inkMuted hover:text-ink'
            }"
          >
            Sell Item
          </button>
        </div>

        <div>
          <label for="postTitleInput" class="block text-xs sm:text-[13px] font-medium text-ink mb-1.5">
            Item Name
          </label>
          <input
            id="postTitleInput"
            type="text"
            placeholder="e.g., Scientific calculator or Lab gown"
            class="w-full rounded-xl bg-paper/70 border border-line px-3.5 py-2.5 text-sm text-ink placeholder-inkMuted/75 focus:outline-none focus:border-sage focus:bg-paperCard transition"
          />
        </div>

        <div class="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
          <div>
            <label for="postCourseInput" class="block text-xs sm:text-[13px] font-medium text-ink mb-1.5">
              Course / Subject
            </label>
            <input
              id="postCourseInput"
              type="text"
              placeholder="e.g., MATH 101"
              class="w-full rounded-xl bg-paper/70 border border-line px-3.5 py-2.5 text-sm text-ink placeholder-inkMuted/75 focus:outline-none focus:border-sage focus:bg-paperCard transition"
            />
          </div>

          <div>
            <label for="postCategorySelect" class="block text-xs sm:text-[13px] font-medium text-ink mb-1.5">
              Category
            </label>
            <div class="relative">
              <select
                id="postCategorySelect"
                class="w-full appearance-none rounded-xl bg-paper/70 border border-line pl-3.5 pr-9 py-2.5 text-sm text-ink focus:outline-none focus:border-sage focus:bg-paperCard transition cursor-pointer"
              >
                ${CATEGORIES.filter(c => c !== 'All items').map(c => `<option value="${escapeHtml(c)}">${escapeHtml(c)}</option>`).join('')}
              </select>
              <span class="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-xs text-inkMuted">⌄</span>
            </div>
          </div>
        </div>

        <div class="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
          <div>
            <label for="postConditionInput" class="block text-xs sm:text-[13px] font-medium text-ink mb-1.5">
              ${conditionLabel}
            </label>
            <input
              id="postConditionInput"
              type="text"
              placeholder="${conditionPlaceholder}"
              class="w-full rounded-xl bg-paper/70 border border-line px-3.5 py-2.5 text-sm text-ink placeholder-inkMuted/75 focus:outline-none focus:border-sage focus:bg-paperCard transition"
            />
          </div>

          <div>
            <label for="postDurationOrPriceInput" class="block text-xs sm:text-[13px] font-medium text-ink mb-1.5">
              ${rightFieldLabel}
            </label>
            <input
              id="postDurationOrPriceInput"
              type="${isSell ? 'number' : 'text'}"
              ${isSell ? 'min="0" placeholder="e.g., 250"' : `placeholder="${rightFieldPlaceholder}"`}
              class="w-full rounded-xl bg-paper/70 border border-line px-3.5 py-2.5 text-sm text-ink placeholder-inkMuted/75 focus:outline-none focus:border-sage focus:bg-paperCard transition"
            />
          </div>
        </div>

        <div>
          <label for="postSpotInput" class="block text-xs sm:text-[13px] font-medium text-ink mb-1.5">
            Campus Meetup Spot
          </label>
          <input
            id="postSpotInput"
            type="text"
            placeholder="e.g., Main Library, entrance"
            class="w-full rounded-xl bg-paper/70 border border-line px-3.5 py-2.5 text-sm text-ink placeholder-inkMuted/75 focus:outline-none focus:border-sage focus:bg-paperCard transition"
          />
        </div>

        <div>
          <label for="postPhotoInput" class="block text-xs sm:text-[13px] font-medium text-ink mb-1.5">
            Item Photo (Optional)
          </label>
          <input
            id="postPhotoInput"
            type="file"
            accept="image/*"
            class="sr-only"
          />
          <div
            id="photoPickerBox"
            role="button"
            tabindex="0"
            aria-label="Upload item photo"
            class="w-full rounded-xl bg-paper/70 hover:bg-paperSubtle/70 border border-line px-3.5 py-2.5 flex items-center justify-between gap-3 transition cursor-pointer"
          >
            <div class="flex items-center gap-3 min-w-0">
              <button
                type="button"
                id="choosePhotoBtn"
                class="px-3.5 py-1.5 rounded-lg bg-paperCard hover:bg-paperSubtle border border-line text-xs sm:text-sm font-medium text-ink shadow-2xs transition cursor-pointer shrink-0"
              >
                Choose File
              </button>
              <span
                id="photoFileNameLabel"
                class="text-xs sm:text-sm truncate ${hasPhoto ? 'font-medium text-ink' : 'text-inkMuted'}"
              >
                ${hasPhoto ? escapeHtml(uploadedPhoto.fileName) : 'No file chosen'}
              </span>
            </div>
            <button
              type="button"
              id="removePhotoBtn"
              aria-label="Remove selected photo"
              class="${hasPhoto ? '' : 'hidden'} text-xs font-semibold text-inkMuted hover:text-red-600 dark:hover:text-red-400 px-2 py-1 rounded-lg hover:bg-paperCard transition cursor-pointer shrink-0"
            >
              Remove
            </button>
          </div>

          <div
            id="photoPreviewContainer"
            class="${hasPhoto ? 'mt-3 flex' : 'hidden mt-3'} items-center gap-3 rounded-xl bg-paper border border-line p-2.5"
          >
            <img
              id="photoPreviewImg"
              src="${hasPhoto ? escapeHtml(uploadedPhoto.dataUrl) : ''}"
              alt="Selected item preview"
              class="w-16 h-16 rounded-lg object-cover border border-line bg-paperSubtle shrink-0"
            />
            <div class="min-w-0 flex-1">
              <div class="text-xs font-semibold text-ink truncate" id="photoPreviewTitle">
                ${hasPhoto ? escapeHtml(uploadedPhoto.fileName) : ''}
              </div>
              <div class="text-[11px] text-sage font-medium mt-0.5">
                Ready to attach to your listing
              </div>
            </div>
          </div>
        </div>

        <p id="postErrMsg" class="hidden text-xs font-medium text-red-600 dark:text-red-400"></p>

        <div class="flex items-center justify-end gap-4 pt-3">
          <button
            type="button"
            id="cancelPostBtn"
            class="px-2 py-2 text-xs sm:text-sm font-medium text-inkMuted hover:text-ink transition cursor-pointer"
          >
            Cancel
          </button>
          <button
            type="submit"
            id="submitPostBtn"
            class="px-5 py-2.5 rounded-xl bg-sage hover:bg-sageHover text-onSage text-xs sm:text-sm font-semibold shadow-xs transition cursor-pointer"
          >
            Publish
          </button>
        </div>
      </form>
    `;
  }

  openModal(buildPostDialogHtml(mode));

  function bindPostDialogEvents() {
    document.getElementById('closeModalX')?.addEventListener('click', closeModal);
    document.getElementById('cancelPostBtn')?.addEventListener('click', closeModal);

    const fileInput = document.getElementById('postPhotoInput');
    const choosePhotoBtn = document.getElementById('choosePhotoBtn');
    const photoPickerBox = document.getElementById('photoPickerBox');
    const removePhotoBtn = document.getElementById('removePhotoBtn');
    const photoFileNameLabel = document.getElementById('photoFileNameLabel');
    const photoPreviewContainer = document.getElementById('photoPreviewContainer');
    const photoPreviewImg = document.getElementById('photoPreviewImg');
    const photoPreviewTitle = document.getElementById('photoPreviewTitle');

    function syncPhotoPreviewUI() {
      const active = Boolean(uploadedPhoto.dataUrl && uploadedPhoto.fileName);
      if (photoFileNameLabel && removePhotoBtn && photoPreviewImg && photoPreviewTitle && photoPreviewContainer) {
        if (active) {
          photoFileNameLabel.textContent = uploadedPhoto.fileName;
          photoFileNameLabel.className = 'text-xs sm:text-sm font-medium text-ink truncate';
          removePhotoBtn.classList.remove('hidden');
          photoPreviewImg.src = uploadedPhoto.dataUrl;
          photoPreviewTitle.textContent = uploadedPhoto.fileName;
          photoPreviewContainer.classList.remove('hidden');
          photoPreviewContainer.classList.add('flex');
        } else {
          photoFileNameLabel.textContent = 'No file chosen';
          photoFileNameLabel.className = 'text-xs sm:text-sm text-inkMuted truncate';
          removePhotoBtn.classList.add('hidden');
          photoPreviewImg.src = '';
          photoPreviewTitle.textContent = '';
          photoPreviewContainer.classList.add('hidden');
          photoPreviewContainer.classList.remove('flex');
        }
      }
    }

    choosePhotoBtn?.addEventListener('click', (e) => {
      e.stopPropagation();
      fileInput?.click();
    });

    photoPickerBox?.addEventListener('click', () => {
      fileInput?.click();
    });

    photoPickerBox?.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        fileInput?.click();
      }
    });

    removePhotoBtn?.addEventListener('click', (e) => {
      e.stopPropagation();
      uploadedPhoto = { dataUrl: null, fileName: '' };
      if (fileInput) fileInput.value = '';
      syncPhotoPreviewUI();
    });

    fileInput?.addEventListener('change', () => {
      const file = fileInput.files && fileInput.files[0];
      if (!file) return;
      if (!file.type || !file.type.startsWith('image/')) {
        const errEl = document.getElementById('postErrMsg');
        if (errEl) {
          errEl.textContent = 'Please select a valid image file.';
          errEl.classList.remove('hidden');
        }
        return;
      }

      const reader = new FileReader();
      reader.onload = () => {
        if (typeof reader.result === 'string') {
          uploadedPhoto = {
            dataUrl: reader.result,
            fileName: file.name
          };
          const errEl = document.getElementById('postErrMsg');
          errEl?.classList.add('hidden');
          syncPhotoPreviewUI();
        }
      };
      reader.readAsDataURL(file);
    });

    function switchMode(nextMode) {
      if (mode === nextMode) return;
      const draft = {
        title: document.getElementById('postTitleInput')?.value ?? '',
        course: document.getElementById('postCourseInput')?.value ?? '',
        category: document.getElementById('postCategorySelect')?.value ?? 'Books & notes',
        condition: document.getElementById('postConditionInput')?.value ?? '',
        durationOrPrice: document.getElementById('postDurationOrPriceInput')?.value ?? '',
        spot: document.getElementById('postSpotInput')?.value ?? 'Main Library, entrance'
      };
      mode = nextMode;
      openModal(buildPostDialogHtml(mode));
      bindPostDialogEvents();

      const titleEl = document.getElementById('postTitleInput');
      const courseEl = document.getElementById('postCourseInput');
      const catEl = document.getElementById('postCategorySelect');
      const condEl = document.getElementById('postConditionInput');
      const durEl = document.getElementById('postDurationOrPriceInput');
      const spotEl = document.getElementById('postSpotInput');

      if (titleEl) titleEl.value = draft.title;
      if (courseEl) courseEl.value = draft.course;
      if (catEl) catEl.value = draft.category;
      if (condEl) condEl.value = draft.condition;
      if (durEl) durEl.value = draft.durationOrPrice;
      if (spotEl) spotEl.value = draft.spot;
      syncPhotoPreviewUI();
    }

    document.getElementById('modeBorrowBtn')?.addEventListener('click', () => switchMode('Borrow'));
    document.getElementById('modeLendBtn')?.addEventListener('click', () => switchMode('Lend'));
    document.getElementById('modeSellBtn')?.addEventListener('click', () => switchMode('Buy / Sell'));

    document.getElementById('postItemForm')?.addEventListener('submit', (e) => {
      e.preventDefault();
      const title = document.getElementById('postTitleInput')?.value.trim() || '';
      const courseSubject = document.getElementById('postCourseInput')?.value.trim() || '';
      const category = document.getElementById('postCategorySelect')?.value || 'Books & notes';
      const conditionRaw = document.getElementById('postConditionInput')?.value.trim() || '';
      const durationOrPriceRaw = document.getElementById('postDurationOrPriceInput')?.value.trim() || '';
      const spot = document.getElementById('postSpotInput')?.value.trim() || 'Main Library, entrance';
      const errEl = document.getElementById('postErrMsg');

      if (!title) {
        if (errEl) {
          errEl.textContent = 'Please enter an item name.';
          errEl.classList.remove('hidden');
        }
        return;
      }

      const isSell = mode === 'Buy / Sell';
      const isLend = mode === 'Lend';
      const parsedPrice = parseFloat(durationOrPriceRaw);
      const conditionParts = [];
      if (conditionRaw) conditionParts.push(conditionRaw);
      if (!isSell && durationOrPriceRaw) conditionParts.push(durationOrPriceRaw);

      const defaultCondition = isLend
        ? 'Available to lend · Campus handoff'
        : 'Needed on campus · Flexible handoff';

      const newItem = {
        id: Date.now(),
        title,
        category,
        type: isSell ? 'Buy / Sell' : 'Borrow',
        listingSubType: mode,
        price: isSell ? (Number.isNaN(parsedPrice) ? 100 : parsedPrice) : null,
        deposit: !isSell ? (durationOrPriceRaw || 'Student ID check') : null,
        condition: conditionParts.length > 0 ? conditionParts.join(' · ') : defaultCondition,
        owner: state.currentUser ? state.currentUser.name : (isLend ? 'You (Lending)' : 'You (Requesting)'),
        department: courseSubject || (state.currentUser ? state.currentUser.program : 'Campus Member'),
        campusSpot: spot,
        postedAgo: 'Just now',
        imageUrl: uploadedPhoto.dataUrl || null,
        art: category === 'Electronics'
          ? 'calculator'
          : category === 'Lab essentials'
            ? 'labcoat'
            : category === 'Drawing & tools'
              ? 'drafting'
              : 'book'
      };

      state.userListings.unshift(newItem);
      state.items.unshift(newItem);
      closeModal();
      showToast(`Published ${mode.toLowerCase()} post "${title}"`, {
      label: 'Undo',
      onClick: () => {
        removeListing(newItem.id);
        renderAll();
        showToast(`Removed post "${title}"`);
      }
    });
      renderAll();
    });
  }

  bindPostDialogEvents();
}
function removeListing(itemId) {
  const item = state.userListings.find(i => i.id === itemId);
  if (!item) return null;
  const itemIndex = state.items.findIndex(i => i.id === itemId);
  const wasSaved = state.savedItemIds.includes(itemId);
  state.userListings = state.userListings.filter(i => i.id !== itemId);
  state.items = state.items.filter(i => i.id !== itemId);
  state.savedItemIds = state.savedItemIds.filter(id => id !== itemId);
  return { item, itemIndex, wasSaved };
}

function restoreListing(saved) {
  state.userListings.unshift(saved.item);
  state.items.splice(Math.min(saved.itemIndex, state.items.length), 0, saved.item);
  if (saved.wasSaved) state.savedItemIds.push(saved.item.id);
}

function deleteListing(itemId) {
  const saved = removeListing(itemId);
  if (!saved) return;
  renderAll();
  showToast(`Deleted "${saved.item.title}"`, {
    label: 'Undo',
    onClick: () => {
      restoreListing(saved);
      renderAll();
      showToast(`Restored "${saved.item.title}"`);
    }
  });
}

function openItemDetailModal(item) {
  openModal(`
    <div class="flex items-start justify-between gap-3 mb-4">
      <div>
        <div class="text-xs font-semibold text-sage">${escapeHtml(item.category)} · ${escapeHtml(item.type)}</div>
        <h3 class="text-lg sm:text-xl font-extrabold text-ink mt-0.5">${escapeHtml(item.title)}</h3>
      </div>
      <button type="button" id="closeDetailX" aria-label="Close modal" class="text-inkMuted hover:text-ink px-2 py-1 rounded-lg hover:bg-paperSubtle cursor-pointer">✕</button>
    </div>

    <div class="mb-4">
      ${getItemVisualHtml(item, 'w-full h-36 rounded-2xl')}
    </div>

    <div class="rounded-2xl bg-paper border border-line p-4 space-y-2 text-xs sm:text-sm text-inkMuted">
      <div><strong class="text-ink">Owner:</strong> ${escapeHtml(item.owner)} (${escapeHtml(item.department)})</div>
      <div><strong class="text-ink">Condition:</strong> ${escapeHtml(item.condition)}</div>
      <div><strong class="text-ink">Pickup spot:</strong> ${escapeHtml(item.campusSpot)}</div>
      ${item.price != null ? `<div><strong class="text-ink">Price:</strong> ₱${Number(item.price).toLocaleString()}</div>` : ''}
      ${item.deposit ? `<div><strong class="text-ink">Terms:</strong> ${escapeHtml(item.deposit)}</div>` : ''}
    </div>

    <div class="flex flex-wrap justify-end gap-2 mt-6">
      <button type="button" id="closeDetailBtn" class="px-4 py-2 rounded-xl bg-paperSubtle hover:bg-paperHover text-xs font-semibold text-ink cursor-pointer">Close</button>
      <button type="button" id="connectMatchBtn" class="px-4 py-2 rounded-xl bg-sage hover:bg-sageHover text-onSage text-xs font-semibold cursor-pointer">
        Connect &amp; match
      </button>
    </div>
  `);

  document.getElementById('closeDetailX')?.addEventListener('click', closeModal);
  document.getElementById('closeDetailBtn')?.addEventListener('click', closeModal);
  document.getElementById('connectMatchBtn').addEventListener('click', () => {
  const alreadyMatched = state.matchedItemIds.includes(item.id);
  if (!alreadyMatched) {
    state.matchedItemIds.push(item.id);
  }
  if (!state.matches.some(m => m.itemId === item.id)) {
    state.matches.unshift({
      itemId: item.id,
      title: item.title,
      peerName: item.owner,
      imageUrl: item.imageUrl || null,
      art: item.art,
      defaultSpot: item.campusSpot,
      defaultTime: 'Today · 3:30 PM'
    });
  }
  closeModal();
  showToast(`Matched with ${item.owner} for "${item.title}"`, alreadyMatched ? null : {
    label: 'Undo',
    onClick: () => {
      removeMatch(item.id);
      setSpaceNav('browse');
      showToast(`Match undone for "${item.title}"`);
    }
  });
  setSpaceNav('matches');
});
}

function removeMatch(itemId) {
  const match = state.matches.find(m => m.itemId === itemId);
  if (!match) return null;
  const removedMeetups = state.meetups.filter(m => m.title === match.title);
  state.matchedItemIds = state.matchedItemIds.filter(id => id !== itemId);
  state.matches = state.matches.filter(m => m.itemId !== itemId);
  state.meetups = state.meetups.filter(m => m.title !== match.title);
  return { match, removedMeetups };
}

function restoreMatch(saved) {
  state.matchedItemIds.push(saved.match.itemId);
  state.matches.unshift(saved.match);
  state.meetups = [...saved.removedMeetups, ...state.meetups];
}

function cancelMatch(itemId) {
  const saved = removeMatch(itemId);
  if (!saved) return;
  renderAll();
  showToast(`Cancelled match for "${saved.match.title}"`, {
    label: 'Undo',
    onClick: () => {
      restoreMatch(saved);
      renderAll();
      showToast(`Restored match for "${saved.match.title}"`);
    }
  });
}

function openCancelMatchModal(itemId) {
  const match = state.matches.find(m => m.itemId === itemId);
  if (!match) return;

  openModal(`
    <div class="flex items-center justify-between mb-4">
      <h3 class="text-lg font-extrabold text-ink">Cancel match?</h3>
      <button type="button" id="closeCancelMatchX" aria-label="Close modal" class="text-inkMuted hover:text-ink px-2 py-1 rounded-lg hover:bg-paperSubtle cursor-pointer">✕</button>
    </div>
    <p class="text-xs sm:text-sm text-inkMuted">
      Are you sure you want to cancel your match for <strong class="text-ink">${escapeHtml(match.title)}</strong> with <strong class="text-ink">${escapeHtml(match.peerName)}</strong>?
      Any meetup planned for this item will be removed too. You can undo this right after.
    </p>
    <div class="flex justify-end gap-2 mt-6">
      <button type="button" id="keepMatchBtn" class="px-4 py-2 rounded-xl bg-paperSubtle hover:bg-paperHover text-xs font-semibold text-ink cursor-pointer">Keep match</button>
      <button type="button" id="confirmCancelMatchBtn" class="px-4 py-2 rounded-xl bg-red-600 hover:bg-red-700 text-white text-xs font-semibold cursor-pointer">Yes, cancel match</button>
    </div>
  `);

  document.getElementById('closeCancelMatchX')?.addEventListener('click', closeModal);
  document.getElementById('keepMatchBtn')?.addEventListener('click', closeModal);
  document.getElementById('confirmCancelMatchBtn')?.addEventListener('click', () => {
    closeModal();
    cancelMatch(itemId);
  });
}

function openCancelMeetupModal(meetup) {
  openModal(`
    <div class="flex items-center justify-between mb-4">
      <h3 class="text-lg font-extrabold text-ink">Cancel meetup</h3>
      <button type="button" id="closeCancelMeetupX" aria-label="Close modal" class="text-inkMuted hover:text-ink px-2 py-1 rounded-lg hover:bg-paperSubtle cursor-pointer">✕</button>
    </div>
    <p class="text-xs sm:text-sm text-inkMuted mb-4">
      You are cancelling your meetup for <strong class="text-ink">${escapeHtml(meetup.title)}</strong> with <strong class="text-ink">${escapeHtml(meetup.peerName)}</strong>.
    </p>
    <div>
      <label for="cancelReasonInput" class="block text-sm font-semibold text-ink mb-2">Why are you cancelling this meetup?</label>
      <textarea
        id="cancelReasonInput"
        rows="4"
        maxlength="300"
        placeholder="Type your reason here"
        class="w-full rounded-xl bg-paper border border-line px-3 py-2.5 text-sm text-ink placeholder:text-inkMuted focus:outline-none focus:border-sage resize-none"
      ></textarea>
      <div class="flex items-center justify-between mt-1">
        <p id="cancelReasonErr" class="hidden text-xs font-medium text-red-600 dark:text-red-400">Please tell us why you are cancelling.</p>
        <p id="cancelReasonCount" class="ml-auto text-[11px] text-inkMuted">0 / 300</p>
      </div>
    </div>
    <div class="flex justify-end gap-2 mt-6">
      <button type="button" id="keepMeetupBtn" class="px-4 py-2 rounded-xl bg-paperSubtle hover:bg-paperHover text-xs font-semibold text-ink cursor-pointer">Keep meetup</button>
      <button type="button" id="confirmCancelMeetupBtn" class="px-4 py-2 rounded-xl bg-red-600 hover:bg-red-700 text-white text-xs font-semibold cursor-pointer">Cancel meetup</button>
    </div>
  `);

  const reasonInput = document.getElementById('cancelReasonInput');
  const errEl = document.getElementById('cancelReasonErr');
  const countEl = document.getElementById('cancelReasonCount');

  reasonInput.addEventListener('input', () => {
    countEl.textContent = `${reasonInput.value.length} / 300`;
    errEl.classList.add('hidden');
  });

  document.getElementById('closeCancelMeetupX').addEventListener('click', closeModal);
  document.getElementById('keepMeetupBtn').addEventListener('click', closeModal);

  document.getElementById('confirmCancelMeetupBtn').addEventListener('click', () => {
    const reason = reasonInput.value.trim();
    if (!reason) {
      errEl.classList.remove('hidden');
      reasonInput.focus();
      return;
    }

    const index = state.meetups.findIndex(m => m.id === meetup.id);
    state.meetups = state.meetups.filter(m => m.id !== meetup.id);

    const record = { ...meetup, cancelReason: reason, cancelledAt: new Date().toISOString() };
    state.cancelledMeetups = state.cancelledMeetups || [];
    state.cancelledMeetups.push(record);

    closeModal();
    renderAll();
    showToast(`Meetup cancelled for "${meetup.title}"`, {
      label: 'Undo',
      onClick: () => {
        state.cancelledMeetups = state.cancelledMeetups.filter(r => r !== record);
        state.meetups.splice(Math.max(index, 0), 0, meetup);
        renderAll();
        showToast(`Meetup restored for "${meetup.title}"`);
      }
    });
  });
}

function openPlanMeetupModal(matchObj) {
  openModal(`
    <div class="flex items-center justify-between mb-4">
      <h3 class="text-lg font-extrabold text-ink">Plan a campus meetup</h3>
      <button type="button" id="closeMeetupX" aria-label="Close modal" class="text-inkMuted hover:text-ink px-2 py-1 rounded-lg hover:bg-paperSubtle cursor-pointer">✕</button>
    </div>
    <p class="text-xs sm:text-sm text-inkMuted mb-4">
      Arrange a handoff for <strong class="text-ink">${escapeHtml(matchObj.title)}</strong> with <strong class="text-ink">${escapeHtml(matchObj.peerName)}</strong>.
    </p>
    <div class="space-y-3">
      <div>
        <label for="meetupLocInput" class="block text-xs font-semibold text-ink mb-1">Campus location</label>
        <input id="meetupLocInput" type="text" value="${escapeHtml(matchObj.defaultSpot || 'Main Library, entrance')}" class="w-full rounded-xl bg-paper border border-line px-3 py-2 text-sm text-ink focus:outline-none focus:border-sage" />
      </div>
      <div>
        <label for="meetupTimeInput" class="block text-xs font-semibold text-ink mb-1">Day &amp; time</label>
        <input id="meetupTimeInput" type="text" value="${escapeHtml(matchObj.defaultTime || 'Today · 3:00 PM')}" class="w-full rounded-xl bg-paper border border-line px-3 py-2 text-sm text-ink focus:outline-none focus:border-sage" />
      </div>
    </div>
    <div class="flex justify-end gap-2 mt-6">
      <button type="button" id="cancelMeetupBtn" class="px-4 py-2 rounded-xl bg-paperSubtle hover:bg-paperHover text-xs font-semibold text-ink cursor-pointer">Cancel</button>
      <button type="button" id="confirmMeetupBtn" class="px-4 py-2 rounded-xl bg-sage hover:bg-sageHover text-onSage text-xs font-semibold cursor-pointer">Confirm meetup</button>
    </div>
  `);

  document.getElementById('closeMeetupX')?.addEventListener('click', closeModal);
  document.getElementById('cancelMeetupBtn')?.addEventListener('click', closeModal);
  document.getElementById('confirmMeetupBtn')?.addEventListener('click', () => {
    const loc = document.getElementById('meetupLocInput')?.value.trim() || 'Main Library, entrance';
    const slot = document.getElementById('meetupTimeInput')?.value.trim() || 'Today · 3:00 PM';
    const newMeetup = {
  id: 'm-' + Date.now(),
  title: matchObj.title,
  peerName: matchObj.peerName,
  location: loc,
  timeSlot: slot,
  status: 'Confirmed'
};
  state.meetups.unshift(newMeetup);
  closeModal();
  showToast(`Meetup confirmed for "${matchObj.title}"`, {
    label: 'Undo',
    onClick: () => {
      state.meetups = state.meetups.filter(m => m.id !== newMeetup.id);
      setSpaceNav('matches');
      showToast(`Meetup cancelled for "${matchObj.title}"`);
    }
  });
    setSpaceNav('meetups');
  });
}

function findMatchingMockUser(identifier) {
  const clean = identifier.trim().toLowerCase();
  if (!clean) return null;
  return state.mockUsers.find(u =>
    (u.studentId && u.studentId.toLowerCase() === clean) ||
    (u.email && u.email.toLowerCase() === clean) ||
    (u.campusEmail && u.campusEmail.toLowerCase() === clean) ||
    (u.name && u.name.toLowerCase() === clean)
  ) || null;
}

function openAuthModal() {
  if (state.currentUser) {
    openModal(`
      <div class="flex items-start justify-between gap-3 mb-5">
        <div class="flex items-center gap-3">
          <div class="w-11 h-11 rounded-2xl bg-sageSoft text-sage font-extrabold text-base flex items-center justify-center shrink-0">
            ${escapeHtml(state.currentUser.name.charAt(0).toUpperCase() || 'H')}
          </div>
          <div>
            <div class="text-[11px] font-bold uppercase tracking-wider text-sage">Verified Campus Member</div>
            <h3 class="text-lg font-extrabold text-ink leading-snug">${escapeHtml(state.currentUser.name)}</h3>
            <p class="text-xs text-inkMuted">${escapeHtml(state.currentUser.handle)}</p>
          </div>
        </div>
        <button type="button" id="closeAuthX" aria-label="Close modal" class="w-8 h-8 rounded-xl hover:bg-paperSubtle text-inkMuted hover:text-ink flex items-center justify-center transition cursor-pointer">✕</button>
      </div>

      <div class="rounded-2xl bg-paper border border-line p-4 space-y-2 text-xs sm:text-sm text-inkMuted">
        <div class="flex items-center justify-between">
          <span>Your listings</span>
          <span class="font-semibold text-ink">${state.userListings.length}</span>
        </div>
        <div class="flex items-center justify-between">
          <span>Saved items</span>
          <span class="font-semibold text-ink">${state.savedItemIds.length}</span>
        </div>
      </div>

      <div class="flex items-center justify-end gap-2.5 mt-6">
        <button type="button" id="closeAuthBtn" class="px-4 py-2.5 rounded-xl bg-paperSubtle hover:bg-paperHover border border-line text-xs font-semibold text-ink transition cursor-pointer">
          Done
        </button>
        <button type="button" id="signOutBtn" class="px-4 py-2.5 rounded-xl bg-red-600 hover:bg-red-700 text-white text-xs font-semibold transition cursor-pointer">
          Sign out
        </button>
      </div>
    `);
    document.getElementById('closeAuthX')?.addEventListener('click', closeModal);
    document.getElementById('closeAuthBtn')?.addEventListener('click', closeModal);
    document.getElementById('signOutBtn')?.addEventListener('click', () => {
      state.currentUser = null;
      closeModal();
      showToast('Signed out of HulamBai');
      renderAuthButton();
    });
    return;
  }

  openModal(`
    <div class="-mx-6 -mt-6 px-6 py-4 border-b border-line flex items-start justify-between gap-3 mb-5">
      <div>
        <h3 class="text-lg sm:text-[19px] font-bold text-ink tracking-tight leading-snug">
          Sign in to HulamBai
        </h3>
        <p class="text-xs sm:text-[13px] text-inkMuted mt-0.5">
          Use Student ID, University/Personal Email, or Gmail
        </p>
      </div>
      <button
        type="button"
        id="closeAuthX"
        aria-label="Close modal"
        class="w-8 h-8 rounded-lg hover:bg-paperSubtle text-inkMuted hover:text-ink flex items-center justify-center text-base transition cursor-pointer shrink-0"
      >
        ✕
      </button>
    </div>

    <form id="authDialogForm" class="space-y-4" novalidate>
      <button
        type="button"
        id="continueGmailBtn"
        class="w-full py-2.5 px-4 rounded-xl bg-paperCard hover:bg-paperSubtle border border-line text-sm font-semibold text-ink flex items-center justify-center gap-2.5 shadow-2xs transition cursor-pointer"
      >
        <span class="w-4 h-4 rounded bg-sageSoft text-sage text-[11px] font-extrabold flex items-center justify-center">G</span>
        <span>Continue with Gmail</span>
      </button>

      <div class="py-0.5 text-center">
        <span class="text-[11px] font-semibold uppercase tracking-wider text-inkMuted">
          OR STUDENT ID / EMAIL
        </span>
      </div>

      <div>
        <label for="authIdentifierInput" class="block text-xs sm:text-[13px] font-medium text-ink mb-1.5">
          Student ID or Email
        </label>
        <input
          id="authIdentifierInput"
          type="text"
          placeholder="e.g., 149733 or ashlee.fundal@campus.edu.ph"
          class="w-full rounded-xl bg-paper/70 border border-line px-3.5 py-2.5 text-sm text-ink placeholder-inkMuted/75 focus:outline-none focus:border-sage focus:bg-paperCard transition"
        />
      </div>

      <div>
        <label for="authPasswordInput" class="block text-xs sm:text-[13px] font-medium text-ink mb-1.5">
          Password
        </label>
        <div class="relative flex items-center">
          <input
            id="authPasswordInput"
            type="password"
            placeholder="Enter your password"
            class="w-full rounded-xl bg-paper/70 border border-line pl-3.5 pr-14 py-2.5 text-sm text-ink placeholder-inkMuted/75 focus:outline-none focus:border-sage focus:bg-paperCard transition"
          />
          <button
            type="button"
            id="togglePasswordBtn"
            class="absolute right-3.5 text-xs sm:text-[13px] font-medium text-inkMuted hover:text-ink transition cursor-pointer"
          >
            Show
          </button>
        </div>
      </div>

      <p id="authErrMsg" class="hidden text-xs font-medium text-red-600 dark:text-red-400"></p>

      <div class="flex items-center justify-end gap-4 pt-3">
        <button
          type="button"
          id="cancelAuthBtn"
          class="px-2 py-2 text-xs sm:text-sm font-medium text-inkMuted hover:text-ink transition cursor-pointer"
        >
          Cancel
        </button>
        <button
          type="submit"
          id="submitSignInBtn"
          class="px-5 py-2.5 rounded-xl bg-sage hover:bg-sageHover text-onSage text-xs sm:text-sm font-semibold shadow-xs transition cursor-pointer"
        >
          Sign In
        </button>
      </div>
    </form>
  `);

  document.getElementById('closeAuthX')?.addEventListener('click', closeModal);
  document.getElementById('cancelAuthBtn')?.addEventListener('click', closeModal);

  const passwordInput = document.getElementById('authPasswordInput');
  const togglePasswordBtn = document.getElementById('togglePasswordBtn');
  togglePasswordBtn?.addEventListener('click', () => {
    if (!passwordInput) return;
    const isHidden = passwordInput.type === 'password';
    passwordInput.type = isHidden ? 'text' : 'password';
    togglePasswordBtn.textContent = isHidden ? 'Hide' : 'Show';
  });

  function completeSignIn(userPayload) {
    state.currentUser = userPayload;
    closeModal();
    showToast(`Signed in as ${userPayload.name}`);
    renderAuthButton();
  }

  document.getElementById('continueGmailBtn')?.addEventListener('click', () => {
    const gmailUser = state.mockUsers.find(u => u.email === 'ashlee.fundal@gmail.com') || state.mockUsers[0];
    completeSignIn({
      id: gmailUser.id,
      name: gmailUser.name,
      handle: gmailUser.email,
      studentId: gmailUser.studentId,
      program: gmailUser.program
    });
  });

  document.getElementById('authDialogForm')?.addEventListener('submit', (e) => {
    e.preventDefault();
    const identifier = document.getElementById('authIdentifierInput')?.value.trim() || '';
    const password = passwordInput?.value || '';
    const errEl = document.getElementById('authErrMsg');

    if (!identifier) {
      if (errEl) {
        errEl.textContent = 'Please enter your Student ID or Email.';
        errEl.classList.remove('hidden');
      }
      return;
    }
    if (!password) {
      if (errEl) {
        errEl.textContent = 'Please enter your password.';
        errEl.classList.remove('hidden');
      }
      return;
    }

    const matchedMock = findMatchingMockUser(identifier);
    if (matchedMock) {
      completeSignIn({
        id: matchedMock.id,
        name: matchedMock.name,
        handle: matchedMock.campusEmail || matchedMock.email || matchedMock.studentId,
        studentId: matchedMock.studentId,
        program: matchedMock.program
      });
      return;
    }

    const derivedName = identifier.includes('@')
      ? identifier.split('@')[0].replace(/[._-]+/g, ' ').replace(/ \w/g, ch => ch.toUpperCase())
      : `Student ${identifier}`;

    completeSignIn({
      id: 'usr-custom-' + Date.now(),
      name: derivedName,
      handle: identifier,
      studentId: identifier.includes('@') ? '' : identifier,
      program: 'Campus Member'
    });
  });
}

// =========================================================================
// Event Wiring & Initial Boot
// =========================================================================
function openMobileDrawer() {
  document.getElementById('leftSidebar')?.classList.remove('-translate-x-full');
  document.getElementById('mobileDrawerBackdrop')?.classList.remove('hidden');
}

function closeMobileDrawer() {
  document.getElementById('leftSidebar')?.classList.add('-translate-x-full');
  document.getElementById('mobileDrawerBackdrop')?.classList.add('hidden');
}

document.getElementById('mobileBackBtn')?.addEventListener('click', () => openBrowseFeed(true, false));
document.getElementById('mobileMenuBtn')?.addEventListener('click', openMobileDrawer);
document.getElementById('closeMobileMenuBtn')?.addEventListener('click', closeMobileDrawer);
document.getElementById('mobileDrawerBackdrop')?.addEventListener('click', closeMobileDrawer);
// Swipe right from the left edge to open the drawer; swipe left to close it (phones and tablets)
(function initDrawerSwipe() {
  const EDGE_ZONE = 40;     // px from the left edge where an opening swipe may start
  const MIN_DISTANCE = 60;  // px the finger must travel sideways
  const MAX_VERTICAL = 50;  // ignore swipes that are mostly vertical (scrolling)
  let startX = 0;
  let startY = 0;
  let tracking = false;

  const isMobile = () => window.innerWidth < 1024;
  const drawerOpen = () => !document.getElementById('leftSidebar').classList.contains('-translate-x-full');
  const modalOpen = () => !document.getElementById('modalBackdrop').classList.contains('hidden');

  function start(x, y, target) {
    if (!isMobile() || modalOpen()) return;
    startX = x;
    startY = y;
    const inChips = target && target.closest && target.closest('#categoryChipsRow');
    tracking = drawerOpen() || (x <= EDGE_ZONE && !inChips);
  }

  function end(x, y) {
    if (!tracking) return;
    tracking = false;
    const dx = x - startX;
    if (Math.abs(y - startY) > MAX_VERTICAL) return;
    if (!drawerOpen() && dx > MIN_DISTANCE) openMobileDrawer();
    else if (drawerOpen() && dx < -MIN_DISTANCE) closeMobileDrawer();
  }

  document.addEventListener('touchstart', (e) => {
    if (e.touches.length === 1) start(e.touches[0].clientX, e.touches[0].clientY, e.target);
  }, { passive: true });
  document.addEventListener('touchend', (e) => {
    const t = e.changedTouches[0];
    end(t.clientX, t.clientY);
  }, { passive: true });

  // Mouse drag works too, so you can test the swipe on a desktop browser in a narrow window
  document.addEventListener('mousedown', (e) => start(e.clientX, e.clientY, e.target));
  document.addEventListener('mouseup', (e) => end(e.clientX, e.clientY));
})();

document.getElementById('brandLogoBtn')?.addEventListener('click', () => openBrowseFeed(false, true));
document.getElementById('heroBrowseBtn')?.addEventListener('click', () => openBrowseFeed(true, true));
document.getElementById('heroPostBtn')?.addEventListener('click', openPostItemModal);
document.getElementById('openPostModalBtn')?.addEventListener('click', openPostItemModal);
document.getElementById('authBtn')?.addEventListener('click', openAuthModal);
document.getElementById('dismissToastBtn')?.addEventListener('click', hideToast);
document.getElementById('viewAllMeetupsBtn')?.addEventListener('click', openMeetupsView);
document.getElementById('railGoMatchesBtn')?.addEventListener('click', () => setSpaceNav('matches'));

document.querySelectorAll('.nav-item').forEach(btn => {
  btn.addEventListener('click', () => {
    const space = btn.getAttribute('data-nav');
    if (space === 'browse') {
      openBrowseFeed(true, true);
    } else if (space) {
      setSpaceNav(space);
    }
  });
});

document.querySelectorAll('.type-tab').forEach(btn => {
  btn.addEventListener('click', () => {
    const typeVal = btn.getAttribute('data-type-filter');
    if (typeVal) setTypeFilter(typeVal);
  });
});

document.getElementById('sortSelect')?.addEventListener('change', (e) => {
  state.sortBy = e.target.value;
  renderItems();
});

const desktopSearch = document.getElementById('searchInput');
const mobileSearch = document.getElementById('mobileSearchInput');
const clearSearchBtn = document.getElementById('clearSearchBtn');
const mobileClearSearchBtn = document.getElementById('mobileClearSearchBtn');

function handleSearchInput(value) {
  syncSearchQuery(value);
  renderItems();
}

desktopSearch?.addEventListener('input', (e) => handleSearchInput(e.target.value));
mobileSearch?.addEventListener('input', (e) => handleSearchInput(e.target.value));
clearSearchBtn?.addEventListener('click', () => handleSearchInput(''));
mobileClearSearchBtn?.addEventListener('click', () => handleSearchInput(''));

document.getElementById('modalBackdrop')?.addEventListener('click', (e) => {
  if (e.target.id === 'modalBackdrop') closeModal();
});

document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    closeModal();
    closeMobileDrawer();
  }
});

window.addEventListener('scroll', syncScrollTopButton, { passive: true });
document.getElementById('scrollTopBtn')?.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

loadMockUsers().finally(() => {
  renderCategoryFilters();
  syncSpaceModeUI();
  renderAll();
});

// ---------- Light / dark theme ----------
const THEME_KEY = 'hulambai-theme';

function getSavedTheme() {
  try {
    const t = localStorage.getItem(THEME_KEY);
    return t === 'dark' || t === 'light' ? t : null;
  } catch (e) {
    return null;
  }
}

function applyTheme(theme, save = true) {
  const dark = theme === 'dark';
  document.documentElement.classList.toggle('dark', dark);

  if (save) {
    try { localStorage.setItem(THEME_KEY, theme); } catch (e) {}
  }

  document.querySelectorAll('[data-theme-choice]').forEach(btn => {
    const active = btn.getAttribute('data-theme-choice') === theme;
    btn.setAttribute('aria-pressed', String(active));
    btn.className = 'theme-choice px-3 py-2 rounded-lg text-xs font-semibold transition cursor-pointer ' +
      (active ? 'bg-paperCard text-sage shadow-2xs border border-line/60' : 'text-inkMuted hover:text-ink');
  });

  const toggle = document.getElementById('themeToggleBtn');
  if (toggle) {
    toggle.textContent = dark ? '☀' : '☾';
    toggle.setAttribute('aria-label', dark ? 'Switch to light mode' : 'Switch to dark mode');
  }
}

function initTheme() {
  // Always start in light mode on load
  applyTheme('light', false);

  document.querySelectorAll('[data-theme-choice]').forEach(btn => {
    btn.addEventListener('click', () => applyTheme(btn.getAttribute('data-theme-choice')));
  });
  document.getElementById('themeToggleBtn')?.addEventListener('click', () => {
    applyTheme(document.documentElement.classList.contains('dark') ? 'light' : 'dark');
  });
}

initTheme();