/**
 * Framework Quest - State Management
 * Centralized state management with observer pattern
 */

const GameState = {
    // Current game state
    currentScreen: GameConfig.SCREENS.TITLE,
    inputMode: GameConfig.INPUT_MODES.KEYBOARD,

    // Camera state
    camera: {
        enabled: false,
        calibrated: false,
        stream: null,
        facePosition: null
    },

    // Input state
    input: {
        currentZone: GameConfig.ZONES.CENTER,
        holdStartTime: null,
        holdProgress: 0
    },

    // Game progress
    progress: {
        currentQuestionIndex: 0,
        answers: {
            taskType: null,
            contextLevel: null,
            specificityLevel: null
        },
        backButtonUses: 0,
        startTime: null
    },

    // Result
    result: {
        framework: null,
        confidence: null,
        scores: { build: 0, crisp: 0 },
        badgeName: null,
        explanation: null
    },

    // Preferences
    preferences: {
        audioEnabled: GameConfig.AUDIO.MUSIC_ENABLED_DEFAULT,
        musicVolume: GameConfig.AUDIO.MUSIC_DEFAULT_VOLUME,
        sfxVolume: GameConfig.AUDIO.SFX_DEFAULT_VOLUME,
        showPixelMirror: true,
        reduceMotion: false,
        highContrast: false
    },

    // Observers for state changes
    _observers: []
};

/**
 * State Manager - Handles state updates and notifications
 */
const StateManager = {
    /**
     * Subscribe to state changes
     * @param {Function} callback - Called when state changes
     * @returns {Function} Unsubscribe function
     */
    subscribe(callback) {
        GameState._observers.push(callback);
        return () => {
            const index = GameState._observers.indexOf(callback);
            if (index > -1) {
                GameState._observers.splice(index, 1);
            }
        };
    },

    /**
     * Notify all observers of state change
     * @param {string} path - Path to changed property
     * @param {*} value - New value
     */
    notify(path, value) {
        GameState._observers.forEach(callback => {
            callback(path, value, GameState);
        });
    },

    /**
     * Update state property
     * @param {string} path - Dot-notation path (e.g., 'progress.currentQuestionIndex')
     * @param {*} value - New value
     */
    update(path, value) {
        const keys = path.split('.');
        let current = GameState;

        // Navigate to parent object
        for (let i = 0; i < keys.length - 1; i++) {
            if (!current[keys[i]]) {
                current[keys[i]] = {};
            }
            current = current[keys[i]];
        }

        // Set value
        const lastKey = keys[keys.length - 1];
        current[lastKey] = value;

        // Notify observers
        this.notify(path, value);

        // Auto-save certain state changes
        if (path.startsWith('preferences.')) {
            StorageManager.savePreferences();
        } else if (path.startsWith('progress.')) {
            StorageManager.saveSession();
        }
    },

    /**
     * Get state value
     * @param {string} path - Dot-notation path
     * @returns {*} Value at path
     */
    get(path) {
        const keys = path.split('.');
        let current = GameState;

        for (const key of keys) {
            if (current[key] === undefined) {
                return undefined;
            }
            current = current[key];
        }

        return current;
    },

    /**
     * Reset game progress (for new quest)
     */
    resetProgress() {
        GameState.progress = {
            currentQuestionIndex: 0,
            answers: {
                taskType: null,
                contextLevel: null,
                specificityLevel: null
            },
            backButtonUses: 0,
            startTime: Date.now()
        };

        GameState.result = {
            framework: null,
            confidence: null,
            scores: { build: 0, crisp: 0 },
            badgeName: null,
            explanation: null
        };

        this.notify('progress', GameState.progress);
        this.notify('result', GameState.result);
    },

    /**
     * Set current screen
     * @param {string} screen - Screen constant from GameConfig.SCREENS
     */
    setScreen(screen) {
        this.update('currentScreen', screen);
    },

    /**
     * Set input mode
     * @param {string} mode - Mode constant from GameConfig.INPUT_MODES
     */
    setInputMode(mode) {
        this.update('inputMode', mode);
    },

    /**
     * Record answer for current question
     * @param {string} zone - Zone selected (LEFT or RIGHT)
     */
    recordAnswer(zone) {
        const questionIndex = GameState.progress.currentQuestionIndex;
        const question = GameConfig.QUESTIONS[questionIndex];

        if (!question) {
            console.error('Invalid question index:', questionIndex);
            return;
        }

        const answer = zone === GameConfig.ZONES.LEFT
            ? question.left.value
            : question.right.value;

        this.update(`progress.answers.${question.answerKey}`, answer);
    },

    /**
     * Advance to next question
     * @returns {boolean} True if more questions, false if complete
     */
    nextQuestion() {
        const nextIndex = GameState.progress.currentQuestionIndex + 1;

        if (nextIndex >= GameConfig.QUESTIONS.length) {
            return false; // No more questions
        }

        this.update('progress.currentQuestionIndex', nextIndex);
        return true;
    },

    /**
     * Go back to previous question
     * @returns {boolean} True if can go back, false if at first question
     */
    previousQuestion() {
        const prevIndex = GameState.progress.currentQuestionIndex - 1;

        if (prevIndex < 0) {
            return false; // Already at first question
        }

        this.update('progress.currentQuestionIndex', prevIndex);
        this.update('progress.backButtonUses', GameState.progress.backButtonUses + 1);
        return true;
    },

    /**
     * Get current question data
     * @returns {Object} Question configuration
     */
    getCurrentQuestion() {
        return GameConfig.QUESTIONS[GameState.progress.currentQuestionIndex];
    },

    /**
     * Set hold progress (for visual feedback)
     * @param {number} progress - Progress from 0 to 1
     */
    setHoldProgress(progress) {
        GameState.input.holdProgress = Math.max(0, Math.min(1, progress));
        this.notify('input.holdProgress', GameState.input.holdProgress);
    },

    /**
     * Start hold timer
     */
    startHold() {
        this.update('input.holdStartTime', Date.now());
    },

    /**
     * Reset hold timer
     */
    resetHold() {
        this.update('input.holdStartTime', null);
        this.setHoldProgress(0);
    },

    /**
     * Get full state (for debugging)
     * @returns {Object} Complete game state
     */
    getState() {
        return GameState;
    }
};

// Export for use in other modules
if (typeof module !== 'undefined' && module.exports) {
    module.exports = { GameState, StateManager };
}
