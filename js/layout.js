
// --- IMMEDIATE URL CLEANER ---
(function () {
    try {
        const path = window.location.pathname;
        if (path.endsWith('.html')) {
            const cleanPath = path.substring(0, path.length - 5);
            window.history.replaceState({}, '', cleanPath);
        }
    } catch (e) { /* Ignore benign history errors */ }
})();

document.addEventListener('DOMContentLoaded', () => {
    injectLayout();
});

function injectLayout() {


    // 0. Inject Styles for Pulse Animation
    const style = document.createElement('style');
    style.innerHTML = `
        @keyframes electric-pulse {
            0% { stroke-dashoffset: 50; }
            50% { stroke-dashoffset: 0; }
            100% { stroke-dashoffset: -50; }
        }
        @keyframes intro-fade {
            0%, 100% { opacity: 0; }
            10%, 90% { opacity: 1; }
        }
        .animate-electric-pulse {
            stroke-dasharray: 10 40;
            animation: electric-pulse 1.5s linear infinite;
        }
        .group:hover .group-hover\\:animate-electric-pulse {
            animation: electric-pulse 1s linear infinite;
        }
        /* Intro Animation Classes */
        .intro-pulse-path {
            stroke-dasharray: 10 40;
            animation: electric-pulse 1.2s linear 2; /* Run 2 times */
        }
        .intro-fade-svg {
            animation: intro-fade 2.4s ease-in-out forwards; /* Match duration (1.2s * 2) */
        }
        /* Loader Animation */
        @keyframes loader-cinematic-exit {
            0% { opacity: 1; transform: scale(1); pointer-events: auto; }
            70% { opacity: 1; transform: scale(1.1); pointer-events: none; }
            100% { opacity: 0; transform: scale(1.5); pointer-events: none; }
        }
        @keyframes blob-bounce {
            0%, 100% { transform: translate(0, 0) scale(1); }
            33% { transform: translate(30px, -50px) scale(1.1); }
            66% { transform: translate(-20px, 20px) scale(0.9); }
        }
        @keyframes thunder-shake {
            0%, 100% { transform: translate(0, 0) scale(1); }
            10% { transform: translate(-2px, -2px) scale(1.02); }
            20% { transform: translate(2px, 2px) scale(0.98); }
            30% { transform: translate(-2px, 2px) scale(1.02); }
            40% { transform: translate(2px, -2px) scale(0.98); }
        }
        @keyframes flash-bang {
            0%, 100% { opacity: 0; }
            5% { opacity: 0.8; }
            10% { opacity: 0; }
            15% { opacity: 0.5; }
            30% { opacity: 0; }
        }
        @keyframes ring-spin-jitter {
            0% { transform: rotate(0deg) scaleX(1); opacity: 0.3; }
            50% { opacity: 0.6; }
            100% { transform: rotate(360deg) scaleX(1); opacity: 0.3; }
        }
        @keyframes logo-surge {
            0%, 100% { opacity: 0; }
            15% { opacity: 1; filter: drop-shadow(0 0 15px rgba(255,255,255,0.9)); transform: scale(1.02); }
            30% { opacity: 0.8; }
            45% { opacity: 0; }
        }
        #app-loader {
            animation: loader-cinematic-exit 0.9s ease-in-out forwards;
        }
        .animate-thunder-shake {
            animation: thunder-shake 0.3s infinite linear;
        }
        .animate-flash {
            animation: flash-bang 2s infinite ease-out;
        }
        .animate-logo-surge {
            animation: logo-surge 2s infinite ease-out;
        }
        .animate-ring-spin {
            animation: ring-spin-jitter 4s infinite linear;
        }
    `;
    document.head.appendChild(style);


    // 0.5. Inject Cinematic Loader Overlay (Thunder/Lightning Style)
    // MODIFIED: Changed bg-[#020617] to bg-transparent for see-through effect
    const loaderHTML = `
    <div id="app-loader" class="fixed inset-0 z-[100] bg-transparent overflow-hidden flex items-center justify-center transition-all duration-700 pointer-events-none">
        
        <!-- Storm Environment -->
        <div class="absolute inset-0 z-0">
             <!-- MODIFIED: Removed opaque radial gradient, using transparent base -->
             <div class="absolute inset-0 bg-transparent"></div>
             <!-- Random Lightning Flashes (Background) -->
             <div class="absolute inset-0 bg-cyan-400/10 mix-blend-overlay animate-flash" style="animation-duration: 3s"></div>
             <div class="absolute top-0 right-0 w-full h-full bg-blue-500/5 mix-blend-color-dodge animate-flash" style="animation-duration: 5s; animation-delay: 1s"></div>
        </div>

        <!-- Thunder Energy Container -->
        <div class="relative z-10 flex items-center justify-center scale-125">
             
             <!-- Electric Bolts Only (No Rings) -->
             <div class="absolute inset-0 flex items-center justify-center pointer-events-none">
                 <!-- Enhanced Lightning Bolt SVGs (With Glitch Blocks) -->
                 <svg class="absolute w-96 h-96 text-cyan-200/80 animate-flash pointer-events-none" style="animation-duration: 0.6s" viewBox="0 0 100 100" fill="currentColor" stroke="currentColor">
                    <path d="M45,10 L50,30 L40,50 L55,70 L50,90" stroke-width="0.8" stroke-linecap="square" stroke-linejoin="miter" vector-effect="non-scaling-stroke" fill="none"></path>
                    <rect x="43.5" y="8.5" width="3" height="3" stroke="none"></rect> <!-- Start Block -->
                    <rect x="48.5" y="88.5" width="3" height="3" stroke="none"></rect> <!-- End Block -->
                 </svg>
                 <!-- Full Page Strike 1 (Top Left) -->
                 <svg class="absolute -top-64 -left-64 w-[150%] h-[150%] text-white/40 animate-flash pointer-events-none" style="animation-duration: 0.6s; animation-delay: 0.1s" viewBox="0 0 100 100" fill="currentColor" stroke="currentColor">
                    <path d="M20,0 L30,40 L10,60 L40,100" stroke-width="0.2" stroke-linecap="square" stroke-linejoin="miter" vector-effect="non-scaling-stroke" fill="none"></path>
                    <rect x="19" y="0" width="2" height="2" stroke="none"></rect>
                    <rect x="39" y="98" width="2" height="2" stroke="none"></rect>
                 </svg>
                 <!-- Full Page Strike 2 (Right Side) -->
                 <svg class="absolute -top-20 -right-20 w-[120%] h-[120%] text-cyan-300/30 animate-flash pointer-events-none" style="animation-duration: 0.5s; animation-delay: 0.3s" viewBox="0 0 100 100" fill="currentColor" stroke="currentColor">
                    <path d="M80,0 L60,30 L90,60 L70,100" stroke-width="0.2" stroke-linecap="square" stroke-linejoin="miter" vector-effect="non-scaling-stroke" fill="none"></path>
                    <rect x="79" y="0" width="2" height="2" stroke="none"></rect>
                    <rect x="69" y="98" width="2" height="2" stroke="none"></rect>
                 </svg>
                 <svg class="absolute w-96 h-96 text-white/90 animate-flash pointer-events-none" style="animation-duration: 0.4s; animation-delay: 0.1s; transform: rotate(120deg)" viewBox="0 0 100 100" fill="currentColor" stroke="currentColor">
                    <path d="M48,5 L52,25 L45,45 L55,65 L50,95" stroke-width="0.8" stroke-linecap="square" stroke-linejoin="miter" vector-effect="non-scaling-stroke" fill="none"></path>
                    <rect x="46.5" y="3.5" width="3" height="3" stroke="none"></rect>
                    <rect x="48.5" y="93.5" width="3" height="3" stroke="none"></rect>
                 </svg>
                 <svg class="absolute w-96 h-96 text-cyan-400/70 animate-flash pointer-events-none" style="animation-duration: 0.7s; animation-delay: 0.1s; transform: rotate(-60deg)" viewBox="0 0 100 100" fill="currentColor" stroke="currentColor">
                    <path d="M52,15 L48,35 L55,50 L45,75 L52,90" stroke-width="0.6" stroke-linecap="square" stroke-linejoin="miter" vector-effect="non-scaling-stroke" fill="none"></path>
                    <rect x="50.5" y="13.5" width="3" height="3" stroke="none"></rect>
                    <rect x="50.5" y="88.5" width="3" height="3" stroke="none"></rect>
                 </svg>
             </div>

             <!-- Core Logo Group -->
             <div class="relative group animate-thunder-shake">
                 <!-- Plasma Core Glow -->
                 <div class="absolute -inset-12 bg-cyan-500/30 rounded-full blur-3xl opacity-80 animate-pulse-fast"></div>
                 
                 <!-- Base Logo (Unified Sharp Path) -->
                 <svg class="relative w-32 h-32 text-cyan-300" fill="currentColor" viewBox="0 0 24 24">
                     <g class="drop-shadow-[0_0_30px_rgba(34,211,238,0.9)]">
                        <path d="M0 12 L4.5 13.5 L8.5 6 L13.5 19 L18.5 9 L21 16 L24 15 L21 14 L18.5 12 L13.5 16 L8.5 9 L4.5 10.5 Z" />
                     </g>
                 </svg>
                 <!-- Pure White Arc Overlay (Unified Pulse) -->
                 <svg class="absolute top-0 left-0 w-32 h-32 text-white drop-shadow-[0_0_15px_rgba(255,255,255,0.8)] animate-logo-surge" fill="currentColor" viewBox="0 0 24 24">
                     <path d="M0 12 L4.5 13.5 L8.5 6 L13.5 19 L18.5 9 L21 16 L24 15 L21 14 L18.5 12 L13.5 16 L8.5 9 L4.5 10.5 Z" />
                 </svg>
             </div>
        </div>
    </div>
    `;
    document.body.insertAdjacentHTML('afterbegin', loaderHTML);

    // Remove loader from DOM after animation
    setTimeout(() => {
        const loader = document.getElementById('app-loader');
        if (loader) loader.remove();
    }, 1000); // Strict 1 second


    // 1. Inject Header
    const headerHTML = `
    <header class="header fixed top-0 left-0 right-0 z-40 h-[var(--header-height)] flex items-center px-4 md:px-6">
        <a href="index.html" class="flex items-center gap-2 hover:opacity-80 transition-opacity">
            <div class="relative group">
                <div class="absolute -inset-1 bg-cyan-500/30 rounded-full blur opacity-50 group-hover:opacity-100 transition duration-1000 group-hover:duration-200 animate-pulse-slow"></div>
                <!-- Base Logo (Unified Sharp Path) -->
                <svg class="relative w-8 h-8 text-cyan-400 drop-shadow-[0_0_8px_rgba(34,211,238,0.8)] transform transition-transform group-hover:scale-110" fill="currentColor" viewBox="0 0 24 24">
                     <!-- Redesigned Single Path Logo: Symmetric Pulse (M-Shape) -->
                     <path d="M0 12 L4.5 13.5 L8.5 6 L13.5 19 L18.5 9 L21 16 L24 15 L21 14 L18.5 12 L13.5 16 L8.5 9 L4.5 10.5 Z" />
                </svg>
                <!-- Overlay "Pulse" (Unified) -->
                <svg class="absolute top-0 left-0 w-8 h-8 text-white mix-blend-overlay opacity-0 group-hover:animate-logo-surge" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M0 12 L4.5 13.5 L8.5 6 L13.5 19 L18.5 9 L21 16 L24 15 L21 14 L18.5 12 L13.5 16 L8.5 9 L4.5 10.5 Z" />
                </svg>
            </div>
            <h1 class="text-base sm:text-lg md:text-xl font-semibold accent-text whitespace-nowrap">Mandarin Guide</h1>
        </a>

            <!-- Translator Link -->

        <div class="ml-auto flex items-center space-x-2">
            <!-- Voice Model Display -->
            <div id="header-voice-container" class="relative z-50 flex items-center">
                <button id="header-voice-btn" class="flex items-center gap-1.5 px-2 md:px-3 py-1.5 bg-slate-800/50 border border-slate-700/50 rounded-full text-xs font-medium text-slate-300 mr-2 transition-all hover:bg-slate-800 hover:border-slate-600 focus:outline-none focus:ring-2 focus:ring-slate-500" title="Change Voice Model">
                    <svg class="w-4 h-4 text-cyan-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                         <!-- User -->
                         <circle cx="9" cy="7" r="4" stroke-width="1.5"></circle>
                         <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M3 21v-2a4 4 0 0 1 4 -4h4a4 4 0 0 1 4 4v2"></path>
                         <!-- Waves (Shifted Right) -->
                         <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M19 8v8m3-10v12m-6-4v-4"></path>
                    </svg>
                    <span id="header-voice-label" class="truncate max-w-[150px] hidden lg:block">Auto Voice</span>
                    <svg class="dropdown-arrow w-3 h-3 text-slate-400 ml-1 transition-transform duration-200" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7"></path></svg>
                </button>
                <!-- Menu removed, using modal instead -->
            </div>

            <span class="text-sm text-slate-600 hidden xl:inline">Connect with Admin &gt;&gt;&gt;</span>

            <div class="w-8 h-8 rounded-full bg-slate-200 border border-slate-300 flex items-center justify-center overflow-hidden">
                <img class="w-full h-full object-cover" src="./images/profile.jpg" alt="Profile"
                    onerror="this.parentElement.innerHTML = \`<svg class='w-6 h-6 text-slate-400' fill='currentColor' viewBox='0 0 20 20'><path fill-rule='evenodd' d='M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z' clip-rule='evenodd'></path></svg>\`">
            </div>

            <a href="https://www.instagram.com/brian_offl/" target="_blank" rel="noopener noreferrer"
                class="insta-btn group flex items-center border border-pink-500 text-pink-500 hover:bg-pink-500 hover:text-white text-sm font-medium py-2 px-2 sm:px-3 rounded-lg transition-all hover:scale-105 transform">
                <svg class="w-4 h-4 transition-transform group-hover:scale-[0.9523]" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
                    <rect x="2" y="2" width="20" height="20" rx="5.657" ry="5.657"></rect>
                    <path d="M16 11.37A4 4 0 1112.63 8 4 4 0 0116 11.37zm1.5-4.87h.01"></path>
                </svg>
                <span class="hidden 2xl:inline-block ml-2 typewriter-button">Insta</span>
            </a>
            
            <a href="https://github.com/brianhexer" target="_blank" rel="noopener noreferrer"
                class="hidden sm:flex group items-center border border-white text-white bg-transparent hover:bg-white hover:text-black text-sm font-medium py-2 px-2 sm:px-3 rounded-lg transition-all hover:scale-105 transform">
                <svg class="w-4 h-4 transition-transform group-hover:scale-[0.9523]" fill="currentColor" viewBox="0 0 16 16">
                    <path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.012 8.012 0 0 0 16 8c0-4.42-3.58-8-8-8z" />
                </svg>
                <span class="hidden 2xl:inline-block ml-2 typewriter-button">GitHub</span>
            </a>

            <button id="install-app-btn" class="hidden flex items-center gap-2 px-3 py-2 bg-blue-600 hover:bg-blue-500 text-white text-sm font-semibold rounded-lg transition-all shadow-lg shadow-blue-500/30 ml-2">
                <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4"></path></svg>
                <span class="hidden sm:inline">Install</span>
            </button>



            <button type="button" aria-label="Share App" id="share-icon-btn"
                class="p-2 rounded-full text-slate-500 border border-slate-300 hover:bg-green-50 hover:text-green-600 hover:border-green-500 transition-colors focus:outline-none focus:ring-2 focus:ring-green-500 mr-2">
                <svg class="w-5 h-5" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.368 2.684 3 3 0 00-5.368-2.684z"></path>
                </svg>
            </button>






            
            <button type="button" aria-label="Settings" id="settings-icon-btn"
                class="p-2 rounded-full text-slate-500 border border-slate-300 hover:bg-slate-100 hover:text-slate-700 transition-colors focus:outline-none focus:ring-2 focus:ring-slate-500">
                <svg class="w-5 h-5" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z"></path>
                    <path stroke-linecap="round" stroke-linejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"></path>
                </svg>
            </button>
        </div>
    </header>
    `;

    // 2. Inject Footer
    const footerHTML = `
    <footer class="footer fixed bottom-0 left-0 right-0 z-40 h-[var(--header-height)] flex items-center justify-center border-t border-slate-800 text-slate-500 text-sm transition-transform duration-300">
        <div class="flex flex-col items-center gap-1">
            <p>&copy; 2025 Deepan | Brian Hexer / Mandarin Guide. All rights reserved.</p>
            <div class="flex gap-4 text-xs">
                 <a href="privacy" class="hover:text-blue-400 transition-colors">Privacy Policy</a>
                 <span class="text-slate-700">|</span>
                 <a href="terms" class="hover:text-blue-400 transition-colors">Terms & Conditions</a>
            </div>
        </div>
    </footer>
    `;

    // Insert Header at start of body
    document.body.insertAdjacentHTML('afterbegin', headerHTML);

    // Voice Selection Modal
    const voiceModalHTML = `
    <div id="voice-modal" class="fixed inset-0 z-50 flex items-center justify-center p-4 hidden" aria-hidden="true">
        <div id="voice-modal-overlay" class="fixed inset-0 bg-black/50 backdrop-blur-sm transition-opacity"></div>
        <div class="relative w-full max-w-lg max-h-[80vh] flex flex-col p-6 rounded-lg shadow-xl transform transition-all card">
            <div class="flex justify-between items-center mb-4 shrink-0">
                <h3 class="text-lg font-semibold text-white">Select Voice Model</h3>
                <button id="voice-modal-close" class="text-white/50 hover:text-white transition-colors">
                    <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"></path></svg>
                </button>
            </div>
            <div id="voice-list-container" class="overflow-y-auto custom-scrollbar space-y-2 pr-2">
                <!-- Buttons populated by JS -->
            </div>
        </div>
    </div>
    `;
    document.body.insertAdjacentHTML('beforeend', voiceModalHTML);

    // Settings Modal
    const settingsModalHTML = `
    <div id="settings-modal" class="fixed inset-0 z-50 flex items-center justify-center p-4 hidden" aria-hidden="true">
        <div id="settings-modal-overlay" class="fixed inset-0 bg-black/50 backdrop-blur-sm transition-opacity"></div>
        <div class="relative w-full max-w-2xl p-6 rounded-lg shadow-xl transform transition-all card">
            <div class="flex justify-between items-center mb-6">
                <h3 class="text-lg font-semibold text-white">Settings</h3>
                <button id="settings-modal-close" class="text-white/50 hover:text-white transition-colors">
                    <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"></path></svg>
                </button>
            </div>
            
            <!-- Voice Settings (Moved to Top for better Dropdown space) -->
            <div class="mb-8">
                <h4 class="text-sm font-medium text-white mb-3 uppercase tracking-wide text-center">Voice Settings</h4>
                <div>
                     <label class="block text-xs font-medium text-gray-300 mb-1">Preferred Voice</label>
                     <div id="settings-voice-container" class="relative z-20">
                        <button id="settings-voice-btn" class="w-full flex items-center justify-between px-3 py-2 bg-white/10 border border-white/20 rounded-lg backdrop-blur-md hover:bg-white/10 transition-colors focus:outline-none focus:ring-2 focus:ring-blue-500">
                            <span id="settings-voice-label" class="text-sm font-medium text-white truncate">Auto (Recommended)</span>
                            <svg class="dropdown-arrow w-4 h-4 text-white transition-transform duration-200" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7"></path></svg>
                        </button>
                        <div id="settings-voice-menu" class="hidden absolute top-full left-0 mt-2 w-full max-h-80 overflow-y-auto bg-black/80 backdrop-blur-xl border border-white/10 rounded-xl shadow-2xl custom-scrollbar transform transition-all duration-200 origin-top scale-95 opacity-0 z-50">
                             <!-- Options populated by JS -->
                        </div>
                     </div>
                     <p class="text-xs text-gray-400 mt-1 text-center">Select a specific voice if the default is not working properly.</p>
                </div>
            </div>

            <!-- Change Name Section -->
            <div class="mb-6">
                <h4 class="text-sm font-medium text-white mb-3 uppercase tracking-wide text-center">Profile</h4>
                <div class="space-y-4">
                    <div class="grid grid-cols-2 gap-4">
                        <div>
                            <label for="settings-given-name" class="block text-xs font-medium text-gray-300 mb-1">Given Name</label>
                            <input type="text" id="settings-given-name" class="w-full px-3 py-2 bg-white/10 border border-white/20 text-white rounded-md text-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500 placeholder-gray-400">
                        </div>
                        <div>
                            <label for="settings-surname" class="block text-xs font-medium text-gray-300 mb-1">Surname</label>
                            <input type="text" id="settings-surname" class="w-full px-3 py-2 bg-white/10 border border-white/20 text-white rounded-md text-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500 placeholder-gray-400">
                        </div>
                    </div>
                    <div>
                        <label for="settings-emoji" class="block text-xs font-medium text-gray-300 mb-1">Welcome Emoji</label>
                        <input type="text" id="settings-emoji" placeholder="👋🏻" maxlength="2" class="w-full px-3 py-2 bg-white/10 border border-white/20 text-white rounded-md text-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-2xl text-center placeholder-gray-400">
                        <p class="text-xs text-gray-400 mt-1 text-center">Choose your favorite emoji for the welcome message</p>
                    </div>
                </div>
            </div>

            <!-- Save Changes Action -->
             <div class="mb-6">
                <button id="settings-save-name-btn" class="w-full bg-blue-600 hover:bg-blue-700 text-white text-sm font-medium py-2 px-4 rounded-md transition-colors shadow-sm">
                    Save Changes
                </button>
                <p id="settings-name-feedback" class="text-center text-xs h-4 font-medium transition-colors mt-2"></p>
            </div>

            <hr class="border-gray-200/20 my-6">

            <!-- Danger Zone -->
            <div class="border border-red-500/30 bg-red-500/10 rounded-lg p-4">
                <h4 class="text-sm font-medium text-red-400 mb-2 uppercase tracking-wide text-center">Danger Zone</h4>
                <p class="text-xs text-red-200/70 mb-3 text-center">Clear all progress and local data. This action cannot be undone.</p>
                <button id="settings-delete-data-btn" onclick="window.location.href = 'reset'" class="w-full border border-red-500/50 text-red-400 hover:bg-red-500/20 hover:text-red-100 text-sm font-medium py-2 px-4 rounded-md transition-colors">
                    Delete App Data
                </button>
            </div>
        </div>
    </div>
    `;
    document.body.insertAdjacentHTML('beforeend', settingsModalHTML);

    // Inject Animated Background with Parallax Wrappers
    const backgroundHTML = `
    <div id="animated-background" class="fixed inset-0 z-[-1] overflow-hidden pointer-events-none">
        <div class="parallax-layer" data-speed="0.05"><div class="orb orb-1"></div></div>
        <div class="parallax-layer" data-speed="-0.08"><div class="orb orb-2"></div></div>
        <div class="parallax-layer" data-speed="0.02"><div class="orb orb-3"></div></div>
        <div class="parallax-layer" data-speed="-0.04"><div class="orb orb-4"></div></div>
        <div class="parallax-layer" data-speed="0.06"><div class="orb orb-5"></div></div>
    </div>
    
    <!-- Custom Cursor -->
    <div id="custom-cursor" class="fixed top-0 left-0 w-3 h-3 z-[9999] pointer-events-none transform -translate-x-1/2 -translate-y-1/2 hidden md:block mix-blend-screen">
        <div class="w-full h-full rounded-full bg-cyan-400 shadow-[0_0_20px_2px_rgba(34,211,238,0.9)] border-[1px] border-white ring-1 ring-cyan-300 ring-opacity-50"></div>
    </div>
    `;
    document.body.insertAdjacentHTML('afterbegin', backgroundHTML);

    // Cookie Banner
    const cookieHTML = `
    <div id="cookie-banner" class="fixed bottom-4 right-4 z-50 max-w-sm w-full transform translate-y-2 translate-x-1/2 opacity-0 transition-all duration-700 ease-in-out hidden" role="alert">
        <div class="card p-5 border border-white/10 rounded-2xl shadow-2xl backdrop-blur-xl bg-black/80 relative">
            <div class="flex items-start gap-4">
                <div class="shrink-0 text-5xl animate-bounce">
                    🍪
                </div>
                <div class="flex-1">
                    <h3 class="text-white font-semibold text-base mb-1">Cookies & Privacy</h3>
                    <p class="text-xs text-slate-300 leading-relaxed text-justify">
                        We use cookies and similar technologies to enhance your experience, analyze our traffic, and personalize content. 
                        By clicking "Accept All", you consent to our use of these technologies. 
                        <a href="privacy" class="text-blue-400 hover:text-blue-300 underline underline-offset-2">Read our Privacy Policy</a>.
                    </p>
                    <div class="mt-4 flex gap-3">
                        <button id="cookie-accept-btn" class="flex-1 text-xs bg-white text-black px-4 py-2.5 rounded-lg font-bold hover:bg-gray-200 transition-colors shadow-lg shadow-white/10">
                            Accept All
                        </button>
                        <button id="cookie-decline-btn" class="flex-1 text-xs border border-white/20 text-slate-300 px-4 py-2.5 rounded-lg font-medium hover:bg-white/5 hover:text-white transition-colors">
                            Decline All
                        </button>
                    </div>
                </div>
            </div>
        </div>
    </div>
    `;
    document.body.insertAdjacentHTML('beforeend', cookieHTML);

    // Insert Footer at end of body
    document.body.insertAdjacentHTML('beforeend', footerHTML);

    // Initialize Effects (Wait for DOM insertion)
    requestAnimationFrame(() => {
        initParallax();
        initCustomCursor();
        updateWelcomeMessage(); // Initial check
        updateWelcomeMessage(); // Initial check
        initSettingsLogic(); // Initialize Settings Logic
        initVoiceLogic(); // Initialize Voice Logic
        initShareLogic(); // Initialize Share Logic
    });
}

