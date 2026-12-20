/**
 * Hệ Thống Ôn Luyện Trắc Nghiệm Mạng Máy Tính - PTIT
 * Hỗ trợ 586 câu hỏi (55 câu Đề gốc + 235 câu Đề nâng cao + 296 câu Ngân hàng câu hỏi INT1336)
 * Chế độ luyện tập tức thì kèm giải thích chi tiết & hệ thống phím tắt nhanh.
 */

const state = {
  allQuestions: [],
  filteredQuestions: [],
  groupFilter: 'all',     // 'all' | 'de_goc' | 'de_nangcao' | 'ngan_hang' | 'saved' | 'wrong'
  chapterFilter: 'all',   // 'all' | 'goc_1' | 'goc_2' | 'ch1'..'ch5' | 'practice' | 'nh_1'..'nh_8'
  categoryFilter: 'all',  // 'all' | specific category name
  searchQuery: '',
  viewType: 'paged',      // 'paged' | 'list'
  currentIndex: 0,
  userAnswers: {},        // { [qId]: originalOptionIndex }
  pendingAnswers: {},     // { [qId]: originalOptionIndex } (chỉ dùng khi answerMode === 'confirm')
  answerMode: 'instant',  // 'instant' | 'confirm'
  flaggedQuestions: new Set(),
  isDark: false,
  shuffleQuestions: false,
  shuffledQuestionsList: null,
  optionsPermutation: {}  // { [qId]: [originalIdx0, originalIdx1, originalIdx2, originalIdx3] }
};

let dom = {};

function initDom() {
  dom = {
    themeToggle: document.getElementById('themeToggle'),
    groupSelect: document.getElementById('groupSelect'),
    chapterSelect: document.getElementById('chapterSelect'),
    categoryFilter: document.getElementById('categoryFilter'),
    searchInput: document.getElementById('searchInput'),
    clearSearchBtn: document.getElementById('clearSearchBtn'),
    searchSlashKbd: document.getElementById('searchSlashKbd'),
    viewPagedBtn: document.getElementById('viewPagedBtn'),
    viewListBtn: document.getElementById('viewListBtn'),
    shuffleToggle: document.getElementById('shuffleToggle'),
    resetBtn: document.getElementById('resetBtn'),
    settingsWrapper: document.getElementById('settingsWrapper'),
    settingsBtn: document.getElementById('settingsBtn'),
    settingsPanel: document.getElementById('settingsPanel'),
    closeSettingsBtn: document.getElementById('closeSettingsBtn'),
    settingsActiveDot: document.getElementById('settingsActiveDot'),
    confirmShortcutHint: document.getElementById('confirmShortcutHint'),

    progressText: document.getElementById('progressText'),
    progressBar: document.getElementById('progressBar'),
    scoreBadge: document.getElementById('scoreBadge'),

    mainQuizContainer: document.getElementById('mainQuizContainer'),
    paletteContainer: document.getElementById('paletteContainer'),
    jumpUnansweredBtn: document.getElementById('jumpUnansweredBtn'),
    jumpUnansweredBtnText: document.getElementById('jumpUnansweredBtnText'),

    pagedControls: document.getElementById('pagedControls'),
    prevBtn: document.getElementById('prevBtn'),
    flagBtn: document.getElementById('flagBtn'),
    nextBtn: document.getElementById('nextBtn')
  };
}

