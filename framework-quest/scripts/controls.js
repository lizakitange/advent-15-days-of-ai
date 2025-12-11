/**
 * Framework Quest - Controls System
 * Handles keyboard, mouse, and touch input
 */

const Controls = {
    // Hold timer
    holdTimer: null,
    holdStartTime: null,

    // Current zone (for keyboard navigation)
    currentZone: GameConfig.ZONES.CENTER,

    /**
     * Initialize control listeners
     */
    init() {
        this.setupKeyboardControls();
        this.setupMouseControls();
        this.setupTouchControls();
        console.log('Controls initialized');
    },

    /**
     * Setup keyboard event listeners
     */
    setupKeyboardControls() {
        document.addEventListener('keydown', (e) => {
            // Only handle keyboard when in keyboard mode or as fallback
            if (GameState.currentScreen === GameConfig.SCREENS.QUESTION) {
                this.handleKeyDown(e);
            } else if (GameState.currentScreen === GameConfig.SCREENS.TITLE) {
                if (e.key === ' ' || e.key === 'Enter') {
                    e.preventDefault();
                    Game.startQuest();
                }
            }

            // Global shortcuts
            if (e.key === 'Escape') {
                if (GameState.currentScreen === GameConfig.SCREENS.RESULT) {
                    Game.restart();
                }
            }
        });
    },

    /**
     * Handle keydown events
     * @param {KeyboardEvent} e - Keyboard event
     */
    handleKeyDown(e) {
        switch (e.key) {
            case 'ArrowLeft':
                e.preventDefault();
                this.selectZone(GameConfig.ZONES.LEFT);
                break;

            case 'ArrowRight':
                e.preventDefault();
                this.selectZone(GameConfig.ZONES.RIGHT);
                break;

            case ' ':
            case 'Enter':
                e.preventDefault();
                if (this.currentZone !== GameConfig.ZONES.CENTER) {
                    this.confirmSelection();
                }
                break;

            case 'Escape':
                e.preventDefault();
                this.handleBack();
                break;

            case 'm':
            case 'M':
                // Toggle music (when audio is implemented)
                break;

            case 's':
            case 'S':
                // Toggle SFX (when audio is implemented)
                break;
        }
    },

    /**
     * Select a zone
     * @param {string} zone - Zone to select
     */
    selectZone(zone) {
        this.currentZone = zone;
        StateManager.update('input.currentZone', zone);
        UI.highlightDoor(zone);

        // Start hold timer for keyboard mode
        if (!this.holdTimer && zone !== GameConfig.ZONES.CENTER) {
            this.startHoldTimer();
        }
    },

    /**
     * Start hold timer (for visual feedback)
     */
    startHoldTimer() {
        this.holdStartTime = Date.now();
        StateManager.startHold();

        this.holdTimer = setInterval(() => {
            const elapsed = Date.now() - this.holdStartTime;
            const progress = Math.min(elapsed / GameConfig.HOLD_DURATION, 1.0);

            StateManager.setHoldProgress(progress);
            UI.updateHoldProgress(progress);

            if (progress >= 1.0) {
                this.confirmSelection();
            }
        }, 16); // ~60fps for smooth progress
    },

    /**
     * Stop hold timer
     */
    stopHoldTimer() {
        if (this.holdTimer) {
            clearInterval(this.holdTimer);
            this.holdTimer = null;
            this.holdStartTime = null;
        }
        StateManager.resetHold();
        UI.updateHoldProgress(0);
    },

    /**
     * Confirm selection (either from hold completion or instant select)
     */
    confirmSelection() {
        this.stopHoldTimer();

        if (this.currentZone === GameConfig.ZONES.CENTER) {
            return;
        }

        // Record answer
        StateManager.recordAnswer(this.currentZone);

        // Transition to next screen
        Game.nextStep();

        // Reset for next question
        this.currentZone = GameConfig.ZONES.CENTER;
        UI.resetDoors();
    },

    /**
     * Handle back button
     */
    handleBack() {
        if (GameState.progress.currentQuestionIndex > 0) {
            this.stopHoldTimer();
            StateManager.previousQuestion();
            UI.renderQuestion();
        }
    },

    /**
     * Setup mouse controls
     */
    setupMouseControls() {
        // Door hover effects
        document.addEventListener('mouseover', (e) => {
            const door = e.target.closest('.door');
            if (door && GameState.currentScreen === GameConfig.SCREENS.QUESTION) {
                const zone = door.dataset.zone;
                if (zone) {
                    this.selectZone(zone);
                }
            }
        });

        // Door clicks (instant select for mouse)
        document.addEventListener('click', (e) => {
            const door = e.target.closest('.door');
            if (door && GameState.currentScreen === GameConfig.SCREENS.QUESTION) {
                const zone = door.dataset.zone;
                if (zone && zone !== GameConfig.ZONES.CENTER) {
                    this.selectZone(zone);
                    // Instant selection for mouse/touch
                    this.confirmSelection();
                }
            }

            // Handle button clicks
            this.handleButtonClicks(e);
        });
    },

    /**
     * Setup touch controls
     */
    setupTouchControls() {
        // Touch events are handled similarly to mouse events
        // The click handler above will work for taps on modern browsers

        document.addEventListener('touchstart', (e) => {
            const door = e.target.closest('.door');
            if (door && GameState.currentScreen === GameConfig.SCREENS.QUESTION) {
                const zone = door.dataset.zone;
                if (zone) {
                    this.selectZone(zone);
                }
            }
        });
    },

    /**
     * Handle button clicks throughout the app
     * @param {Event} e - Click event
     */
    handleButtonClicks(e) {
        const target = e.target;

        // Start button
        if (target.id === 'startBtn') {
            Game.startQuest();
        }

        // Keyboard mode button (on camera permission screen)
        if (target.id === 'keyboardModeBtn') {
            StateManager.setInputMode(GameConfig.INPUT_MODES.KEYBOARD);
            Game.startQuest();
        }

        // Back button
        if (target.id === 'backBtn') {
            this.handleBack();
        }

        // Settings buttons
        if (target.id === 'settingsBtn' || target.id === 'settingsBtn2') {
            UI.showSettings();
        }

        if (target.id === 'closeSettingsBtn') {
            UI.hideSettings();
        }

        // Result screen buttons
        if (target.id === 'copyTemplateBtn') {
            UI.copyTemplate(GameState.result.framework);
        }

        if (target.id === 'restartBtn') {
            Game.restart();
        }

        if (target.id === 'closeBtn') {
            Game.restart();
        }

        // Settings controls
        this.handleSettingsControls(target);
    },

    /**
     * Handle settings control interactions
     * @param {Element} target - Clicked element
     */
    handleSettingsControls(target) {
        // Volume sliders
        if (target.id === 'musicVolume') {
            const volume = parseInt(target.value) / 100;
            StateManager.update('preferences.musicVolume', volume);
            UI.updateSettingsUI();
        }

        if (target.id === 'sfxVolume') {
            const volume = parseInt(target.value) / 100;
            StateManager.update('preferences.sfxVolume', volume);
            UI.updateSettingsUI();
        }

        // Accessibility toggles
        if (target.id === 'reduceMotion') {
            StateManager.update('preferences.reduceMotion', target.checked);

            // Apply reduced motion
            if (target.checked) {
                document.body.style.setProperty('--transition-fast', '0s');
                document.body.style.setProperty('--transition-medium', '0s');
                document.body.style.setProperty('--transition-slow', '0s');
            } else {
                document.body.style.removeProperty('--transition-fast');
                document.body.style.removeProperty('--transition-medium');
                document.body.style.removeProperty('--transition-slow');
            }
        }

        if (target.id === 'highContrast') {
            StateManager.update('preferences.highContrast', target.checked);

            // Apply high contrast
            if (target.checked) {
                document.body.classList.add('high-contrast');
            } else {
                document.body.classList.remove('high-contrast');
            }
        }
    },

    /**
     * Reset controls state
     */
    reset() {
        this.stopHoldTimer();
        this.currentZone = GameConfig.ZONES.CENTER;
        StateManager.update('input.currentZone', GameConfig.ZONES.CENTER);
    }
};

// Export for use in other modules
if (typeof module !== 'undefined' && module.exports) {
    module.exports = Controls;
}
