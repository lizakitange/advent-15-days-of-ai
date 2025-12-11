/**
 * Framework Quest - Core Game Logic
 * Main game controller and state machine
 */

const Game = {
    /**
     * Initialize the game
     */
    init() {
        console.log('Game initializing...');

        // Initialize subsystems
        StorageManager.initialize();
        UI.init();
        Controls.init();
        Audio.init();

        // Start on title screen
        this.showTitleScreen();

        console.log('Game initialized successfully');
    },

    /**
     * Show title screen
     */
    showTitleScreen() {
        StateManager.setScreen(GameConfig.SCREENS.TITLE);
        UI.showScreen(GameConfig.SCREENS.TITLE);

        // Reset progress for new game
        StateManager.resetProgress();
    },

    /**
     * Start the quest (begin asking questions)
     */
    startQuest() {
        console.log('Starting quest...');

        // Initialize progress tracking
        StateManager.update('progress.startTime', Date.now());
        StateManager.update('progress.currentQuestionIndex', 0);

        // Show first question
        this.showQuestionScreen();

        // Play gameplay music (when audio is implemented)
        Audio.playMusic('gameplay');
    },

    /**
     * Show question screen
     */
    showQuestionScreen() {
        StateManager.setScreen(GameConfig.SCREENS.QUESTION);
        UI.showScreen(GameConfig.SCREENS.QUESTION);

        // Reset controls for new question
        Controls.reset();
    },

    /**
     * Move to next step (question or result)
     */
    nextStep() {
        // Save current session
        StorageManager.saveSession();

        // Check if there are more questions
        const hasMoreQuestions = StateManager.nextQuestion();

        if (hasMoreQuestions) {
            // Show next question
            setTimeout(() => {
                this.showQuestionScreen();
            }, 300); // Brief delay for transition
        } else {
            // All questions answered - show result
            setTimeout(() => {
                this.calculateAndShowResult();
            }, 300);
        }
    },

    /**
     * Calculate result and show result screen
     */
    calculateAndShowResult() {
        console.log('Calculating result...');

        const answers = GameState.progress.answers;

        // Use decision engine to calculate recommendation
        const result = DecisionEngine.calculate(answers);
        const explanation = DecisionEngine.getExplanation(answers, result);
        const badgeName = DecisionEngine.getBadgeName(result.framework, answers);

        // Update state with result
        StateManager.update('result.framework', result.framework);
        StateManager.update('result.confidence', result.confidence);
        StateManager.update('result.scores', result.scores);
        StateManager.update('result.badgeName', badgeName);
        StateManager.update('result.explanation', explanation);

        // Save to history
        StorageManager.saveToHistory(result);

        // Clear session (quest complete)
        StorageManager.clearSession();

        // Show result screen
        StateManager.setScreen(GameConfig.SCREENS.RESULT);
        UI.showScreen(GameConfig.SCREENS.RESULT);

        // Play victory music (when audio is implemented)
        Audio.stopMusic();
        Audio.playMusic('victory');

        console.log('Result:', result);
    },

    /**
     * Restart the game
     */
    restart() {
        console.log('Restarting game...');

        // Stop any audio
        Audio.stopMusic();

        // Reset all state
        StateManager.resetProgress();
        Controls.reset();

        // Return to title screen
        this.showTitleScreen();
    },

    /**
     * Get current question
     * @returns {Object} Current question object
     */
    getCurrentQuestion() {
        return StateManager.getCurrentQuestion();
    },

    /**
     * Get game statistics
     * @returns {Object} Stats object
     */
    getStats() {
        const history = StorageManager.loadHistory();

        if (!history) {
            return {
                totalQuests: 0,
                fastestTime: null,
                frameworks: { build: 0, crisp: 0 }
            };
        }

        return {
            totalQuests: history.totalQuests,
            fastestTime: history.fastestTimeMs
                ? this.formatTime(history.fastestTimeMs)
                : 'N/A',
            frameworks: history.frameworks
        };
    },

    /**
     * Format time in ms to readable string
     * @param {number} ms - Time in milliseconds
     * @returns {string} Formatted time
     */
    formatTime(ms) {
        const seconds = Math.floor(ms / 1000);
        const minutes = Math.floor(seconds / 60);
        const remainingSeconds = seconds % 60;

        if (minutes > 0) {
            return `${minutes}m ${remainingSeconds}s`;
        }
        return `${seconds}s`;
    },

    /**
     * Handle errors gracefully
     * @param {Error} error - Error object
     */
    handleError(error) {
        console.error('Game error:', error);

        // Save current state before showing error
        StorageManager.saveSession();

        // Show user-friendly error message
        alert('Oops! Something went wrong. The game has been saved and you can restart.');

        // Restart game
        this.restart();
    }
};

// Global error handler
window.addEventListener('error', (event) => {
    Game.handleError(event.error);
});

window.addEventListener('unhandledrejection', (event) => {
    Game.handleError(event.reason);
});

// Export for use in other modules
if (typeof module !== 'undefined' && module.exports) {
    module.exports = Game;
}