// Fisher-Yates (Knuth) Shuffle algorithm
function fisherYatesShuffle(array) {
  const arr = [...array];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

// Generate options permutation for a question
function getOptionsPermutation(q) {
  if (!state.shuffleQuestions) {
    return [0, 1, 2, 3];
  }
  if (!state.optionsPermutation[q.id]) {
    state.optionsPermutation[q.id] = fisherYatesShuffle([0, 1, 2, 3]);
  }
  return state.optionsPermutation[q.id];
}

// Nhãn badge chương / đề thi đồng bộ theo các sắc độ của tông màu xanh dương
function getChapterBadge(q) {
  if (q.exam_type === 'ngan_hang') {
    const shortMap = {
      'ch1': 'Chương 1: Tổng Quan',
      'ch2': 'Chương 2: Tầng Ứng Dụng',
      'ch3': 'Chương 3: Tầng Giao Vận',
      'ch4': 'Chương 4: Tầng Mạng',
      'ch5': 'Chương 5: Tầng Liên Kết',
      'practice': 'Thực Hành & Công Cụ Mạng'
    };
    const label = shortMap[q.chapter_code] || q.chapter_title || 'Ngân Hàng Câu Hỏi';
    return `<span class="px-2.5 py-1 text-xs font-semibold rounded-md bg-blue-100/90 text-blue-900 dark:bg-blue-400/15 dark:text-blue-200 border border-blue-300/70 dark:border-blue-400/30">Ngân hàng • ${label}</span>`;
  }
  if (q.chapter_code === 'goc_1' || q.exam === 1) {
    return '<span class="px-2.5 py-1 text-xs font-semibold rounded-md bg-blue-600/12 text-blue-800 dark:bg-blue-500/20 dark:text-blue-200 border border-blue-300/60 dark:border-blue-500/30">Đề 1: Lý Thuyết MMT</span>';
  }
  if (q.chapter_code === 'goc_2' || q.exam === 2) {
    return '<span class="px-2.5 py-1 text-xs font-semibold rounded-md bg-blue-600/12 text-blue-800 dark:bg-blue-500/20 dark:text-blue-200 border border-blue-300/60 dark:border-blue-500/30">Đề 2: Công Cụ & Lệnh Mạng</span>';
  }
  if (q.chapter_code === 'ch1') {
    return '<span class="px-2.5 py-1 text-xs font-semibold rounded-md bg-sky-500/12 text-sky-800 dark:bg-sky-500/20 dark:text-sky-200 border border-sky-300/60 dark:border-sky-500/30">Chương 1: Tổng Quan</span>';
  }
  if (q.chapter_code === 'ch2') {
    return '<span class="px-2.5 py-1 text-xs font-semibold rounded-md bg-sky-500/12 text-sky-800 dark:bg-sky-500/20 dark:text-sky-200 border border-sky-300/60 dark:border-sky-500/30">Chương 2: Tầng Ứng Dụng</span>';
  }
  if (q.chapter_code === 'ch3') {
    return '<span class="px-2.5 py-1 text-xs font-semibold rounded-md bg-sky-500/12 text-sky-800 dark:bg-sky-500/20 dark:text-sky-200 border border-sky-300/60 dark:border-sky-500/30">Chương 3: Tầng Giao Vận</span>';
  }
  if (q.chapter_code === 'ch4') {
    return '<span class="px-2.5 py-1 text-xs font-semibold rounded-md bg-sky-500/12 text-sky-800 dark:bg-sky-500/20 dark:text-sky-200 border border-sky-300/60 dark:border-sky-500/30">Chương 4: Tầng Mạng</span>';
  }
  if (q.chapter_code === 'ch5') {
    return '<span class="px-2.5 py-1 text-xs font-semibold rounded-md bg-sky-500/12 text-sky-800 dark:bg-sky-500/20 dark:text-sky-200 border border-sky-300/60 dark:border-sky-500/30">Chương 5: Tầng Liên Kết</span>';
  }
  if (q.chapter_code === 'practice') {
    return '<span class="px-2.5 py-1 text-xs font-semibold rounded-md bg-sky-500/12 text-sky-800 dark:bg-sky-500/20 dark:text-sky-200 border border-sky-300/60 dark:border-sky-500/30">Thực Hành & Lệnh Mạng</span>';
  }
  return '<span class="px-2.5 py-1 text-xs font-semibold rounded-md bg-blue-100 text-blue-800 dark:bg-blue-900/40 dark:text-blue-200">MMT PTIT</span>';
}

async function loadAllQuestions() {
  let loadedQuestions = [];

  // 1. Kiểm tra bundle offline (window.MMT_QUESTIONS_BUNDLE)
  if (window.MMT_QUESTIONS_BUNDLE) {
    const b = window.MMT_QUESTIONS_BUNDLE;
    if (b.de_goc) {
      Object.keys(b.de_goc).forEach(k => {
        const arr = b.de_goc[k] || [];
        arr.forEach(q => {
          q.exam_type = 'goc';
          if (!q.chapter_title) {
            q.chapter_title = q.exam === 1 ? 'Đề 1: Lý Thuyết MMT Tổng Hợp' : 'Đề 2: Công Cụ & Lệnh Mạng';
          }
          if (!q.chapter_code) {
            q.chapter_code = q.exam === 1 ? 'goc_1' : 'goc_2';
          }
          loadedQuestions.push(q);
        });
      });
    }
    if (b.de_nangcao) {
      const codeMap = {
        'chuong_1_tong_quan': 'ch1',
        'chuong_2_tang_ung_dung': 'ch2',
        'chuong_3_tang_giao_van': 'ch3',
        'chuong_4_tang_mang': 'ch4',
        'chuong_5_tang_lien_ket': 'ch5',
        'cong_cu_thuc_hanh_mang': 'practice'
      };
      Object.keys(b.de_nangcao).forEach(k => {
        const arr = b.de_nangcao[k] || [];
        arr.forEach(q => {
          q.exam_type = 'nang_cao';
          q.chapter_code = codeMap[k] || 'ch' + (q.chapter || 1);
          loadedQuestions.push(q);
        });
      });
    }
    if (b.ngan_hang) {
      const nhCodeMap = {
        'phan_1_khai_niem_co_ban': 'ch1',
        'phan_2_osi_tcpip': 'ch1',
        'phan_7_an_toan_bao_mat': 'ch1',
        'phan_3_tang_ung_dung': 'ch2',
        'phan_4_tang_giao_van': 'ch3',
        'phan_5_tang_mang': 'ch4',
        'phan_6_lien_ket_vat_ly': 'ch5',
        'phan_8_cong_cu_mang': 'practice'
      };
      Object.keys(b.ngan_hang).forEach(k => {
        const arr = b.ngan_hang[k] || [];
        arr.forEach(q => {
          q.exam_type = 'ngan_hang';
          q.chapter_code = q.chapter_code || nhCodeMap[k] || 'ch1';
          loadedQuestions.push(q);
        });
      });
    }
  }

  // 2. Fallback fetch từ file JSON nếu không có bundle
  if (loadedQuestions.length === 0) {
    try {
      const fetchList = [
        { url: 'src/de_goc/de_1.json', type: 'goc', code: 'goc_1', title: 'Đề 1: Lý Thuyết MMT Tổng Hợp' },
        { url: 'src/de_goc/de_2.json', type: 'goc', code: 'goc_2', title: 'Đề 2: Công Cụ & Lệnh Mạng' },
        { url: 'src/de_nangcao/chuong_1_tong_quan.json', type: 'nang_cao', code: 'ch1' },
        { url: 'src/de_nangcao/chuong_2_tang_ung_dung.json', type: 'nang_cao', code: 'ch2' },
        { url: 'src/de_nangcao/chuong_3_tang_giao_van.json', type: 'nang_cao', code: 'ch3' },
        { url: 'src/de_nangcao/chuong_4_tang_mang.json', type: 'nang_cao', code: 'ch4' },
        { url: 'src/de_nangcao/chuong_5_tang_lien_ket.json', type: 'nang_cao', code: 'ch5' },
        { url: 'src/de_nangcao/cong_cu_thuc_hanh_mang.json', type: 'nang_cao', code: 'practice' },
        { url: 'src/ngan_hang/phan_1_khai_niem_co_ban.json', type: 'ngan_hang', code: 'ch1' },
        { url: 'src/ngan_hang/phan_2_osi_tcpip.json', type: 'ngan_hang', code: 'ch1' },
        { url: 'src/ngan_hang/phan_7_an_toan_bao_mat.json', type: 'ngan_hang', code: 'ch1' },
        { url: 'src/ngan_hang/phan_3_tang_ung_dung.json', type: 'ngan_hang', code: 'ch2' },
        { url: 'src/ngan_hang/phan_4_tang_giao_van.json', type: 'ngan_hang', code: 'ch3' },
        { url: 'src/ngan_hang/phan_5_tang_mang.json', type: 'ngan_hang', code: 'ch4' },
        { url: 'src/ngan_hang/phan_6_lien_ket_vat_ly.json', type: 'ngan_hang', code: 'ch5' },
        { url: 'src/ngan_hang/phan_8_cong_cu_mang.json', type: 'ngan_hang', code: 'practice' }
      ];

      for (const item of fetchList) {
        try {
          const res = await fetch(item.url);
          if (res.ok) {
            const data = await res.json();
            data.forEach(q => {
              q.exam_type = item.type;
              q.chapter_code = item.code;
              if (item.title && !q.chapter_title) q.chapter_title = item.title;
              loadedQuestions.push(q);
            });
          }
        } catch (e) {
          console.warn('Could not fetch ' + item.url, e);
        }
      }
    } catch (err) {
      console.error('Fetch error:', err);
    }
  }

  state.allQuestions = loadedQuestions;
  console.log(`Loaded total ${state.allQuestions.length} questions into system.`);
}

document.addEventListener('DOMContentLoaded', async () => {
  initDom();
  loadSavedTheme();
  loadSavedAnswerMode();
  await loadAllQuestions();
  loadSavedState();
  populateChapterFilter();
  populateCategoryFilter();
  applyFilters();
  bindEvents();
  updateSearchControls();
  updateSettingsUI();
  renderApp();
});

// Cập nhật danh sách Học phần / Chương thống nhất theo đúng đề cương 5 chương + Thực hành PTIT
function populateChapterFilter() {
  const group = state.groupFilter;
  const currentChapter = state.chapterFilter;

  let groupQuestions = state.allQuestions;
  if (group === 'de_goc') {
    groupQuestions = groupQuestions.filter(q => q.exam_type === 'goc');
  } else if (group === 'de_nangcao') {
    groupQuestions = groupQuestions.filter(q => q.exam_type === 'nang_cao');
  } else if (group === 'ngan_hang') {
    groupQuestions = groupQuestions.filter(q => q.exam_type === 'ngan_hang');
  } else if (group === 'saved') {
    groupQuestions = groupQuestions.filter(q => state.flaggedQuestions.has(q.id));
  } else if (group === 'wrong') {
    groupQuestions = groupQuestions.filter(q => state.userAnswers[q.id] !== undefined && state.userAnswers[q.id] !== q.correct);
  }

  const chapterDefs = [
    { value: 'goc_1',    label: '📋 Đề 1 (Gốc): Lý Thuyết MMT Tổng Hợp' },
    { value: 'goc_2',    label: '🛠️ Đề 2 (Gốc): Công Cụ & Lệnh Mạng' },
    { value: 'ch1',      label: '📖 Chương 1: Tổng Quan, Mô Hình & An Ninh Mạng' },
    { value: 'ch2',      label: '🌐 Chương 2: Tầng Ứng Dụng' },
    { value: 'ch3',      label: '⚡ Chương 3: Tầng Giao Vận' },
    { value: 'ch4',      label: '🔀 Chương 4: Tầng Mạng' },
    { value: 'ch5',      label: '🔗 Chương 5: Tầng Liên Kết & Mạng LAN' },
    { value: 'practice', label: '💻 Thực Hành & Công Cụ Mạng' }
  ];

  dom.chapterSelect.innerHTML = '';

  const validValues = ['all'];
  const allOpt = document.createElement('option');
  allOpt.value = 'all';
  allOpt.textContent = `Tất cả học phần / chương (${groupQuestions.length} câu)`;
  if (currentChapter === 'all') allOpt.selected = true;
  dom.chapterSelect.appendChild(allOpt);

  chapterDefs.forEach(ch => {
    const count = groupQuestions.filter(q => q.chapter_code === ch.value).length;
    if (count === 0) return;
    validValues.push(ch.value);
    const opt = document.createElement('option');
    opt.value = ch.value;
    opt.textContent = `${ch.label} (${count} câu)`;
    if (ch.value === currentChapter) opt.selected = true;
    dom.chapterSelect.appendChild(opt);
  });

  if (!validValues.includes(state.chapterFilter)) {
    state.chapterFilter = 'all';
    dom.chapterSelect.value = 'all';
  }
}

// Cập nhật danh sách Chuyên đề kiến thức dựa theo Nhóm và Chương đang chọn
function populateCategoryFilter() {
  let relevantQuestions = state.allQuestions;

  if (state.groupFilter === 'de_goc') {
    relevantQuestions = relevantQuestions.filter(q => q.exam_type === 'goc');
  } else if (state.groupFilter === 'de_nangcao') {
    relevantQuestions = relevantQuestions.filter(q => q.exam_type === 'nang_cao');
  } else if (state.groupFilter === 'ngan_hang') {
    relevantQuestions = relevantQuestions.filter(q => q.exam_type === 'ngan_hang');
  }

  if (state.chapterFilter !== 'all') {
    relevantQuestions = relevantQuestions.filter(q => q.chapter_code === state.chapterFilter);
  }

  const categories = Array.from(new Set(relevantQuestions.map(q => q.category).filter(Boolean))).sort();

  dom.categoryFilter.innerHTML = `<option value="all">Tất cả chuyên đề (${relevantQuestions.length} câu)</option>`;

  categories.forEach(cat => {
    const count = relevantQuestions.filter(q => q.category === cat).length;
    const opt = document.createElement('option');
    opt.value = cat;
    opt.textContent = `${cat} (${count})`;
    if (cat === state.categoryFilter) opt.selected = true;
    dom.categoryFilter.appendChild(opt);
  });

  if (!categories.includes(state.categoryFilter)) {
    state.categoryFilter = 'all';
    dom.categoryFilter.value = 'all';
  }
}

function loadSavedTheme() {
  const savedTheme = localStorage.getItem('mmt_quiz_theme');
  if (savedTheme === 'dark' || (!savedTheme && window.matchMedia('(prefers-color-scheme: dark)').matches)) {
    state.isDark = true;
    document.documentElement.setAttribute('data-theme', 'dark');
  } else {
    state.isDark = false;
    document.documentElement.removeAttribute('data-theme');
  }
  updateThemeIcon();
}

function toggleTheme() {
  state.isDark = !state.isDark;
  if (state.isDark) {
    document.documentElement.setAttribute('data-theme', 'dark');
    localStorage.setItem('mmt_quiz_theme', 'dark');
  } else {
    document.documentElement.removeAttribute('data-theme');
    localStorage.setItem('mmt_quiz_theme', 'light');
  }
  updateThemeIcon();
}

function updateThemeIcon() {
  if (!dom.themeToggle) return;
  dom.themeToggle.innerHTML = state.isDark
    ? `<svg class="w-4 h-4 sm:w-5 sm:h-5 text-blue-300" fill="currentColor" viewBox="0 0 20 20"><path fill-rule="evenodd" d="M10 2a1 1 0 011 1v1a1 1 0 11-2 0V3a1 1 0 011-1zm4 8a4 4 0 11-8 0 4 4 0 018 0zm-.464 4.95l.707.707a1 1 0 001.414-1.414l-.707-.707a1 1 0 00-1.414 1.414zm2.12-10.607a1 1 0 010 1.414l-.706.707a1 1 0 11-1.414-1.414l.707-.707a1 1 0 011.414 0zM17 11a1 1 0 100-2h-1a1 1 0 100 2h1zm-7 4a1 1 0 011 1v1a1 1 0 11-2 0v-1a1 1 0 011-1zM5.05 6.464A1 1 0 106.465 5.05l-.708-.707a1 1 0 00-1.414 1.414l.707.707zm1.414 8.486l-.707.707a1 1 0 01-1.414-1.414l.707-.707a1 1 0 011.414 1.414zM4 11a1 1 0 100-2H3a1 1 0 000 2h1z" clip-rule="evenodd"/></svg>`
    : `<svg class="w-4 h-4 sm:w-5 sm:h-5 text-blue-700" fill="currentColor" viewBox="0 0 20 20"><path d="M17.293 13.293A8 8 0 016.707 2.707a8.001 8.001 0 1010.586 10.586z"/></svg>`;
}

function updateSearchControls() {
  if (!dom.searchInput) return;
  const hasVal = dom.searchInput.value.trim().length > 0;
  if (dom.clearSearchBtn) dom.clearSearchBtn.classList.toggle('hidden', !hasVal);
  if (dom.searchSlashKbd) dom.searchSlashKbd.classList.toggle('hidden', hasVal);
}

function loadSavedState() {
  try {
    const saved = localStorage.getItem('mmt_quiz_answers');
    if (saved) state.userAnswers = JSON.parse(saved);

    const flagged = localStorage.getItem('mmt_quiz_flagged');
    if (flagged) state.flaggedQuestions = new Set(JSON.parse(flagged));
  } catch (e) {
    console.error('Failed to load state', e);
  }
}

function saveState() {
  try {
    localStorage.setItem('mmt_quiz_answers', JSON.stringify(state.userAnswers));
    localStorage.setItem('mmt_quiz_flagged', JSON.stringify(Array.from(state.flaggedQuestions)));
  } catch (e) {
    console.error('Failed to save state', e);
  }
}

let scrollAnimationId = null;

function scrollToQuestion(smooth = true) {
  if (scrollAnimationId) {
    cancelAnimationFrame(scrollAnimationId);
  }

  scrollAnimationId = requestAnimationFrame(() => {
    scrollAnimationId = null;
    const currentQ = state.filteredQuestions[state.currentIndex];
    const card = (currentQ ? document.getElementById(`q-card-${currentQ.id}`) : null)
                 || dom.mainQuizContainer.firstElementChild
                 || dom.mainQuizContainer;
    if (!card) return;

    const header = document.querySelector('header');
    const headerHeight = header ? header.offsetHeight : 64;

    const rect = card.getBoundingClientRect();
    const scrollTop = window.pageYOffset || document.documentElement.scrollTop || 0;
    const targetY = Math.max(0, Math.round(rect.top + scrollTop - headerHeight - 12));

    window.scrollTo({
      top: targetY,
      behavior: smooth ? 'smooth' : 'auto'
    });
  });
}

function bindEvents() {
  dom.themeToggle.addEventListener('click', toggleTheme);

  // Thay đổi Mục / Bộ đề
  dom.groupSelect.addEventListener('change', (e) => {
    state.groupFilter = e.target.value;
    state.chapterFilter = 'all';
    state.categoryFilter = 'all';
    state.currentIndex = 0;
    state.shuffledQuestionsList = null;
    populateChapterFilter();
    populateCategoryFilter();
    applyFilters();
    renderApp();
  });

  // Thay đổi Học phần / Chương
  dom.chapterSelect.addEventListener('change', (e) => {
    state.chapterFilter = e.target.value;
    state.categoryFilter = 'all';
    state.currentIndex = 0;
    state.shuffledQuestionsList = null;
    populateCategoryFilter();
    applyFilters();
    renderApp();
  });

  // Thay đổi Chuyên đề kiến thức
  dom.categoryFilter.addEventListener('change', (e) => {
    state.categoryFilter = e.target.value;
    state.currentIndex = 0;
    state.shuffledQuestionsList = null;
    applyFilters();
    renderApp();
  });

  // Tìm kiếm kiểu GitHub trên header
  dom.searchInput.addEventListener('input', (e) => {
    state.searchQuery = e.target.value.trim().toLowerCase();
    state.currentIndex = 0;
    state.shuffledQuestionsList = null;
    updateSearchControls();
    applyFilters();
    renderApp();
  });

  dom.searchInput.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      if (dom.searchInput.value) {
        dom.searchInput.value = '';
        state.searchQuery = '';
        state.currentIndex = 0;
        state.shuffledQuestionsList = null;
        updateSearchControls();
        applyFilters();
        renderApp();
      } else {
        dom.searchInput.blur();
      }
    }
  });

  if (dom.clearSearchBtn) {
    dom.clearSearchBtn.addEventListener('click', () => {
      dom.searchInput.value = '';
      state.searchQuery = '';
      state.currentIndex = 0;
      state.shuffledQuestionsList = null;
      updateSearchControls();
      applyFilters();
      renderApp();
      dom.searchInput.focus();
    });
  }

  dom.viewPagedBtn.addEventListener('click', () => setViewType('paged'));
  dom.viewListBtn.addEventListener('click', () => setViewType('list'));

  // Nút đảo câu hỏi và đáp án (Fisher-Yates)
  dom.shuffleToggle.addEventListener('click', () => {
    state.shuffleQuestions = !state.shuffleQuestions;
    dom.shuffleToggle.classList.toggle('bg-blue-600', state.shuffleQuestions);
    dom.shuffleToggle.classList.toggle('text-white', state.shuffleQuestions);
    dom.shuffleToggle.classList.toggle('border-blue-600', state.shuffleQuestions);
    dom.shuffleToggle.title = state.shuffleQuestions
      ? 'Đang BẬT đảo ngẫu nhiên câu hỏi & đáp án (nhấn để tắt)'
      : 'Đảo ngẫu nhiên câu hỏi & đáp án';

    state.optionsPermutation = {};
    state.shuffledQuestionsList = null;

    applyFilters();
    renderApp();
  });

  // Nút reset làm lại từ đầu
  dom.resetBtn.addEventListener('click', () => {
    if (confirm('Bạn có chắc muốn làm lại từ đầu và xóa toàn bộ câu trả lời hiện tại?')) {
      state.userAnswers = {};
      state.pendingAnswers = {};
      state.flaggedQuestions.clear();
      saveState();
      renderApp();
    }
  });

  // Cài đặt kiểu chọn đáp án (Popover)
  if (dom.settingsBtn && dom.settingsPanel) {
    dom.settingsBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      toggleSettingsPanel();
    });

    if (dom.closeSettingsBtn) {
      dom.closeSettingsBtn.addEventListener('click', () => closeSettingsPanel());
    }

    dom.settingsPanel.querySelectorAll('.answer-mode-option').forEach(btn => {
      btn.addEventListener('click', () => {
        const mode = btn.getAttribute('data-answer-mode');
        setAnswerMode(mode);
        closeSettingsPanel();
      });
    });

    document.addEventListener('click', (e) => {
      if (!dom.settingsPanel.classList.contains('hidden') &&
          dom.settingsWrapper && !dom.settingsWrapper.contains(e.target)) {
        closeSettingsPanel();
      }
    });
  }

  dom.prevBtn.addEventListener('click', () => {
    if (state.currentIndex > 0) {
      state.currentIndex--;
      renderApp();
      scrollToQuestion();
    }
  });

  if (dom.flagBtn) {
    dom.flagBtn.addEventListener('click', () => {
      const currentQ = state.filteredQuestions[state.currentIndex];
      if (!currentQ) return;
      toggleQuestionFlag(currentQ.id);
    });
  }

  dom.nextBtn.addEventListener('click', () => {
    if (state.currentIndex < state.filteredQuestions.length - 1) {
      state.currentIndex++;
      renderApp();
      scrollToQuestion();
    }
  });

  if (dom.jumpUnansweredBtn) {
    dom.jumpUnansweredBtn.addEventListener('click', () => {
      jumpToNextUnanswered();
    });
  }

  // Hệ thống phím tắt bàn phím (hỗ trợ bộ gõ tiếng Việt Telex/UniKey + GitHub search "/")
  const IME_BURST_IDLE_MS = 25;
  const IME_DUP_GUARD_MS = 35;
  const SWALLOWED_KEYUP_WINDOW_MS = 600;
  const OPTION_CODE_MAP = {
    Digit1: 0, Digit2: 1, Digit3: 2, Digit4: 3,
    KeyA: 0, KeyB: 1, KeyC: 2, KeyD: 3
  };
  const NUMPAD_CODE_MAP = { Numpad1: 0, Numpad2: 1, Numpad3: 2, Numpad4: 3 };
  const TELEX_GRAVE_SET = new Set(['à', 'ầ', 'ằ', 'è', 'ề', 'ì', 'ò', 'ồ', 'ờ', 'ù', 'ừ', 'ỳ']);
  const TELEX_HOOK_SET = new Set(['ả', 'ẩ', 'ẳ', 'ẻ', 'ể', 'ỉ', 'ỏ', 'ổ', 'ở', 'ủ', 'ử', 'ỷ']);

  let imeBurstTimer = null;
  let imeBurstBackspaces = 0;
  let imeBurstEntries = [];
  let imeBurstEntryCodes = new Set();
  let swallowedKeyupCandidate = null;
  let pendingSwallowedKeyupAt = -Infinity;
  let lastShortcut = { action: '', at: -Infinity };

  function isEditableTarget(el) {
    if (!el) return false;
    const tag = el.tagName;
    return tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT' || el.isContentEditable;
  }

  function resolveActionFromCode(code, numLock) {
    if (code === 'ArrowLeft' || code === 'KeyQ') return 'prev';
    if (code === 'ArrowRight' || code === 'KeyE') return 'next';
    if (typeof OPTION_CODE_MAP[code] === 'number') return `opt:${OPTION_CODE_MAP[code]}`;
    if (numLock && typeof NUMPAD_CODE_MAP[code] === 'number') return `opt:${NUMPAD_CODE_MAP[code]}`;
    if (code === 'KeyR') return 'retry';
    if (code === 'KeyF') return 'flag';
    return null;
  }

  function resolveTelexAccentAction(key) {
    const k = (key || '').normalize('NFC').toLowerCase();
    if (TELEX_GRAVE_SET.has(k)) return 'flag';
    if (TELEX_HOOK_SET.has(k)) return 'retry';
    if (k === 'ê') return 'next';
    if (k === 'â') return 'opt:0';
    if (k === 'đ') return 'opt:3';
    return null;
  }

  function resolveActionFromKey(key) {
    const accentAction = resolveTelexAccentAction(key);
    if (accentAction) return accentAction;
    const k = (key || '').normalize('NFC').toLowerCase();
    if (k === 'arrowleft' || k === 'q') return 'prev';
    if (k === 'arrowright' || k === 'e') return 'next';
    if (k === '1' || k === 'a') return 'opt:0';
    if (k === '2' || k === 'b') return 'opt:1';
    if (k === '3' || k === 'c') return 'opt:2';
    if (k === '4' || k === 'd') return 'opt:3';
    if (k === 'r') return 'retry';
    if (k === 'f') return 'flag';
    return null;
  }

  function resolveBurstAction(backspaces, entries) {
    if (entries.length === 0) return null;
    // Khi số ký tự bơm ra > số Backspace (vd: BS + e + e, BS + ê + f), UniKey đang khôi phục ký tự gốc
    // kèm phím người dùng vừa bấm ở cuối chuỗi.
    if (entries.length > backspaces) {
      const last = entries[entries.length - 1];
      return resolveActionFromCode(last.code, last.numLock) || resolveActionFromKey(last.key);
    }
    // Khi số ký tự <= số Backspace (vd: BS + ê, BS + BS + đ + e), UniKey vừa ghép dấu tiếng Việt.
    for (const entry of entries) {
      const accentAction = resolveTelexAccentAction(entry.key);
      if (accentAction) return accentAction;
    }
    const last = entries[entries.length - 1];
    return resolveActionFromCode(last.code, last.numLock) || resolveActionFromKey(last.key);
  }

  function executePagedAction(action, isRepeat = false) {
    if (!action || state.viewType !== 'paged') return false;
    const now = performance.now();
    // Chặn kích hoạt kép khi bộ gõ bơm 2 ký tự giống nhau trong vài mili-giây không kèm Backspace
    if (!isRepeat && lastShortcut.action === action && (now - lastShortcut.at) < IME_DUP_GUARD_MS) {
      return false;
    }
    lastShortcut = { action, at: now };

    if (action === 'prev') {
      dom.prevBtn.click();
      return true;
    }
    if (action === 'next') {
      dom.nextBtn.click();
      return true;
    }

    const currentQ = state.filteredQuestions[state.currentIndex];
    if (!currentQ) return false;

    if (action.startsWith('opt:')) {
      const visualIdx = Number(action.slice(4));
      const perm = getOptionsPermutation(currentQ);
      const origOptIndex = perm[visualIdx];
      if (origOptIndex !== undefined) {
        selectOption(currentQ.id, origOptIndex, true);
        return true;
      }
      return false;
    }
    if (action === 'retry') {
      retryQuestion(currentQ.id);
      return true;
    }
    if (action === 'flag') {
      toggleQuestionFlag(currentQ.id);
      return true;
    }
    return false;
  }

  function flushImeBurst() {
    if (imeBurstTimer !== null) {
      clearTimeout(imeBurstTimer);
      imeBurstTimer = null;
    }
    const backspaces = imeBurstBackspaces;
    const entries = imeBurstEntries;
    const keyupFallback = swallowedKeyupCandidate;
    imeBurstBackspaces = 0;
    imeBurstEntries = [];
    imeBurstEntryCodes = new Set();
    swallowedKeyupCandidate = null;

    if (state.viewType !== 'paged' || isEditableTarget(document.activeElement)) {
      return false;
    }

    const action = resolveBurstAction(backspaces, entries);
    if (action) {
      pendingSwallowedKeyupAt = -Infinity;
      return executePagedAction(action, false);
    }
    if (keyupFallback) {
      pendingSwallowedKeyupAt = -Infinity;
      return executePagedAction(keyupFallback, false);
    }
    // Dự phòng nếu UniKey dùng clipboard (BS + Ctrl+V) hoặc trình duyệt trả 'Unidentified' trên keydown
    pendingSwallowedKeyupAt = performance.now();
    return false;
  }

  function scheduleImeBurstFlush() {
    if (imeBurstTimer !== null) {
      clearTimeout(imeBurstTimer);
    }
    imeBurstTimer = setTimeout(flushImeBurst, IME_BURST_IDLE_MS);
  }

  document.addEventListener('keydown', (e) => {
    // Bỏ qua nếu đang giữ phím bổ trợ (Ctrl / Alt / Meta) để không cản Ctrl+R, Ctrl+F...
    if (e.ctrlKey || e.metaKey || e.altKey) {
      if (imeBurstTimer === null) pendingSwallowedKeyupAt = -Infinity;
      return;
    }

    const isTyping = isEditableTarget(e.target);

    // Đóng popover Cài đặt khi nhấn Escape
    if (e.key === 'Escape' && dom.settingsPanel && !dom.settingsPanel.classList.contains('hidden')) {
      e.preventDefault();
      closeSettingsPanel();
      return;
    }

    // Phím "/" mở nhanh ô tìm kiếm kiểu GitHub
    if (e.key === '/' && !isTyping) {
      e.preventDefault();
      dom.searchInput.focus();
      dom.searchInput.select();
      return;
    }

    if (isTyping || state.viewType !== 'paged') return;

    const code = e.code || '';
    const numLock = Boolean(e.getModifierState && e.getModifierState('NumLock'));

    // Gom chuỗi Backspace + ký tự thay thế do UniKey bơm ra thành đúng 1 thao tác phím
    if (code === 'Backspace' || e.key === 'Backspace') {
      e.preventDefault();
      imeBurstBackspaces++;
      scheduleImeBurstFlush();
      return;
    }

    if (imeBurstTimer !== null) {
      if (code === 'ArrowLeft' || code === 'ArrowRight' || e.key === 'ArrowLeft' || e.key === 'ArrowRight') {
        flushImeBurst();
      } else {
        imeBurstEntries.push({ code, key: e.key, numLock });
        if (code) imeBurstEntryCodes.add(code);
        if (resolveActionFromCode(code, numLock) || resolveActionFromKey(e.key)) {
          e.preventDefault();
        }
        scheduleImeBurstFlush();
        return;
      }
    }

    pendingSwallowedKeyupAt = -Infinity;

    // Enter: xác nhận đáp án đang chọn tạm khi bật chế độ "Chọn trước, xác nhận sau"
    if (e.key === 'Enter' && state.answerMode === 'confirm') {
      const currentQ = state.filteredQuestions[state.currentIndex];
      const insideHeader = e.target.closest && e.target.closest('header');
      if (currentQ && !insideHeader &&
          state.userAnswers[currentQ.id] === undefined &&
          state.pendingAnswers[currentQ.id] !== undefined) {
        e.preventDefault();
        confirmAnswer(currentQ.id);
        return;
      }
    }

    const action = resolveActionFromCode(code, numLock) || resolveActionFromKey(e.key);
    if (!action) return;

    if (!action.startsWith('opt:')) {
      e.preventDefault();
    }
    executePagedAction(action, Boolean(e.repeat));
  });

  document.addEventListener('keyup', (e) => {
    if (e.ctrlKey || e.metaKey || e.altKey) return;
    if (state.viewType !== 'paged' || isEditableTarget(e.target)) return;

    const code = e.code || '';
    if (!code || code === 'ArrowLeft' || code === 'ArrowRight') return;
    const numLock = Boolean(e.getModifierState && e.getModifierState('NumLock'));
    const action = resolveActionFromCode(code, numLock);
    if (!action) return;

    if (imeBurstTimer !== null) {
      if (!imeBurstEntryCodes.has(code)) {
        swallowedKeyupCandidate = action;
      }
      return;
    }

    if ((performance.now() - pendingSwallowedKeyupAt) < SWALLOWED_KEYUP_WINDOW_MS) {
      pendingSwallowedKeyupAt = -Infinity;
      executePagedAction(action, false);
    }
  });

  // Hỗ trợ vuốt ngang trên giao diện mobile (trái -> phải: câu trước, phải -> trái: câu tiếp)
  initMobileSwipeNavigation();
}