function initParallax() {
    const layers = document.querySelectorAll('.parallax-layer');
    if (layers.length === 0) return;

    document.addEventListener('mousemove', (e) => {
        const x = (window.innerWidth - e.pageX * 2) / 100;
        const y = (window.innerHeight - e.pageY * 2) / 100;

        layers.forEach(layer => {
            const speed = layer.getAttribute('data-speed');
            const xOffset = x * speed * 100;
            const yOffset = y * speed * 100;
            layer.style.transform = `translate3d(${xOffset}px, ${yOffset}px, 0)`;
        });
    });
}

function initCustomCursor() {
    const cursor = document.getElementById('custom-cursor');
    if (!cursor) return;

    // Move cursor
    document.addEventListener('mousemove', (e) => {
        cursor.style.transform = `translate3d(${e.clientX}px, ${e.clientY}px, 0) translate(-50%, -50%)`;
    });

    // Global Hover Effect Observer
    const addHoverEffect = (el) => {
        el.setAttribute('data-hover-init', 'true');
        el.addEventListener('mouseenter', () => cursor.classList.add('cursor-hover'));
        el.addEventListener('mouseleave', () => cursor.classList.remove('cursor-hover'));
    };

    // Initial Attach
    document.querySelectorAll('a, button, .hanzi, input, select, textarea').forEach(addHoverEffect);

    // Observer for dynamic elements
    const observer = new MutationObserver((mutations) => {
        mutations.forEach((mutation) => {
            if (mutation.addedNodes.length) {
                document.querySelectorAll('a:not([data-hover-init]), button:not([data-hover-init]), .hanzi:not([data-hover-init]), input:not([data-hover-init]), select:not([data-hover-init]), textarea:not([data-hover-init])').forEach(addHoverEffect);
            }
        });
    });
    observer.observe(document.body, { childList: true, subtree: true });
}

