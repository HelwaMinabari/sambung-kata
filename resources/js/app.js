import { WORDS } from './data/words.js';
import { filterWords, SEARCH_MODES } from './services/searchService.js';

// Application State
let currentMode = SEARCH_MODES.AWALAN;
let currentQuery = '';

// DOM Elements
const searchInput = document.getElementById('searchInput');
const clearSearchBtn = document.getElementById('clearSearchBtn');
const modeAwalanBtn = document.getElementById('modeAwalanBtn');
const modeAkhiranBtn = document.getElementById('modeAkhiranBtn');
const modeIndicator = document.getElementById('modeIndicator');
const resultsCountBadge = document.getElementById('resultsCountBadge');
const resultsContainer = document.getElementById('resultsContainer');
const wordListGrid = document.getElementById('wordListGrid');
const emptyState = document.getElementById('emptyState');
const emptyStateText = document.getElementById('emptyStateText');
const initialState = document.getElementById('initialState');
const totalWordsCount = document.getElementById('totalWordsCount');
const toastNotification = document.getElementById('toastNotification');
const toastMessage = document.getElementById('toastMessage');

// Initialize
function init() {
    if (totalWordsCount) {
        totalWordsCount.textContent = `${WORDS.length} kata`;
    }

    setupEventListeners();
    render();

    // Auto-focus search input on load for instant speed
    if (searchInput) {
        searchInput.focus();
    }
}

function setupEventListeners() {
    // Search input typing
    searchInput.addEventListener('input', (e) => {
        currentQuery = e.target.value;
        toggleClearButton();
        render();
    });

    // Clear search button
    clearSearchBtn.addEventListener('click', () => {
        searchInput.value = '';
        currentQuery = '';
        toggleClearButton();
        searchInput.focus();
        render();
    });

    // Mode Toggle: AWALAN
    modeAwalanBtn.addEventListener('click', () => {
        if (currentMode !== SEARCH_MODES.AWALAN) {
            currentMode = SEARCH_MODES.AWALAN;
            updateModeUI();
            render();
            searchInput.focus();
        }
    });

    // Mode Toggle: AKHIRAN
    modeAkhiranBtn.addEventListener('click', () => {
        if (currentMode !== SEARCH_MODES.AKHIRAN) {
            currentMode = SEARCH_MODES.AKHIRAN;
            updateModeUI();
            render();
            searchInput.focus();
        }
    });

    // Quick filter chips / tags
    document.querySelectorAll('[data-quick-query]').forEach(button => {
        button.addEventListener('click', () => {
            const query = button.getAttribute('data-quick-query');
            const targetMode = button.getAttribute('data-quick-mode');
            
            if (targetMode && targetMode !== currentMode) {
                currentMode = targetMode;
                updateModeUI();
            }
            
            searchInput.value = query;
            currentQuery = query;
            toggleClearButton();
            searchInput.focus();
            render();
        });
    });
}

function toggleClearButton() {
    if (currentQuery.length > 0) {
        clearSearchBtn.classList.remove('hidden');
        clearSearchBtn.classList.add('flex');
    } else {
        clearSearchBtn.classList.remove('flex');
        clearSearchBtn.classList.add('hidden');
    }
}

function updateModeUI() {
    const isAwalan = currentMode === SEARCH_MODES.AWALAN;

    if (isAwalan) {
        // Awalan active styles
        modeAwalanBtn.className = 'flex-1 py-2.5 px-4 text-xs sm:text-sm font-bold uppercase tracking-wider rounded-xl transition-all duration-200 bg-cyan-500 text-slate-950 shadow-lg shadow-cyan-500/25 ring-2 ring-cyan-400';
        modeAkhiranBtn.className = 'flex-1 py-2.5 px-4 text-xs sm:text-sm font-semibold uppercase tracking-wider rounded-xl transition-all duration-200 bg-slate-900/80 text-slate-400 hover:text-slate-200 hover:bg-slate-800/80 border border-slate-800';
        
        if (modeIndicator) {
            modeIndicator.textContent = 'MODE AWALAN (STARTS WITH)';
            modeIndicator.className = 'text-[11px] font-semibold text-cyan-400 tracking-wider uppercase flex items-center gap-1.5';
        }
        searchInput.placeholder = 'Ketik huruf awalan... (contoh: xe, nt, ia)';
    } else {
        // Akhiran active styles
        modeAkhiranBtn.className = 'flex-1 py-2.5 px-4 text-xs sm:text-sm font-bold uppercase tracking-wider rounded-xl transition-all duration-200 bg-amber-500 text-slate-950 shadow-lg shadow-amber-500/25 ring-2 ring-amber-400';
        modeAwalanBtn.className = 'flex-1 py-2.5 px-4 text-xs sm:text-sm font-semibold uppercase tracking-wider rounded-xl transition-all duration-200 bg-slate-900/80 text-slate-400 hover:text-slate-200 hover:bg-slate-800/80 border border-slate-800';
        
        if (modeIndicator) {
            modeIndicator.textContent = 'MODE AKHIRAN (ENDS WITH)';
            modeIndicator.className = 'text-[11px] font-semibold text-amber-400 tracking-wider uppercase flex items-center gap-1.5';
        }
        searchInput.placeholder = 'Ketik huruf akhiran... (contoh: isme, logi, fobia)';
    }
}