function initMobileSwipeNavigation() {
  const swipeZone = dom.mainQuizContainer ? dom.mainQuizContainer.parentElement : null;
  if (!swipeZone) return;

  let startX = 0;
  let startY = 0;
  let startTime = 0;
  let tracking = false;
  let directionLocked = null; // 'horizontal' | 'vertical' | null
  let activeCard = null;

  function resetCardTransform(animate = true) {
    if (!activeCard) return;
    activeCard.style.transition = animate ? 'transform 0.18s ease-out' : '';
    activeCard.style.transform = '';
    if (animate) {
      const cardRef = activeCard;
      setTimeout(() => {
        if (cardRef) cardRef.style.transition = '';
      }, 200);
    }
  }

  swipeZone.addEventListener('touchstart', (e) => {
    if (state.viewType !== 'paged' || state.filteredQuestions.length <= 1) return;
    if (e.touches.length !== 1) {
      tracking = false;
      return;
    }
    if (dom.settingsPanel && !dom.settingsPanel.classList.contains('hidden')) return;

    const target = e.target;
    if (!target) return;
    const tag = target.tagName;
    if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;

    // Bỏ qua nếu đang chạm vào khối code có thanh cuộn ngang (route print, Wireshark...)
    const pre = target.closest ? target.closest('pre') : null;
    if (pre && pre.scrollWidth > pre.clientWidth + 2) return;

    const touch = e.touches[0];
    startX = touch.clientX;
    startY = touch.clientY;
    startTime = performance.now();
    tracking = true;
    directionLocked = null;
    activeCard = dom.mainQuizContainer.firstElementChild;
    if (activeCard) {
      activeCard.style.transition = 'none';
    }
  }, { passive: true });

  swipeZone.addEventListener('touchmove', (e) => {
    if (!tracking || e.touches.length !== 1) return;
    const touch = e.touches[0];
    const dx = touch.clientX - startX;
    const dy = touch.clientY - startY;

    if (!directionLocked) {
      if (Math.abs(dx) < 10 && Math.abs(dy) < 10) return;
      if (Math.abs(dx) > Math.abs(dy) * 1.35) {
        directionLocked = 'horizontal';
      } else {
        directionLocked = 'vertical';
        tracking = false;
        resetCardTransform(false);
        return;
      }
    }

    if (directionLocked === 'horizontal' && activeCard) {
      // Nếu người dùng đang bôi đen văn bản thì không kéo thẻ câu hỏi
      const sel = window.getSelection ? window.getSelection().toString().trim() : '';
      if (sel.length > 0) {
        tracking = false;
        resetCardTransform(false);
        return;
      }

      const canGoPrev = dx > 0 && state.currentIndex > 0;
      const canGoNext = dx < 0 && state.currentIndex < state.filteredQuestions.length - 1;
      const factor = (canGoPrev || canGoNext) ? 0.28 : 0.1;
      const maxOffset = (canGoPrev || canGoNext) ? 56 : 16;
      const clamped = Math.max(-maxOffset, Math.min(maxOffset, dx * factor));
      activeCard.style.transform = `translateX(${clamped}px)`;
    }
  }, { passive: true });

  swipeZone.addEventListener('touchend', (e) => {
    if (!tracking) return;
    tracking = false;

    const touch = e.changedTouches && e.changedTouches[0];
    if (!touch) {
      resetCardTransform(true);
      return;
    }

    const dx = touch.clientX - startX;
    const dy = touch.clientY - startY;
    const elapsed = performance.now() - startTime;
    const sel = window.getSelection ? window.getSelection().toString().trim() : '';

    const isSwipe =
      sel.length === 0 &&
      Math.abs(dx) > Math.abs(dy) * 1.35 &&
      (Math.abs(dx) >= 55 || (Math.abs(dx) >= 35 && elapsed <= 260));

    if (!isSwipe) {
      resetCardTransform(true);
      return;
    }

    // Trái -> phải (dx > 0): quay về câu trước; Phải -> trái (dx < 0): sang câu tiếp theo
    if (dx > 0 && state.currentIndex > 0) {
      state.currentIndex--;
      renderApp();
      const newCard = dom.mainQuizContainer.firstElementChild;
      if (newCard) {
        newCard.classList.remove('fade-in');
        newCard.classList.add('slide-in-left');
      }
      scrollToQuestion();
    } else if (dx < 0 && state.currentIndex < state.filteredQuestions.length - 1) {
      state.currentIndex++;
      renderApp();
      const newCard = dom.mainQuizContainer.firstElementChild;
      if (newCard) {
        newCard.classList.remove('fade-in');
        newCard.classList.add('slide-in-right');
      }
      scrollToQuestion();
    } else {
      resetCardTransform(true);
    }
  }, { passive: true });

  swipeZone.addEventListener('touchcancel', () => {
    tracking = false;
    directionLocked = null;
    resetCardTransform(true);
  }, { passive: true });
}