// --- Migrated Logic from app.js ---

function updateWelcomeMessage() {
    const el = document.getElementById('welcome-message');
    if (!el) return;

    const givenName = localStorage.getItem('userGivenName');
    const surname = localStorage.getItem('userSurname');
    const emoji = localStorage.getItem('userEmoji') || '👋🏻';

    if (givenName) {
        const name = (surname && surname.trim() !== '') ? `${givenName} ${surname}` : givenName;
        el.innerHTML = `Welcome<br>${escapeHTML(name)}! <span class="wave">${emoji}</span>`;
    } else {
        el.innerHTML = `Welcome! <span class="wave">${emoji}</span>`;
    }
}

// Helper
function escapeHTML(str) {
    return str.replace(/[&<>"']/g, match => ({
        '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
    })[match]);
}

function initCustomSelect(containerId, defaultVal, onChange, colorTheme = 'blue', options = null) {
    const container = document.getElementById(containerId);
    if (!container) return { getValue: () => defaultVal, setValue: () => { } };

    const btn = document.getElementById(containerId.replace('-container', '-btn'));
    const label = document.getElementById(containerId.replace('-container', '-label'));
    const menu = document.getElementById(containerId.replace('-container', '-menu'));
    // Select specifically the dropdown arrow, or fallback to any SVG if not found (for safety)
    const arrow = btn.querySelector('.dropdown-arrow') || btn.querySelector('svg');

    const colorClass = colorTheme === 'blue' ? 'text-blue-400' : 'text-pink-400';

    let selectedValue = defaultVal;

    const dataOptions = options || (typeof LANGUAGES !== 'undefined' ? LANGUAGES : []);

    const initialOpt = dataOptions.find(l => l.code === defaultVal) || dataOptions.find(l => l.value === defaultVal);
    if (initialOpt) label.textContent = initialOpt.name || initialOpt.label;

    function renderOptions() {
        menu.innerHTML = '';
        dataOptions.forEach(opt => {
            const code = opt.code || opt.value;
            const name = opt.name || opt.label;

            const item = document.createElement('div');
            item.className = `px-4 py-2 text-sm text-gray-300 cursor-pointer hover:bg-white/10 flex items-center justify-between group transition-colors`;
            item.dataset.value = code;

            if (code === selectedValue) {
                item.classList.add(colorTheme === 'blue' ? 'bg-blue-500/20' : 'bg-pink-500/20');
                item.classList.remove('text-gray-300');
                item.classList.add(colorClass);
            }

            item.innerHTML = `
                <span class="pointer-events-none truncate mr-2">${name}</span>
                ${code === selectedValue ? `<svg class="w-4 h-4 ${colorClass} pointer-events-none shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"></path></svg>` : ''}
            `;

            item.addEventListener('click', () => {
                selectValue(code);
                toggleMenu(false);
            });

            menu.appendChild(item);
        });
    }

    function selectValue(val) {
        if (selectedValue === val) return; // Prevent recursive loop
        selectedValue = val;
        const opt = dataOptions.find(l => (l.code || l.value) === val);
        if (opt) label.textContent = opt.name || opt.label;
        if (onChange) onChange(val);
    }

    function toggleMenu(show) {
        if (show) {
            renderOptions();
            menu.classList.remove('hidden');
            requestAnimationFrame(() => {
                menu.classList.remove('opacity-0', 'scale-95');
                menu.classList.add('opacity-100', 'scale-100');
            });
            if (arrow) arrow.classList.add('rotate-180');
        } else {
            menu.classList.remove('opacity-100', 'scale-100');
            menu.classList.add('opacity-0', 'scale-95');
            if (arrow) arrow.classList.remove('rotate-180');
            setTimeout(() => {
                if (menu.classList.contains('opacity-0')) menu.classList.add('hidden');
            }, 200);
        }
    }

    btn.addEventListener('click', (e) => {
        e.stopPropagation();
        const isHidden = menu.classList.contains('hidden');
        document.querySelectorAll('[id$="-menu"]').forEach(m => {
            if (m !== menu && !m.classList.contains('hidden')) m.classList.add('hidden');
        });
        toggleMenu(isHidden);
    });

    document.addEventListener('click', (e) => {
        if (!container.contains(e.target)) toggleMenu(false);
    });

    return {
        getValue: () => selectedValue,
        setValue: selectValue,
        updateOptions: (newOpts) => {
            dataOptions.length = 0;
            dataOptions.push(...newOpts);
            renderOptions();
        }
    };
}

