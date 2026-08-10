<!DOCTYPE html>
<html lang="id" class="dark h-full">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no">
    <meta name="description" content="Sambung Kata - Quick Word Finder untuk pemain game Sambung Kata Roblox. Pencarian instan kata awalan dan akhiran.">
    <title>Sambung Kata — Quick Word Finder (Roblox Combat Dictionary)</title>

    <!-- Google Fonts: Outfit -->
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link href="https://fonts.googleapis.com/css2?family=Outfit:wght@400;500;600;700;800;900&family=JetBrains+Mono:wght@500;700&display=swap" rel="stylesheet">

    @vite(['resources/css/app.css', 'resources/js/app.js'])
</head>
<body class="h-full bg-slate-950 text-slate-100 font-['Outfit',sans-serif] selection:bg-cyan-500 selection:text-slate-950 antialiased flex flex-col min-h-screen">
    <!-- Top Background Glow Effects -->
    <div class="fixed inset-0 pointer-events-none overflow-hidden z-0">
        <div class="absolute -top-40 left-1/2 -translate-x-1/2 w-[600px] h-[350px] bg-cyan-600/15 blur-[120px] rounded-full"></div>
        <div class="absolute top-1/3 -right-20 w-[400px] h-[300px] bg-indigo-600/10 blur-[100px] rounded-full"></div>
        <div class="absolute bottom-10 -left-20 w-[350px] h-[300px] bg-amber-600/10 blur-[100px] rounded-full"></div>
    </div>

    <!-- Main Container -->
    <div class="relative z-10 flex-1 flex flex-col max-w-2xl w-full mx-auto px-4 py-4 sm:py-6">
        
        <!-- HEADER -->
        <header class="mb-4 sm:mb-6 text-center">
            <div class="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-900/90 border border-slate-800 text-xs font-semibold text-cyan-400 mb-2 shadow-sm">
                <span class="w-2 h-2 rounded-full bg-cyan-400 animate-pulse"></span>
                <span>ROBLOX QUICK-REFERENCE TOOL</span>
            </div>
            
            <h1 class="text-3xl sm:text-4xl font-extrabold tracking-tight bg-gradient-to-r from-white via-slate-100 to-slate-400 bg-clip-text text-transparent">
                Sambung Kata
            </h1>
            <p class="text-xs sm:text-sm text-slate-400 mt-1 font-medium flex items-center justify-center gap-2">
                <span>Kamus Tempur Pencarian Instan</span>
                <span class="text-slate-600">•</span>
                <span id="totalWordsCount" class="text-slate-300 font-semibold bg-slate-900 px-2 py-0.5 rounded text-[11px] border border-slate-800">Memuat...</span>
            </p>
        </header>

        <!-- SEARCH INTERFACE CARD -->
        <div class="bg-slate-900/90 backdrop-blur-xl border border-slate-800/90 rounded-2xl p-3.5 sm:p-5 shadow-2xl shadow-black/60 mb-5">
            
            <!-- MODE SWITCHER TABS -->
            <div class="flex items-center gap-2 p-1 bg-slate-950/80 rounded-2xl border border-slate-800/80 mb-4">
                <button 
                    id="modeAwalanBtn" 
                    type="button" 
                    class="flex-1 py-2.5 px-4 text-xs sm:text-sm font-bold uppercase tracking-wider rounded-xl transition-all duration-200 bg-cyan-500 text-slate-950 shadow-lg shadow-cyan-500/25 ring-2 ring-cyan-400 cursor-pointer"
                >
                    AWALAN (Prefix)
                </button>
                <button 
                    id="modeAkhiranBtn" 
                    type="button" 
                    class="flex-1 py-2.5 px-4 text-xs sm:text-sm font-semibold uppercase tracking-wider rounded-xl transition-all duration-200 bg-slate-900/80 text-slate-400 hover:text-slate-200 hover:bg-slate-800/80 border border-slate-800 cursor-pointer"
                >
                    AKHIRAN (Suffix)
                </button>
            </div>

            <!-- PROMINENT SEARCH INPUT BOX -->
            <div class="relative mb-3">
                <div class="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-slate-400">
                    <svg class="w-5 h-5 sm:w-6 sm:h-6 text-slate-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                    </svg>
                </div>

                <input 
                    type="text" 
                    id="searchInput" 
                    autocomplete="off" 
                    autocorrect="off" 
                    autocapitalize="off" 
                    spellcheck="false"
                    placeholder="Ketik huruf awalan... (contoh: xe, nt, ia)" 
                    class="w-full pl-12 pr-12 py-3.5 sm:py-4 bg-slate-950 border-2 border-slate-800 focus:border-cyan-400 rounded-xl text-lg sm:text-xl font-bold tracking-wide text-white placeholder-slate-500 focus:outline-none focus:ring-4 focus:ring-cyan-500/20 transition-all font-mono"
                >

                <!-- Clear Input Button -->
                <button 
                    id="clearSearchBtn" 
                    type="button" 
                    class="hidden absolute inset-y-0 right-0 pr-4 items-center justify-center text-slate-400 hover:text-white cursor-pointer transition-colors"
                    aria-label="Bersihkan pencarian"
                >
                    <div class="w-7 h-7 rounded-full bg-slate-800 hover:bg-slate-700 flex items-center justify-center">
                        <svg class="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M6 18L18 6M6 6l12 12" />
                        </svg>
                    </div>
                </button>
            </div>

            <!-- QUICK SHORTCUT TAGS / COMBOS -->
            <div class="flex flex-wrap items-center gap-1.5 pt-1 text-xs">
                <span class="text-slate-500 text-[11px] font-medium mr-1">Coba cepat:</span>
                <button type="button" data-quick-query="xe" data-quick-mode="AWALAN" class="px-2.5 py-1 rounded-lg bg-slate-800/80 hover:bg-cyan-950/80 hover:text-cyan-300 hover:border-cyan-700/50 border border-slate-700/60 text-slate-300 font-mono font-medium transition cursor-pointer">
                    xe
                </button>
                <button type="button" data-quick-query="nt" data-quick-mode="AWALAN" class="px-2.5 py-1 rounded-lg bg-slate-800/80 hover:bg-cyan-950/80 hover:text-cyan-300 hover:border-cyan-700/50 border border-slate-700/60 text-slate-300 font-mono font-medium transition cursor-pointer">
                    nt
                </button>
                <button type="button" data-quick-query="ia" data-quick-mode="AWALAN" class="px-2.5 py-1 rounded-lg bg-slate-800/80 hover:bg-cyan-950/80 hover:text-cyan-300 hover:border-cyan-700/50 border border-slate-700/60 text-slate-300 font-mono font-medium transition cursor-pointer">
                    ia
                </button>
                <button type="button" data-quick-query="sme" data-quick-mode="AWALAN" class="px-2.5 py-1 rounded-lg bg-slate-800/80 hover:bg-cyan-950/80 hover:text-cyan-300 hover:border-cyan-700/50 border border-slate-700/60 text-slate-300 font-mono font-medium transition cursor-pointer">
                    sme
                </button>
                <button type="button" data-quick-query="isme" data-quick-mode="AKHIRAN" class="px-2.5 py-1 rounded-lg bg-slate-800/80 hover:bg-amber-950/80 hover:text-amber-300 hover:border-amber-700/50 border border-slate-700/60 text-slate-300 font-mono font-medium transition cursor-pointer">
                    -isme
                </button>
                <button type="button" data-quick-query="logi" data-quick-mode="AKHIRAN" class="px-2.5 py-1 rounded-lg bg-slate-800/80 hover:bg-amber-950/80 hover:text-amber-300 hover:border-amber-700/50 border border-slate-700/60 text-slate-300 font-mono font-medium transition cursor-pointer">
                    -logi
                </button>
                <button type="button" data-quick-query="fobia" data-quick-mode="AKHIRAN" class="px-2.5 py-1 rounded-lg bg-slate-800/80 hover:bg-amber-950/80 hover:text-amber-300 hover:border-amber-700/50 border border-slate-700/60 text-slate-300 font-mono font-medium transition cursor-pointer">
                    -fobia
                </button>
            </div>
        </div>

        <!-- RESULT SECTION -->
        <main class="flex-1 flex flex-col min-h-0">
            
            <!-- Result Header / Active Mode Bar -->
            <div class="flex items-center justify-between px-1 mb-3">
                <div id="modeIndicator" class="text-[11px] font-semibold text-cyan-400 tracking-wider uppercase flex items-center gap-1.5">
                    MODE AWALAN (STARTS WITH)
                </div>
                <span id="resultsCountBadge" class="px-2.5 py-1 text-xs font-semibold rounded-full bg-slate-800/90 text-slate-400 border border-slate-700/50">
                    Siap mencari
                </span>
            </div>

            <!-- 1. INITIAL / IDLE STATE -->
            <div id="initialState" class="flex-1 flex flex-col items-center justify-center p-8 sm:p-12 text-center rounded-2xl border border-dashed border-slate-800/80 bg-slate-900/30">
                <div class="w-14 h-14 rounded-2xl bg-cyan-500/10 text-cyan-400 flex items-center justify-center mb-3 ring-1 ring-cyan-500/20">
                    <svg class="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 10V3L4 14h7v7l9-11h-7z" />
                    </svg>
                </div>
                <h2 class="text-base sm:text-lg font-bold text-slate-200 mb-1">Siap Bertempur!</h2>
                <p class="text-xs sm:text-sm text-slate-400 max-w-sm">
                    Ketik kombinasi huruf di kolom pencarian di atas untuk menemukan kata secara <span class="text-cyan-400 font-semibold">real-time</span>.
                </p>
                <div class="mt-4 flex items-center gap-3 text-xs text-slate-500">
                    <span class="flex items-center gap-1"><kbd class="px-1.5 py-0.5 rounded bg-slate-800 border border-slate-700 text-slate-300 font-mono">AWALAN</kbd> startsWith</span>
                    <span>•</span>
                    <span class="flex items-center gap-1"><kbd class="px-1.5 py-0.5 rounded bg-slate-800 border border-slate-700 text-slate-300 font-mono">AKHIRAN</kbd> endsWith</span>
                </div>
            </div>

            <!-- 2. EMPTY STATE -->
            <div id="emptyState" class="hidden flex-1 flex flex-col items-center justify-center p-8 sm:p-12 text-center rounded-2xl border border-rose-900/30 bg-rose-950/10">
                <div class="w-14 h-14 rounded-2xl bg-rose-500/10 text-rose-400 flex items-center justify-center mb-3 ring-1 ring-rose-500/20">
                    <svg class="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                </div>
                <h2 class="text-base sm:text-lg font-bold text-slate-200 mb-1">Tidak Ada Kata Ditemukan</h2>
                <p id="emptyStateText" class="text-xs sm:text-sm text-slate-400 max-w-sm mb-3">
                    Tidak ada kata yang cocok dengan kombinasi tersebut.
                </p>
                <span class="text-xs text-slate-500">Coba ganti mode AWALAN / AKHIRAN atau periksa ejaan huruf.</span>
            </div>

            <!-- 3. RESULTS LIST GRID -->
            <div id="resultsContainer" class="hidden flex-1">
                <div id="wordListGrid" class="grid grid-cols-1 sm:grid-cols-2 gap-2.5 sm:gap-3">
                    <!-- Word cards injected dynamically -->
                </div>
            </div>

        </main>

        <!-- FOOTER -->
        <footer class="mt-6 pt-4 border-t border-slate-900 text-center text-xs text-slate-600">
            <p>Sambung Kata Word Finder • Dirancang untuk kecepatan & respon instan</p>
        </footer>
    </div>

    <!-- TOAST NOTIFICATION -->
    <div id="toastNotification" class="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 transition-all duration-300 opacity-0 translate-y-4 pointer-events-none">
        <div class="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-slate-900 text-slate-100 border border-cyan-500/50 shadow-2xl shadow-cyan-500/20 text-xs sm:text-sm font-semibold">
            <svg class="w-4 h-4 text-cyan-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M5 13l4 4L19 7" />
            </svg>
            <span id="toastMessage">Kata disalin!</span>
        </div>
    </div>
</body>
</html>