function setViewType(type) {
  state.viewType = type;
  if (type === 'paged') {
    dom.viewPagedBtn.className = 'px-2.5 py-1 text-xs font-semibold rounded-lg bg-blue-600 text-white shadow-xs transition';
    dom.viewListBtn.className = 'px-2.5 py-1 text-xs font-medium rounded-lg text-blue-700/80 dark:text-blue-300/80 hover:text-blue-900 dark:hover:text-white transition';
    dom.pagedControls.classList.remove('hidden');
    renderApp();
    scrollToQuestion(false);
  } else {
    dom.viewListBtn.className = 'px-2.5 py-1 text-xs font-semibold rounded-lg bg-blue-600 text-white shadow-xs transition';
    dom.viewPagedBtn.className = 'px-2.5 py-1 text-xs font-medium rounded-lg text-blue-700/80 dark:text-blue-300/80 hover:text-blue-900 dark:hover:text-white transition';
    dom.pagedControls.classList.add('hidden');
    renderApp();
  }
}

function applyFilters() {
  let list = [...state.allQuestions];

  // 1. Lọc theo Mục / Bộ đề
  if (state.groupFilter === 'de_goc') {
    list = list.filter(q => q.exam_type === 'goc');
  } else if (state.groupFilter === 'de_nangcao') {
    list = list.filter(q => q.exam_type === 'nang_cao');
  } else if (state.groupFilter === 'ngan_hang') {
    list = list.filter(q => q.exam_type === 'ngan_hang');
  } else if (state.groupFilter === 'saved') {
    list = list.filter(q => state.flaggedQuestions.has(q.id));
  } else if (state.groupFilter === 'wrong') {
    list = list.filter(q => state.userAnswers[q.id] !== undefined && state.userAnswers[q.id] !== q.correct);
  }

  // 2. Lọc theo Học phần / Chương
  if (state.chapterFilter !== 'all') {
    list = list.filter(q => q.chapter_code === state.chapterFilter);
  }

  // 3. Lọc theo Chuyên đề kiến thức
  if (state.categoryFilter !== 'all') {
    list = list.filter(q => q.category === state.categoryFilter);
  }

  // 4. Tìm kiếm từ khóa
  if (state.searchQuery) {
    const qText = state.searchQuery;
    list = list.filter(q =>
      (q.question && q.question.toLowerCase().includes(qText)) ||
      (q.options && q.options.some(opt => opt.toLowerCase().includes(qText))) ||
      (q.category && q.category.toLowerCase().includes(qText)) ||
      (q.explanation && q.explanation.toLowerCase().includes(qText))
    );
  }

  // 5. Đảo câu hỏi bằng Fisher-Yates shuffle
  if (state.shuffleQuestions) {
    if (!state.shuffledQuestionsList) {
      state.shuffledQuestionsList = fisherYatesShuffle(list);
    }
    list = state.shuffledQuestionsList;
  } else {
    state.shuffledQuestionsList = null;
  }

  state.filteredQuestions = list;
  if (state.currentIndex >= list.length) {
    state.currentIndex = Math.max(0, list.length - 1);
  }
}