function initSettingsLogic() {
    const settingsIconBtn = document.getElementById('settings-icon-btn');
    const settingsModal = document.getElementById('settings-modal');
    const settingsModalClose = document.getElementById('settings-modal-close');
    const settingsModalOverlay = document.getElementById('settings-modal-overlay');
    const settingsGivenNameInput = document.getElementById('settings-given-name');
    const settingsSurnameInput = document.getElementById('settings-surname');
    const settingsEmojiInput = document.getElementById('settings-emoji');
    const settingsSaveNameBtn = document.getElementById('settings-save-name-btn');
    const settingsNameFeedback = document.getElementById('settings-name-feedback');

    // Voice Settings Elements

    // Logic for opening modal and populating voice
    if (settingsIconBtn) {
        settingsIconBtn.addEventListener('click', () => {
            const givenName = localStorage.getItem('userGivenName') || '';
            const surname = localStorage.getItem('userSurname') || '';
            const emoji = localStorage.getItem('userEmoji') || '👋🏻';
            if (settingsGivenNameInput) settingsGivenNameInput.value = givenName;
            if (settingsSurnameInput) settingsSurnameInput.value = surname;
            if (settingsEmojiInput) settingsEmojiInput.value = emoji;
            if (settingsNameFeedback) settingsNameFeedback.textContent = '';

            // Populate voices when modal opens
            // populateVoices(); // No longer needed here, handled by initVoiceLogic global listener

            if (settingsModal) {
                settingsModal.classList.remove('hidden');
                settingsModal.setAttribute('aria-hidden', 'false');
            }
        });
    }

    const closeSettings = () => {
        if (settingsModal) {
            settingsModal.classList.add('hidden');
            settingsModal.setAttribute('aria-hidden', 'true');
        }
    };

    if (settingsModalClose) settingsModalClose.addEventListener('click', closeSettings);
    if (settingsModalOverlay) settingsModalOverlay.addEventListener('click', closeSettings);

    if (settingsSaveNameBtn) {
        settingsSaveNameBtn.addEventListener('click', () => {
            const newGivenName = settingsGivenNameInput.value.trim();
            const newSurname = settingsSurnameInput.value.trim();
            const newEmoji = settingsEmojiInput.value.trim() || '👋🏻';

            if (!newGivenName || !newSurname) {
                if (settingsNameFeedback) {
                    settingsNameFeedback.textContent = "Please provide both names.";
                    settingsNameFeedback.classList.add('text-red-500');
                    settingsNameFeedback.classList.remove('text-green-500');
                }
                return;
            }

            localStorage.setItem('userGivenName', newGivenName);
            localStorage.setItem('userSurname', newSurname);
            localStorage.setItem('userEmoji', newEmoji);
            updateWelcomeMessage();

            if (settingsNameFeedback) {
                settingsNameFeedback.textContent = "Profile saved successfully!";
                settingsNameFeedback.classList.remove('text-red-500');
                settingsNameFeedback.classList.add('text-green-500');
                setTimeout(() => {
                    if (settingsNameFeedback) settingsNameFeedback.textContent = '';
                    closeSettings();
                }, 1000);
            }
        });
    }
}