function render() {
    const trimmedQuery = currentQuery.trim().toLowerCase();

    // If query is empty, show initial state
    if (!trimmedQuery) {
        initialState.classList.remove('hidden');
        resultsContainer.classList.add('hidden');
        emptyState.classList.add('hidden');
        resultsCountBadge.textContent = 'Siap mencari';
        resultsCountBadge.className = 'px-2.5 py-1 text-xs font-semibold rounded-full bg-slate-800/90 text-slate-400 border border-slate-700/50';
        return;
    }

    initialState.classList.add('hidden');

    const results = filterWords(trimmedQuery, currentMode, WORDS);

    if (results.length === 0) {
        // Empty State
        resultsContainer.classList.add('hidden');
        emptyState.classList.remove('hidden');
        emptyStateText.innerHTML = `Tidak ada kata ditemukan dengan ${currentMode === SEARCH_MODES.AWALAN ? 'awalan' : 'akhiran'} <span class="font-bold text-slate-100 bg-slate-800 px-2 py-0.5 rounded border border-slate-700">"${escapeHtml(trimmedQuery)}"</span>`;
        resultsCountBadge.textContent = '0 kata';
        resultsCountBadge.className = 'px-2.5 py-1 text-xs font-semibold rounded-full bg-rose-950/80 text-rose-300 border border-rose-800/50';
        return;
    }

    // Results found
    emptyState.classList.add('hidden');
    resultsContainer.classList.remove('hidden');
    
    // Update badge count
    resultsCountBadge.textContent = `${results.length} kata ditemukan`;
    resultsCountBadge.className = currentMode === SEARCH_MODES.AWALAN
        ? 'px-2.5 py-1 text-xs font-semibold rounded-full bg-cyan-950/90 text-cyan-300 border border-cyan-800/60'
        : 'px-2.5 py-1 text-xs font-semibold rounded-full bg-amber-950/90 text-amber-300 border border-amber-800/60';

    // Render word cards
    wordListGrid.innerHTML = results.map(word => {
        const highlightedHtml = formatHighlightedWord(word, trimmedQuery, currentMode);
        const upperWord = word.toUpperCase();
        return `
            <button 
                type="button"
                class="group relative flex items-center justify-between p-3.5 sm:p-4 rounded-xl bg-slate-900/90 hover:bg-slate-800/90 active:scale-[0.98] border border-slate-800 hover:border-slate-700 text-left transition-all duration-150 shadow-md cursor-pointer focus:outline-none focus:ring-2 ${currentMode === SEARCH_MODES.AWALAN ? 'focus:ring-cyan-500' : 'focus:ring-amber-500'}"
                onclick="window.copyWord('${upperWord}')"
                title="Klik untuk salin kata: ${upperWord}"
            >
                <div class="flex flex-col min-w-0 pr-2">
                    <span class="text-base sm:text-lg font-bold tracking-wide text-slate-100 group-hover:text-white truncate">
                        ${highlightedHtml}
                    </span>
                    <span class="text-[11px] font-medium text-slate-400 mt-0.5">
                        ${word.length} huruf
                    </span>
                </div>
                <div class="flex items-center gap-1.5 shrink-0 px-2 py-1 rounded-lg bg-slate-800/80 group-hover:bg-slate-700/80 text-slate-400 group-hover:text-slate-200 text-xs font-medium border border-slate-700/40">
                    <svg class="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
                    </svg>
                    <span class="hidden sm:inline">Salin</span>
                </div>
            </button>
        `;
    }).join('');
}

function formatHighlightedWord(word, query, mode) {
    const upperWord = word.toUpperCase();
    const upperQuery = query.toUpperCase();

    if (mode === SEARCH_MODES.AWALAN && upperWord.startsWith(upperQuery)) {
        const prefix = upperWord.substring(0, upperQuery.length);
        const rest = upperWord.substring(upperQuery.length);
        return `<span class="text-cyan-400 font-extrabold bg-cyan-950/60 px-1 rounded ring-1 ring-cyan-500/30">${prefix}</span>${rest}`;
    }

    if (mode === SEARCH_MODES.AKHIRAN && upperWord.endsWith(upperQuery)) {
        const splitIndex = upperWord.length - upperQuery.length;
        const rest = upperWord.substring(0, splitIndex);
        const suffix = upperWord.substring(splitIndex);
        return `${rest}<span class="text-amber-400 font-extrabold bg-amber-950/60 px-1 rounded ring-1 ring-amber-500/30">${suffix}</span>`;
    }

    return upperWord;
}

function escapeHtml(string) {
    return String(string).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}

// Global copy word function
window.copyWord = function(word) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(word).then(() => {
            showToast(`Kata "${word}" disalin ke clipboard!`);
        }).catch(() => {
            fallbackCopy(word);
        });
    } else {
        fallbackCopy(word);
    }
};

function fallbackCopy(text) {
    const textArea = document.createElement('textarea');
    textArea.value = text;
    textArea.style.position = 'fixed';
    textArea.style.opacity = '0';
    document.body.appendChild(textArea);
    textArea.focus();
    textArea.select();
    try {
        document.execCommand('copy');
        showToast(`Kata "${text}" disalin!`);
    } catch (err) {
        showToast(`Kata: ${text}`);
    }
    document.body.removeChild(textArea);
}

let toastTimeout = null;
function showToast(message) {
    if (!toastNotification || !toastMessage) return;

    toastMessage.textContent = message;
    toastNotification.classList.remove('opacity-0', 'translate-y-4', 'pointer-events-none');
    toastNotification.classList.add('opacity-100', 'translate-y-0');

    if (toastTimeout) clearTimeout(toastTimeout);

    toastTimeout = setTimeout(() => {
        toastNotification.classList.add('opacity-0', 'translate-y-4', 'pointer-events-none');
        toastNotification.classList.remove('opacity-100', 'translate-y-0');
    }, 2000);
}

// Run init on DOM ready
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
} else {
    init();
}