// Quản lý cài đặt kiểu chọn đáp án ('instant' | 'confirm')
function loadSavedAnswerMode() {
  const saved = localStorage.getItem('mmt_answer_mode');
  state.answerMode = saved === 'confirm' ? 'confirm' : 'instant';
}

function setAnswerMode(mode) {
  const normalized = mode === 'confirm' ? 'confirm' : 'instant';
  if (state.answerMode === normalized) {
    updateSettingsUI();
    return;
  }
  state.answerMode = normalized;
  state.pendingAnswers = {};
  try {
    localStorage.setItem('mmt_answer_mode', normalized);
  } catch (e) {
    console.error('Failed to save answer mode', e);
  }
  updateSettingsUI();
  renderApp();
}

function toggleSettingsPanel() {
  if (!dom.settingsPanel || !dom.settingsBtn) return;
  const willOpen = dom.settingsPanel.classList.contains('hidden');
  dom.settingsPanel.classList.toggle('hidden', !willOpen);
  dom.settingsBtn.setAttribute('aria-expanded', String(willOpen));
}

function closeSettingsPanel() {
  if (!dom.settingsPanel || !dom.settingsBtn) return;
  dom.settingsPanel.classList.add('hidden');
  dom.settingsBtn.setAttribute('aria-expanded', 'false');
}

