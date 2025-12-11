/**
 * Framework Quest - Application Entry Point
 * Bootstraps the game when page loads
 */

(function() {
    'use strict';

    console.log('%c🎮 Framework Quest ', 'background: #E31937; color: #FFF8DC; font-size: 20px; font-weight: bold; padding: 10px;');
    console.log('%cVersion 1.0 - MVP', 'color: #E31937; font-size: 12px;');
    console.log('%cPress F12 to see game state: GameState', 'color: #808080; font-size: 10px;');

    /**
     * Initialize the application when DOM is ready
     */
    function init() {
        console.log('DOM loaded, initializing game...');

        try {
            // Start the game
            Game.init();

            // Make GameState available in console for debugging
            window.GameState = GameState;
            window.Game = Game;

            console.log('%c✓ Game ready!', 'color: #00FF00; font-weight: bold;');
            console.log('Try these in console:');
            console.log('  GameState - View current game state');
            console.log('  Game.restart() - Restart the game');
            console.log('  StorageManager.clearAll() - Clear all saved data');

        } catch (error) {
            console.error('Failed to initialize game:', error);
            showErrorScreen(error);
        }
    }

    /**
     * Show error screen if initialization fails
     * @param {Error} error - Error object
     */
    function showErrorScreen(error) {
        const gameContainer = document.getElementById('gameContainer');
        if (gameContainer) {
            gameContainer.innerHTML = `
                <div style="
                    padding: 40px;
                    text-align: center;
                    font-family: 'Press Start 2P', monospace;
                    max-width: 600px;
                    margin: 0 auto;
                ">
                    <h1 style="
                        color: #E31937;
                        font-size: 24px;
                        margin-bottom: 20px;
                    ">OOPS! SOMETHING BROKE</h1>

                    <p style="
                        font-size: 12px;
                        line-height: 2;
                        margin: 20px 0;
                    ">
                        The game encountered an error during initialization.
                    </p>

                    <div style="
                        background: #FFF8DC;
                        border: 4px solid #000;
                        padding: 20px;
                        margin: 20px 0;
                        font-family: monospace;
                        font-size: 10px;
                        text-align: left;
                        overflow-x: auto;
                    ">
                        ${error.message || 'Unknown error'}
                    </div>

                    <button onclick="location.reload()" style="
                        font-family: 'Press Start 2P', monospace;
                        font-size: 14px;
                        padding: 16px 32px;
                        background: #E31937;
                        color: #FFF8DC;
                        border: 4px solid #000;
                        cursor: pointer;
                        margin-top: 20px;
                    ">
                        RESTART GAME
                    </button>

                    <p style="
                        font-size: 10px;
                        color: #808080;
                        margin-top: 30px;
                    ">
                        If this persists, try clearing your browser cache or using a different browser.
                    </p>
                </div>
            `;
        }
    }

    /**
     * Check browser compatibility
     * @returns {boolean} True if browser is compatible
     */
    function checkCompatibility() {
        const required = {
            localStorage: typeof Storage !== 'undefined',
            ES6: typeof Promise !== 'undefined',
            querySelector: !!document.querySelector
        };

        const missing = Object.entries(required)
            .filter(([key, value]) => !value)
            .map(([key]) => key);

        if (missing.length > 0) {
            console.error('Browser missing required features:', missing);
            return false;
        }

        return true;
    }

    /**
     * Show browser compatibility warning
     */
    function showCompatibilityWarning() {
        alert('Your browser may not be compatible with this game. Please use a modern browser like Chrome, Firefox, or Safari.');
    }

    // Wait for DOM to be ready
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', () => {
            if (checkCompatibility()) {
                init();
            } else {
                showCompatibilityWarning();
                showErrorScreen(new Error('Browser not compatible'));
            }
        });
    } else {
        // DOM is already ready
        if (checkCompatibility()) {
            init();
        } else {
            showCompatibilityWarning();
            showErrorScreen(new Error('Browser not compatible'));
        }
    }

    // Service Worker registration (for future offline support)
    if ('serviceWorker' in navigator && location.protocol === 'https:') {
        window.addEventListener('load', () => {
            // Uncomment when service worker is implemented
            // navigator.serviceWorker.register('/sw.js')
            //     .then(reg => console.log('Service Worker registered:', reg))
            //     .catch(err => console.log('Service Worker registration failed:', err));
        });
    }

})();
