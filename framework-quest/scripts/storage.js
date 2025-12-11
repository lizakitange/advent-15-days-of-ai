/**
 * Framework Quest - Storage Manager
 * Handles LocalStorage for preferences, session, and history
 */

const StorageManager = {
    /**
     * Check if LocalStorage is available
     * @returns {boolean} True if available
     */
    isAvailable() {
        try {
            const test = '__storage_test__';
            localStorage.setItem(test, test);
            localStorage.removeItem(test);
            return true;
        } catch (e) {
            return false;
        }
    },

    /**
     * Save preferences to LocalStorage
     */
    savePreferences() {
        if (!this.isAvailable()) return;

        try {
            localStorage.setItem(
                GameConfig.STORAGE_KEYS.PREFERENCES,
                JSON.stringify(GameState.preferences)
            );
        } catch (e) {
            console.error('Failed to save preferences:', e);
        }
    },

    /**
     * Load preferences from LocalStorage
     * @returns {Object|null} Preferences object or null
     */
    loadPreferences() {
        if (!this.isAvailable()) return null;

        try {
            const data = localStorage.getItem(GameConfig.STORAGE_KEYS.PREFERENCES);
            return data ? JSON.parse(data) : null;
        } catch (e) {
            console.error('Failed to load preferences:', e);
            return null;
        }
    },

    /**
     * Save current session (for resume capability)
     */
    saveSession() {
        if (!this.isAvailable()) return;

        try {
            const sessionData = {
                currentQuestionIndex: GameState.progress.currentQuestionIndex,
                answers: GameState.progress.answers,
                startTime: GameState.progress.startTime,
                inputMode: GameState.inputMode
            };

            localStorage.setItem(
                GameConfig.STORAGE_KEYS.GAME_STATE,
                JSON.stringify(sessionData)
            );
        } catch (e) {
            console.error('Failed to save session:', e);
        }
    },

    /**
     * Load saved session
     * @returns {Object|null} Session data or null
     */
    loadSession() {
        if (!this.isAvailable()) return null;

        try {
            const data = localStorage.getItem(GameConfig.STORAGE_KEYS.GAME_STATE);
            return data ? JSON.parse(data) : null;
        } catch (e) {
            console.error('Failed to load session:', e);
            return null;
        }
    },

    /**
     * Clear current session
     */
    clearSession() {
        if (!this.isAvailable()) return;

        try {
            localStorage.removeItem(GameConfig.STORAGE_KEYS.GAME_STATE);
        } catch (e) {
            console.error('Failed to clear session:', e);
        }
    },

    /**
     * Save result to history
     * @param {Object} result - Result data to save
     */
    saveToHistory(result) {
        if (!this.isAvailable()) return;

        try {
            // Load existing history
            const history = this.loadHistory() || {
                totalQuests: 0,
                fastestTimeMs: null,
                frameworks: { build: 0, crisp: 0 },
                sessions: []
            };

            // Update history
            history.totalQuests++;
            history.frameworks[result.framework.toLowerCase()]++;

            // Calculate completion time
            const completionTime = Date.now() - GameState.progress.startTime;
            if (!history.fastestTimeMs || completionTime < history.fastestTimeMs) {
                history.fastestTimeMs = completionTime;
            }

            // Add to sessions (keep last 10)
            history.sessions.unshift({
                framework: result.framework,
                answers: GameState.progress.answers,
                completionTime,
                timestamp: new Date().toISOString()
            });

            if (history.sessions.length > 10) {
                history.sessions = history.sessions.slice(0, 10);
            }

            // Save updated history
            localStorage.setItem(
                GameConfig.STORAGE_KEYS.HISTORY,
                JSON.stringify(history)
            );
        } catch (e) {
            console.error('Failed to save to history:', e);
        }
    },

    /**
     * Load history
     * @returns {Object|null} History data or null
     */
    loadHistory() {
        if (!this.isAvailable()) return null;

        try {
            const data = localStorage.getItem(GameConfig.STORAGE_KEYS.HISTORY);
            return data ? JSON.parse(data) : null;
        } catch (e) {
            console.error('Failed to load history:', e);
            return null;
        }
    },

    /**
     * Clear all history
     */
    clearHistory() {
        if (!this.isAvailable()) return;

        try {
            localStorage.removeItem(GameConfig.STORAGE_KEYS.HISTORY);
        } catch (e) {
            console.error('Failed to clear history:', e);
        }
    },

    /**
     * Clear all data (reset everything)
     */
    clearAll() {
        if (!this.isAvailable()) return;

        try {
            localStorage.removeItem(GameConfig.STORAGE_KEYS.PREFERENCES);
            localStorage.removeItem(GameConfig.STORAGE_KEYS.GAME_STATE);
            localStorage.removeItem(GameConfig.STORAGE_KEYS.HISTORY);
        } catch (e) {
            console.error('Failed to clear all data:', e);
        }
    },

    /**
     * Initialize storage (load saved data into GameState)
     */
    initialize() {
        // Load preferences
        const preferences = this.loadPreferences();
        if (preferences) {
            Object.assign(GameState.preferences, preferences);
        }

        // Check for saved session
        const session = this.loadSession();
        if (session && session.currentQuestionIndex > 0) {
            // There's a saved session - could prompt user to resume
            return session;
        }

        return null;
    }
};

// Export for use in other modules
if (typeof module !== 'undefined' && module.exports) {
    module.exports = StorageManager;
}