function updateSettingsUI() {
  document.documentElement.setAttribute('data-answer-mode', state.answerMode);
  if (dom.settingsPanel) {
    dom.settingsPanel.querySelectorAll('.answer-mode-option').forEach(btn => {
      const isMatch = btn.getAttribute('data-answer-mode') === state.answerMode;
      btn.classList.toggle('is-active', isMatch);
    });
  }
  if (dom.settingsActiveDot) {
    dom.settingsActiveDot.classList.toggle('hidden', state.answerMode !== 'confirm');
  }
  if (dom.confirmShortcutHint) {
    dom.confirmShortcutHint.classList.toggle('hidden', state.answerMode !== 'confirm');
  }
}

// Xử lý chọn đáp án trong chế độ luyện tập
function selectOption(questionId, origOptIndex, fromKeyboard = false) {
  if (state.userAnswers[questionId] !== undefined) {
    return;
  }

  if (state.answerMode === 'confirm') {
    // Không re-render làm mất vùng bôi đen khi người dùng đang kéo chọn chữ trên dòng đáp án bằng chuột
    if (!fromKeyboard) {
      const selectedText = window.getSelection ? window.getSelection().toString().trim() : '';
      if (selectedText.length > 0) {
        return;
      }
    }
    state.pendingAnswers[questionId] = origOptIndex;
    renderApp();
    return;
  }

  state.userAnswers[questionId] = origOptIndex;
  saveState();
  renderApp();
}

// Xác nhận chốt đáp án đang chọn tạm (chế độ 'confirm' hoặc phím Enter)
function confirmAnswer(questionId) {
  if (state.userAnswers[questionId] !== undefined) return;
  const pendingIdx = state.pendingAnswers[questionId];
  if (pendingIdx === undefined) return;

  state.userAnswers[questionId] = pendingIdx;
  delete state.pendingAnswers[questionId];
  saveState();
  renderApp();
}

// Cho phép làm lại câu hiện tại (phím R hoặc nút Làm lại câu này)
function retryQuestion(questionId) {
  const hasAnswered = state.userAnswers[questionId] !== undefined;
  const hasPending = state.pendingAnswers[questionId] !== undefined;
  if (!hasAnswered && !hasPending) return;
  delete state.userAnswers[questionId];
  delete state.pendingAnswers[questionId];
  saveState();
  renderApp();
}

function renderApp() {
  renderProgress();
  renderPalette();
  if (state.viewType === 'paged') {
    renderPagedView();
  } else {
    renderListView();
  }
}

function renderProgress() {
  const total = state.filteredQuestions.length;
  const answered = state.filteredQuestions.filter(q => state.userAnswers[q.id] !== undefined).length;
  const percent = total > 0 ? Math.round((answered / total) * 100) : 0;

  dom.progressText.textContent = `${answered} / ${total} câu đã làm (${percent}%)`;
  dom.progressBar.style.width = `${percent}%`;

  let correct = 0;
  state.filteredQuestions.forEach(q => {
    if (state.userAnswers[q.id] === q.correct) correct++;
  });
  const score10 = total > 0 ? ((correct / total) * 10).toFixed(1) : '0.0';
  dom.scoreBadge.textContent = `Điểm: ${score10}/10 (${correct}/${total} câu đúng)`;
}

function findNextUnansweredIndex() {
  const list = state.filteredQuestions;
  const total = list.length;
  if (total === 0) return -1;

  const start = (state.currentIndex >= 0 && state.currentIndex < total) ? state.currentIndex : -1;
  for (let offset = 1; offset <= total; offset++) {
    const idx = (start + offset) % total;
    if (state.userAnswers[list[idx].id] === undefined) {
      return idx;
    }
  }
  return -1;
}