// --- Shared Voice Logic (Header & Settings) ---
// --- Shared Voice Logic (Header Modal & Settings Dropdown) ---
function initVoiceLogic() {
    // Pre-fetch voices (critical for iOS)
    if (window.speechSynthesis) {
        window.speechSynthesis.getVoices();
    }

    let headerVoiceBtn = document.getElementById('header-voice-btn');
    let headerVoiceLabel = document.getElementById('header-voice-label');
    let settingsVoiceControl = null;

    // Modal Elements
    const voiceModal = document.getElementById('voice-modal');
    const voiceOverlay = document.getElementById('voice-modal-overlay');
    const voiceCloseBtn = document.getElementById('voice-modal-close');
    const voiceListContainer = document.getElementById('voice-list-container');

    const openVoiceModal = () => {
        if (voiceModal) {
            voiceModal.classList.remove('hidden');
            voiceModal.classList.add('flex');
            voiceModal.setAttribute('aria-hidden', 'false');
            populateVoiceList(); // Refresh list on open
        }
    };

    const closeVoiceModal = () => {
        if (voiceModal) {
            voiceModal.classList.add('hidden');
            voiceModal.classList.remove('flex');
            voiceModal.setAttribute('aria-hidden', 'true');
        }
    };

    if (headerVoiceBtn) headerVoiceBtn.addEventListener('click', openVoiceModal);
    if (voiceCloseBtn) voiceCloseBtn.addEventListener('click', closeVoiceModal);

    if (voiceOverlay) voiceOverlay.addEventListener('click', closeVoiceModal);

    // iOS/Safari: Update list when voices fully load
    if (window.speechSynthesis) {
        window.speechSynthesis.addEventListener('voiceschanged', () => {
            // Only refresh if modal is open, otherwise it's wasted work
            if (voiceModal && !voiceModal.classList.contains('hidden')) {
                populateVoiceList();
            }
        });
    }


    const populateVoiceList = () => {
        if (!window.speechSynthesis) return;
        const allVoices = window.speechSynthesis.getVoices();
        // Filter for Taiwan (zh-TW) and China (zh-CN) voices only
        const voices = allVoices.filter(v => {
            const l = v.lang.replace('_', '-').toLowerCase();
            // Broader check for iOS compatibility (e.g. zh-Hant-TW)
            return l.includes('zh-tw') || l.includes('zh-cn') || l === 'zh';
        });

        // 1. Prepare Data
        const voiceOptions = voices.map(v => ({
            value: v.voiceURI,
            label: v.name,
            subLabel: v.lang
        }));

        const nativeLangs = new Set(voices.map(v => v.lang.split('-')[0]));
        if (typeof LANGUAGES !== 'undefined') {
            LANGUAGES.forEach(lang => {
                // Also filter fallbacks to only be Chinese
                if (!lang.code.toLowerCase().startsWith('zh')) return;

                if (lang.code !== 'auto' && !nativeLangs.has(lang.code)) {
                    voiceOptions.push({
                        value: `fallback:${lang.code}`,
                        label: `${lang.name} (Google Online)`,
                        subLabel: lang.code
                    });
                }
            });
        }

        voiceOptions.sort((a, b) => a.label.localeCompare(b.label));
        const allOptions = [
            { value: '', label: 'Auto (Recommended)', subLabel: 'Default' },
            ...voiceOptions
        ];

        const current = localStorage.getItem('preferredVoiceURI') || '';

        // 2. Populate Modal List
        if (voiceListContainer) {
            voiceListContainer.innerHTML = '';
            allOptions.forEach(opt => {
                const btn = document.createElement('button');
                btn.className = `w-full text-left px-4 py-3 rounded-lg border border-white/10 flex items-center justify-between group transition-all hover:bg-white/5 active:bg-blue-500/20 active:border-blue-500/50`;

                const isSelected = opt.value === current;
                if (isSelected) {
                    btn.classList.add('bg-blue-500/20', 'border-blue-500/50');
                } else {
                    btn.classList.add('bg-white/5');
                }

                btn.innerHTML = `
                    <div class="flex flex-col overflow-hidden">
                        <span class="text-white font-medium text-sm truncate ${isSelected ? 'text-blue-400' : 'group-hover:text-blue-300'}">${opt.label}</span>
                        <span class="text-xs text-slate-400 truncate">${opt.subLabel}</span>
                    </div>
                    ${isSelected ? `<svg class="w-5 h-5 text-blue-400 shrink-0 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"></path></svg>` : ''}
                `;

                btn.addEventListener('click', () => {
                    onVoiceChange(opt.value);
                    closeVoiceModal();
                });

                voiceListContainer.appendChild(btn);
            });
        }

        // 3. Update Settings Dropdown (if exists)
        // Re-use logic for settings dropdown format if needed or keep existing options format
        const dropdownOptions = allOptions.map(o => ({ value: o.value, label: `${o.label} (${o.subLabel})` }));

        if (!settingsVoiceControl) {
            settingsVoiceControl = initCustomSelect('settings-voice-container', current, onVoiceChange, 'blue', dropdownOptions);
        } else {
            if (settingsVoiceControl.updateOptions) settingsVoiceControl.updateOptions(dropdownOptions);
            settingsVoiceControl.setValue(current);
        }

        // 4. Update Header Label
        const activeOpt = allOptions.find(o => o.value === current);
        if (headerVoiceLabel && activeOpt) {
            headerVoiceLabel.textContent = activeOpt.label;
        }
    };

    const onVoiceChange = (val) => {
        if (val) localStorage.setItem('preferredVoiceURI', val);
        else localStorage.removeItem('preferredVoiceURI');

        populateVoiceList(); // Refresh all UIs
    };

    // Execution
    populateVoiceList();
    if (window.speechSynthesis.onvoiceschanged !== undefined) {
        window.speechSynthesis.addEventListener('voiceschanged', populateVoiceList);
    }

    // Re-populate on Settings Open (Safety)
    const settingsIconBtn = document.getElementById('settings-icon-btn');
    if (settingsIconBtn) settingsIconBtn.addEventListener('click', populateVoiceList);
}