function jumpToNextUnanswered() {
  const targetIdx = findNextUnansweredIndex();
  if (targetIdx === -1) return;

  const targetQ = state.filteredQuestions[targetIdx];
  state.currentIndex = targetIdx;
  if (state.viewType === 'list') {
    const targetCard = document.getElementById(`q-card-${targetQ.id}`);
    if (targetCard) targetCard.scrollIntoView({ behavior: 'smooth', block: 'center' });
  } else {
    renderApp();
    scrollToQuestion();
  }
}

function updateJumpUnansweredButton() {
  if (!dom.jumpUnansweredBtn) return;
  const total = state.filteredQuestions.length;
  const unansweredCount = state.filteredQuestions.filter(q => state.userAnswers[q.id] === undefined).length;
  dom.jumpUnansweredBtn.disabled = unansweredCount === 0;

  if (dom.jumpUnansweredBtnText) {
    dom.jumpUnansweredBtnText.textContent = (total > 0 && unansweredCount === 0) ? 'Đã làm hết' : 'Câu chưa làm';
  }
  if (total === 0) {
    dom.jumpUnansweredBtn.title = 'Không có câu hỏi phù hợp';
  } else if (unansweredCount === 0) {
    dom.jumpUnansweredBtn.title = 'Bạn đã làm hết các câu trong danh sách hiện tại';
  } else {
    dom.jumpUnansweredBtn.title = `Chuyển tới câu chưa làm tiếp theo (còn ${unansweredCount} câu)`;
  }
}

function renderPalette() {
  const container = dom.paletteContainer;
  const prevScrollTop = container.scrollTop;
  container.innerHTML = '';
  updateJumpUnansweredButton();
  if (state.filteredQuestions.length === 0) {
    container.innerHTML = '<p class="text-xs text-slate-500 col-span-full text-center py-2">Không có câu hỏi phù hợp.</p>';
    return;
  }

  let activeBtn = null;

  state.filteredQuestions.forEach((q, idx) => {
    const btn = document.createElement('button');
    btn.className = 'palette-btn';
    btn.textContent = idx + 1;

    const isAnswered = state.userAnswers[q.id] !== undefined;
    const isFlagged = state.flaggedQuestions.has(q.id);
    const isActive = state.viewType === 'paged' && state.currentIndex === idx;

    if (isActive) {
      btn.classList.add('active');
      activeBtn = btn;
    }
    if (isFlagged) btn.classList.add('marked');

    if (isAnswered) {
      if (state.userAnswers[q.id] === q.correct) {
        btn.classList.add('correct-eval');
      } else {
        btn.classList.add('wrong-eval');
      }
    }

    btn.addEventListener('click', () => {
      state.currentIndex = idx;
      if (state.viewType === 'list') {
        const targetCard = document.getElementById(`q-card-${q.id}`);
        if (targetCard) targetCard.scrollIntoView({ behavior: 'smooth', block: 'center' });
      } else {
        renderApp();
        scrollToQuestion();
      }
    });

    container.appendChild(btn);
  });

  // Giữ vị trí cuộn cũ rồi tự động cuộn trong bảng câu hỏi để hàng chứa câu đang xem luôn nằm trọn trong khung nhìn
  container.scrollTop = prevScrollTop;
  if (activeBtn) {
    const contRect = container.getBoundingClientRect();
    const btnRect = activeBtn.getBoundingClientRect();
    const margin = 6;
    if (btnRect.top < contRect.top + margin) {
      container.scrollTop += (btnRect.top - contRect.top) - margin;
    } else if (btnRect.bottom > contRect.bottom - margin) {
      container.scrollTop += (btnRect.bottom - contRect.bottom) + margin;
    }
  }
}

function renderPagedView() {
  if (state.filteredQuestions.length === 0) {
    dom.mainQuizContainer.innerHTML = `
      <div class="bg-[#f3efe1] dark:bg-[#111c33] rounded-2xl p-10 text-center border border-[#d6ceb4] dark:border-blue-900/50 shadow-sm">
        <div class="w-16 h-16 bg-blue-600/10 dark:bg-blue-950/60 text-blue-600 dark:text-blue-400 rounded-full flex items-center justify-center mx-auto mb-3">
          <svg class="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"/></svg>
        </div>
        <h3 class="text-lg font-bold text-slate-800 dark:text-slate-100 mb-1">Không tìm thấy câu hỏi phù hợp</h3>
        <p class="text-slate-500 dark:text-slate-400 text-sm max-w-sm mx-auto">Vui lòng điều chỉnh lại bộ lọc hoặc từ khóa tìm kiếm.</p>
        <button onclick="resetFilter()" class="mt-4 px-4 py-2 bg-blue-600 text-white rounded-xl text-sm font-semibold hover:bg-blue-700 transition shadow-sm">
          Đặt lại bộ lọc về mặc định
        </button>
      </div>
    `;
    dom.pagedControls.classList.add('hidden');
    return;
  }

  dom.pagedControls.classList.remove('hidden');
  const q = state.filteredQuestions[state.currentIndex];
  dom.mainQuizContainer.innerHTML = createQuestionCardHtml(q, state.currentIndex);

  dom.prevBtn.disabled = state.currentIndex === 0;
  dom.nextBtn.disabled = state.currentIndex === state.filteredQuestions.length - 1;

  if (dom.flagBtn) {
    const isFlagged = state.flaggedQuestions.has(q.id);
    if (isFlagged) {
      dom.flagBtn.className = 'px-4 py-2 rounded-xl border border-blue-500 bg-blue-600/10 dark:bg-blue-900/50 text-blue-800 dark:text-blue-200 font-semibold text-sm transition flex items-center shadow-xs';
      dom.flagBtn.innerHTML = `<svg class="w-4 h-4 mr-1.5 text-blue-500 dark:text-blue-400 fill-current" fill="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 5a2 2 0 012-2h10a2 2 0 012 2v16l-7-3.5L5 21V5z"/></svg> <span id="flagBtnText">Đã đánh dấu</span>`;
    } else {
      dom.flagBtn.className = 'px-4 py-2 rounded-xl border border-[#cfc6ab] dark:border-blue-800/80 hover:bg-[#e5dfc9] dark:hover:bg-blue-900/40 font-medium text-sm transition flex items-center text-blue-800 dark:text-blue-200';
      dom.flagBtn.innerHTML = `<svg class="w-4 h-4 mr-1.5 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 5a2 2 0 012-2h10a2 2 0 012 2v16l-7-3.5L5 21V5z"/></svg> <span id="flagBtnText">Đánh dấu xem lại</span>`;
    }
  }
}

function renderListView() {
  if (state.filteredQuestions.length === 0) {
    dom.mainQuizContainer.innerHTML = `
      <div class="bg-[#f3efe1] dark:bg-[#111c33] rounded-2xl p-10 text-center border border-[#d6ceb4] dark:border-blue-900/50 shadow-sm">
        <p class="text-slate-600 dark:text-slate-400 text-base">Không tìm thấy câu hỏi nào phù hợp với bộ lọc!</p>
      </div>
    `;
    return;
  }

  dom.mainQuizContainer.innerHTML = state.filteredQuestions.map((q, idx) => createQuestionCardHtml(q, idx)).join('');
}