// --- Share Logic ---
function initShareLogic() {
    const shareBtn = document.getElementById('share-icon-btn');
    if (!shareBtn) return;

    shareBtn.addEventListener('click', async () => {
        const shareData = {
            text: 'Master Mandarin with this interactive, neon-styled guide. Experience the storm! ⚡',
            url: 'https://brianhexer.github.io/mandarin-guide/'
        };

        if (navigator.share) {
            try {
                await navigator.share(shareData);
            } catch (err) {
                // Ignore AbortError (user cancelled)
                if (err.name !== 'AbortError') console.error('Error sharing:', err);
            }
        } else {
            // Fallback to Clipboard
            try {
                await navigator.clipboard.writeText(window.location.href);

                // Visual Feedback (Icon Change)
                const originalHTML = shareBtn.innerHTML;
                const originalClass = shareBtn.className;

                // Change style to indicate success
                shareBtn.innerHTML = `<svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"></path></svg>`;
                shareBtn.classList.remove('text-slate-500', 'border-slate-300', 'hover:bg-green-50', 'hover:text-green-600', 'hover:border-green-500');
                shareBtn.classList.add('bg-green-100', 'text-green-600', 'border-green-500');

                setTimeout(() => {
                    shareBtn.innerHTML = originalHTML;
                    shareBtn.className = originalClass;
                }, 2000);
            } catch (err) {
                console.error('Failed to copy:', err);
            }
        }
    });
}