function createQuestionCardHtml(q, displayIdx) {
  const selectedOrigIdx = state.userAnswers[q.id];
  const isAnswered = selectedOrigIdx !== undefined;
  const pendingOrigIdx = !isAnswered && state.answerMode === 'confirm' ? state.pendingAnswers[q.id] : undefined;
  const hasPending = pendingOrigIdx !== undefined;
  const isFlagged = state.flaggedQuestions.has(q.id);
  const isList = state.viewType === 'list';

  const letters = ['A', 'B', 'C', 'D'];
  const perm = getOptionsPermutation(q);

  const optionsHtml = perm.map((origOptIdx, visualIdx) => {
    const optText = q.options[origOptIdx];
    let optionClass = 'option-label';
    let checkIcon = '';

    const isThisConfirmed = isAnswered && selectedOrigIdx === origOptIdx;
    const isThisPending = hasPending && pendingOrigIdx === origOptIdx;
    const isThisSelected = isThisConfirmed || isThisPending;
    const isThisCorrect = origOptIdx === q.correct;

    if (isAnswered) {
      if (isThisCorrect) {
        optionClass += ' correct';
        checkIcon = `<span class="option-status ml-auto text-emerald-600 dark:text-emerald-400 font-bold text-xs flex items-center shrink-0 pl-2"><svg class="w-4 h-4 mr-1" fill="currentColor" viewBox="0 0 20 20"><path fill-rule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clip-rule="evenodd"/></svg> Đáp án đúng</span>`;
      } else if (isThisConfirmed) {
        optionClass += ' incorrect';
        checkIcon = `<span class="option-status ml-auto text-rose-600 dark:text-rose-400 font-bold text-xs flex items-center shrink-0 pl-2"><svg class="w-4 h-4 mr-1" fill="currentColor" viewBox="0 0 20 20"><path fill-rule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z" clip-rule="evenodd"/></svg> Lựa chọn của bạn</span>`;
      }
    } else if (isThisPending) {
      optionClass += ' selected';
      checkIcon = `<span class="option-status ml-auto text-blue-600 dark:text-blue-400 font-semibold text-xs flex items-center shrink-0 pl-2">Đang chọn</span>`;
    }

    const disabledAttr = isAnswered ? 'style="cursor: default;"' : '';

    return `
      <div class="${optionClass} mb-2.5" ${disabledAttr} onclick="selectOption(${q.id}, ${origOptIdx})">
        <div class="option-letter w-7 h-7 rounded-full border flex items-center justify-center font-bold text-xs mr-3 shrink-0 ${isThisSelected ? 'bg-blue-600 text-white border-blue-600' : 'bg-blue-600/10 dark:bg-blue-950/60 border-blue-600/25 dark:border-blue-800 text-blue-800 dark:text-blue-200'}">
          ${letters[visualIdx]}
        </div>
        <div class="option-text flex-1 text-slate-800 dark:text-slate-200 text-sm md:text-base leading-relaxed">
          ${optText}
        </div>
        ${checkIcon}
      </div>
    `;
  }).join('');

  let confirmActionHtml = '';
  if (!isAnswered && state.answerMode === 'confirm') {
    const pendingVisualIdx = hasPending ? perm.indexOf(pendingOrigIdx) : -1;
    const pendingLetter = pendingVisualIdx >= 0 ? letters[pendingVisualIdx] : '';
    confirmActionHtml = `
      <div class="mt-4 pt-3 border-t border-[#dcd5bf] dark:border-blue-900/50 flex flex-wrap items-center justify-between gap-3">
        <span class="text-xs text-slate-600 dark:text-slate-400">
          ${hasPending
            ? `Bạn đang chọn đáp án <strong class="text-blue-700 dark:text-blue-300">${pendingLetter}</strong> — có thể đổi đáp án khác trước khi chốt.`
            : 'Chọn một đáp án ở trên, sau đó nhấn Xác nhận để kiểm tra.'}
        </span>
        <button
          type="button"
          onclick="confirmAnswer(${q.id})"
          ${hasPending ? '' : 'disabled'}
          class="px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-semibold text-sm transition flex items-center gap-2 shadow-sm shadow-blue-600/20 disabled:opacity-40 disabled:cursor-not-allowed"
        >
          <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.2" d="M5 13l4 4L19 7"/></svg>
          <span>Xác nhận đáp án</span>
          ${!isList ? '<kbd class="kbd-on-primary">Enter</kbd>' : ''}
        </button>
      </div>
    `;
  }

  let explanationHtml = '';
  if (isAnswered) {
    const isCorrect = selectedOrigIdx === q.correct;
    const visualCorrectIdx = perm.indexOf(q.correct);
    const correctLetter = visualCorrectIdx >= 0 ? letters[visualCorrectIdx] : letters[q.correct];

    explanationHtml = `
      <div class="mt-4 p-4 rounded-xl border ${isCorrect ? 'bg-emerald-600/10 dark:bg-emerald-950/30 border-emerald-600/30 dark:border-emerald-800 text-emerald-950 dark:text-emerald-200' : 'bg-rose-600/10 dark:bg-rose-950/30 border-rose-600/30 dark:border-rose-800 text-rose-950 dark:text-rose-200'} fade-in">
        <div class="flex items-center font-bold mb-1.5">
          ${isCorrect
            ? '<svg class="w-5 h-5 text-emerald-600 dark:text-emerald-400 mr-2" fill="currentColor" viewBox="0 0 20 20"><path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clip-rule="evenodd"/></svg> Chính xác!'
            : '<svg class="w-5 h-5 text-rose-600 dark:text-rose-400 mr-2" fill="currentColor" viewBox="0 0 20 20"><path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clip-rule="evenodd"/></svg> Chưa chính xác!'
          }
          <span class="ml-2 text-xs font-semibold px-2.5 py-0.5 rounded-full bg-blue-100 dark:bg-blue-900/60 text-blue-800 dark:text-blue-200">
            Đáp án đúng: ${correctLetter}
          </span>
        </div>
        <p class="text-sm leading-relaxed mt-2">
          <strong class="font-semibold">Giải thích chi tiết:</strong> ${q.explanation}
          <button onclick="retryQuestion(${q.id})" class="inline-flex items-center text-xs text-blue-600 dark:text-blue-400 hover:underline font-semibold ml-2">
            <svg class="w-3 h-3 mr-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"/></svg> Làm lại câu này
          </button>
        </p>
      </div>
    `;
  }

  const examBadge = getChapterBadge(q);

  return `
    <div id="q-card-${q.id}" class="bg-[#f3efe1] dark:bg-[#111c33] rounded-2xl p-5 md:p-7 border border-[#d6ceb4] dark:border-blue-900/50 shadow-sm mb-6 fade-in">
      <div class="flex items-center justify-between gap-2 mb-4 pb-3 border-b border-[#dcd5bf] dark:border-blue-900/50">
        <div class="flex items-center gap-2 flex-wrap">
          <span class="px-3 py-1 rounded-lg bg-blue-600 text-white font-bold text-sm shadow-xs shadow-blue-600/20">Câu ${displayIdx + 1}</span>
          ${examBadge}
          <span class="px-2.5 py-1 text-xs font-medium rounded-md bg-blue-600/10 dark:bg-blue-950/60 text-blue-800 dark:text-blue-300/90 border border-blue-600/20 dark:border-blue-800/50">${q.category || 'Tổng hợp'}</span>
        </div>
        ${isList ? `
          <button onclick="toggleQuestionFlag(${q.id})" class="text-xs font-semibold flex items-center px-2.5 py-1 rounded-md border transition ${isFlagged ? 'border-blue-500 bg-blue-600/10 text-blue-800 dark:bg-blue-900/50 dark:text-blue-200' : 'border-[#cfc6ab] dark:border-blue-800/70 text-blue-700/80 dark:text-blue-300/80 hover:bg-[#e5dfc9] dark:hover:bg-blue-900/30'}">
            <svg class="w-3.5 h-3.5 mr-1 ${isFlagged ? 'text-blue-500 dark:text-blue-400 fill-current' : 'text-blue-400'}" fill="${isFlagged ? 'currentColor' : 'none'}" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 5a2 2 0 012-2h10a2 2 0 012 2v16l-7-3.5L5 21V5z"/></svg>
            ${isFlagged ? 'Đã lưu' : 'Đánh dấu'}
          </button>
        ` : ''}
      </div>

      <!-- Nội dung câu hỏi -->
      <h3 class="text-base md:text-lg font-semibold text-slate-900 dark:text-white mb-5 leading-snug">
        ${q.question}
      </h3>

      <!-- Danh sách đáp án -->
      <div class="options-container space-y-1">
        ${optionsHtml}
      </div>

      <!-- Nút xác nhận (chế độ chọn trước, xác nhận sau) -->
      ${confirmActionHtml}

      <!-- Giải thích chi tiết -->
      ${explanationHtml}
    </div>
  `;
}

function toggleQuestionFlag(id) {
  if (state.flaggedQuestions.has(id)) {
    state.flaggedQuestions.delete(id);
  } else {
    state.flaggedQuestions.add(id);
  }
  saveState();
  renderApp();
}

function resetFilter() {
  dom.groupSelect.value = 'all';
  state.groupFilter = 'all';
  state.chapterFilter = 'all';
  state.categoryFilter = 'all';
  dom.searchInput.value = '';
  state.searchQuery = '';
  state.currentIndex = 0;
  state.shuffledQuestionsList = null;
  updateSearchControls();
  populateChapterFilter();
  populateCategoryFilter();
  applyFilters();
  renderApp();
}
