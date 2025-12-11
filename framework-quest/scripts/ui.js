/**
 * Framework Quest - UI Rendering
 * Handles all DOM manipulation and screen rendering
 */

const UI = {
    // Screen elements
    screens: {
        cameraPermission: null,
        title: null,
        question: null,
        result: null
    },

    // Common elements
    elements: {},

    /**
     * Initialize UI - Cache DOM elements
     */
    init() {
        // Cache screens
        this.screens.cameraPermission = document.getElementById('cameraPermissionScreen');
        this.screens.title = document.getElementById('titleScreen');
        this.screens.question = document.getElementById('questionScreen');
        this.screens.result = document.getElementById('resultScreen');

        // Cache common elements
        this.elements.settingsModal = document.getElementById('settingsModal');
        this.elements.confetti = document.getElementById('confetti');

        console.log('UI initialized');
    },

    /**
     * Show a specific screen
     * @param {string} screenName - Screen name from GameConfig.SCREENS
     */
    showScreen(screenName) {
        // Hide all screens
        Object.values(this.screens).forEach(screen => {
            if (screen) screen.style.display = 'none';
        });

        // Show requested screen
        switch (screenName) {
            case GameConfig.SCREENS.CAMERA_PERMISSION:
                this.screens.cameraPermission.style.display = 'block';
                break;
            case GameConfig.SCREENS.TITLE:
                this.screens.title.style.display = 'block';
                break;
            case GameConfig.SCREENS.QUESTION:
                this.screens.question.style.display = 'block';
                this.renderQuestion();
                break;
            case GameConfig.SCREENS.RESULT:
                this.screens.result.style.display = 'block';
                this.renderResult();
                break;
        }
    },

    /**
     * Render current question
     */
    renderQuestion() {
        const question = StateManager.getCurrentQuestion();
        if (!question) return;

        // Update level indicator
        const levelIndicator = document.getElementById('levelIndicator');
        if (levelIndicator) {
            levelIndicator.textContent = `LEVEL ${question.level}`;
        }

        // Update question text
        const questionText = document.getElementById('questionText');
        if (questionText) {
            questionText.textContent = question.question;
        }

        // Update left door
        document.getElementById('leftEmoji').textContent = question.left.emoji;
        document.getElementById('leftLabel').textContent = question.left.label;
        document.getElementById('leftDesc').textContent = question.left.desc;

        // Update right door
        document.getElementById('rightEmoji').textContent = question.right.emoji;
        document.getElementById('rightLabel').textContent = question.right.label;
        document.getElementById('rightDesc').textContent = question.right.desc;

        // Show/hide back button
        const backBtn = document.getElementById('backBtn');
        if (backBtn) {
            backBtn.style.display = GameState.progress.currentQuestionIndex > 0 ? 'block' : 'none';
        }

        // Update control instructions based on input mode
        this.updateControlInstructions();

        // Reset door states
        this.resetDoors();
    },

    /**
     * Update control instructions based on input mode
     */
    updateControlInstructions() {
        const instructions = document.getElementById('controlInstructions');
        if (!instructions) return;

        if (GameState.inputMode === GameConfig.INPUT_MODES.KEYBOARD) {
            instructions.textContent = '◄─── USE ARROW KEYS ───►';
        } else if (GameState.inputMode === GameConfig.INPUT_MODES.CAMERA) {
            instructions.textContent = '◄─── MOVE HEAD LEFT/RIGHT ───►';
        } else {
            instructions.textContent = 'TAP A DOOR TO SELECT';
        }
    },

    /**
     * Highlight a door based on zone
     * @param {string} zone - Zone constant (LEFT, RIGHT, CENTER)
     */
    highlightDoor(zone) {
        const leftDoor = document.getElementById('leftDoor');
        const rightDoor = document.getElementById('rightDoor');

        // Remove all highlights
        leftDoor?.classList.remove('hover', 'selected');
        rightDoor?.classList.remove('hover', 'selected');

        // Add highlight to selected zone
        if (zone === GameConfig.ZONES.LEFT) {
            leftDoor?.classList.add('hover');
        } else if (zone === GameConfig.ZONES.RIGHT) {
            rightDoor?.classList.add('hover');
        }
    },

    /**
     * Update hold progress visual
     * @param {number} progress - Progress from 0 to 1
     */
    updateHoldProgress(progress) {
        // Update progress dots
        const progressDots = document.getElementById('progressDots');
        if (progressDots) {
            const filled = Math.floor(progress * 10);
            let dotsText = '';
            for (let i = 0; i < 10; i++) {
                dotsText += i < filled ? '●' : '○';
            }
            progressDots.innerHTML = `<span>${dotsText}</span> HOLD TO SELECT`;
        }
    },

    /**
     * Reset doors to default state
     */
    resetDoors() {
        const leftDoor = document.getElementById('leftDoor');
        const rightDoor = document.getElementById('rightDoor');

        leftDoor?.classList.remove('hover', 'selected', 'opening');
        rightDoor?.classList.remove('hover', 'selected', 'opening');

        this.updateHoldProgress(0);
    },

    /**
     * Render result screen
     */
    renderResult() {
        const result = GameState.result;
        if (!result || !result.framework) return;

        // Update framework name
        const frameworkName = document.getElementById('frameworkName');
        if (frameworkName) {
            frameworkName.textContent = result.framework;
        }

        // Update badge name
        const badgeName = document.getElementById('badgeName');
        if (badgeName) {
            badgeName.textContent = result.badgeName || `${result.framework} BUILDER`;
        }

        // Update weapon icon
        const weaponIcon = document.getElementById('weaponIcon');
        if (weaponIcon) {
            const weaponDiv = weaponIcon.querySelector('.weapon');
            if (weaponDiv) {
                weaponDiv.className = `weapon ${result.framework === 'BUILD' ? 'hammer' : 'lightning'}`;
            }
        }

        // Calculate and display stats
        const stats = DecisionEngine.calculateStats(GameState.progress.answers);
        this.animateStats(stats, result);

        // Display path
        this.renderPath();

        // Display social proof
        const socialProof = DecisionEngine.getSocialProof(result.framework, GameState.progress.answers);
        const socialProofEl = document.getElementById('socialProof');
        if (socialProofEl) {
            socialProofEl.textContent = `👥 ${socialProof}% of heroes with this path use ${result.framework}`;
        }

        // Update comparison link
        const comparisonLink = document.getElementById('comparisonLink');
        if (comparisonLink) {
            const otherFramework = result.framework === 'BUILD' ? 'CRISP' : 'BUILD';
            comparisonLink.textContent = `See ${otherFramework} weapon instead?`;
        }

        // Start confetti animation
        this.startConfetti();
    },

    /**
     * Animate stat bars
     * @param {Object} stats - Stats object with percentages
     * @param {Object} result - Result object
     */
    animateStats(stats, result) {
        // Animate context bar
        setTimeout(() => {
            const contextBar = document.getElementById('contextBar');
            const contextValue = document.getElementById('contextValue');
            if (contextBar && contextValue) {
                contextBar.style.width = `${stats.contextPower}%`;
                contextValue.textContent = `${stats.contextPower}%`;
            }
        }, 500);

        // Animate precision bar
        setTimeout(() => {
            const precisionBar = document.getElementById('precisionBar');
            const precisionValue = document.getElementById('precisionValue');
            if (precisionBar && precisionValue) {
                precisionBar.style.width = `${stats.precision}%`;
                precisionValue.textContent = `${stats.precision}%`;
            }
        }, 1000);

        // Display match stars
        setTimeout(() => {
            const stars = DecisionEngine.getMatchStars(result.confidence);
            const matchStars = document.getElementById('matchStars');
            if (matchStars) {
                matchStars.textContent = '⭐'.repeat(stars);
            }
        }, 1500);
    },

    /**
     * Render user's path through questions
     */
    renderPath() {
        const pathFlow = document.getElementById('pathFlow');
        if (!pathFlow) return;

        const answers = GameState.progress.answers;
        const questions = GameConfig.QUESTIONS;

        let pathHTML = '';

        questions.forEach((q, index) => {
            const answer = answers[q.answerKey];
            if (!answer) return;

            const option = answer === q.left.value ? q.left : q.right;

            pathHTML += `<div class="path-item">${option.label}</div>`;

            if (index < questions.length - 1) {
                pathHTML += `<div class="path-arrow">→</div>`;
            }
        });

        pathHTML += `<div class="path-arrow">↓</div>`;
        pathHTML += `<div class="path-result">${GameState.result.framework} ✓</div>`;

        pathFlow.innerHTML = pathHTML;
    },

    /**
     * Start confetti animation
     */
    startConfetti() {
        const confetti = this.elements.confetti;
        if (!confetti) return;

        // Clear any existing confetti
        confetti.innerHTML = '';

        const colors = ['red', 'yellow', 'black', 'white'];
        const particleCount = 30;

        for (let i = 0; i < particleCount; i++) {
            const particle = document.createElement('div');
            particle.className = `confetti-particle ${colors[Math.floor(Math.random() * colors.length)]}`;

            // Random position across the top
            particle.style.left = `${Math.random() * 100}%`;
            particle.style.top = '0';

            // Random animation delay
            particle.style.animationDelay = `${Math.random() * 0.5}s`;
            particle.style.animationDuration = `${2 + Math.random() * 2}s`;

            confetti.appendChild(particle);
        }

        // Remove confetti after animation
        setTimeout(() => {
            confetti.innerHTML = '';
        }, GameConfig.ANIMATIONS.CONFETTI_DURATION);
    },

    /**
     * Show settings modal
     */
    showSettings() {
        if (this.elements.settingsModal) {
            this.elements.settingsModal.style.display = 'flex';
            this.updateSettingsUI();
        }
    },

    /**
     * Hide settings modal
     */
    hideSettings() {
        if (this.elements.settingsModal) {
            this.elements.settingsModal.style.display = 'none';
        }
    },

    /**
     * Update settings UI with current values
     */
    updateSettingsUI() {
        // Update volume sliders
        const musicVolume = document.getElementById('musicVolume');
        const sfxVolume = document.getElementById('sfxVolume');
        const musicVolumeValue = document.getElementById('musicVolumeValue');
        const sfxVolumeValue = document.getElementById('sfxVolumeValue');

        if (musicVolume && musicVolumeValue) {
            const value = Math.round(GameState.preferences.musicVolume * 100);
            musicVolume.value = value;
            musicVolumeValue.textContent = `${value}%`;
        }

        if (sfxVolume && sfxVolumeValue) {
            const value = Math.round(GameState.preferences.sfxVolume * 100);
            sfxVolume.value = value;
            sfxVolumeValue.textContent = `${value}%`;
        }

        // Update current mode display
        const currentMode = document.getElementById('currentMode');
        if (currentMode) {
            currentMode.textContent = GameState.inputMode;
        }

        // Update accessibility checkboxes
        const reduceMotion = document.getElementById('reduceMotion');
        const highContrast = document.getElementById('highContrast');

        if (reduceMotion) {
            reduceMotion.checked = GameState.preferences.reduceMotion;
        }

        if (highContrast) {
            highContrast.checked = GameState.preferences.highContrast;
        }
    },

    /**
     * Copy template to clipboard
     * @param {string} framework - Framework name
     */
    async copyTemplate(framework) {
        const template = GameConfig.TEMPLATES[framework];

        try {
            if (navigator.clipboard && navigator.clipboard.writeText) {
                await navigator.clipboard.writeText(template);
                this.showNotification('Template copied to clipboard! ✓');
            } else {
                // Fallback for older browsers
                const textarea = document.createElement('textarea');
                textarea.value = template;
                textarea.style.position = 'fixed';
                textarea.style.opacity = '0';
                document.body.appendChild(textarea);
                textarea.select();
                document.execCommand('copy');
                document.body.removeChild(textarea);
                this.showNotification('Template copied! ✓');
            }
        } catch (err) {
            console.error('Failed to copy:', err);
            this.showNotification('Failed to copy template');
        }
    },

    /**
     * Show temporary notification
     * @param {string} message - Message to display
     */
    showNotification(message) {
        // Simple implementation - could be enhanced with a toast component
        const btn = document.getElementById('copyTemplateBtn');
        if (btn) {
            const originalText = btn.textContent;
            btn.textContent = message;
            btn.style.background = 'var(--color-green)';

            setTimeout(() => {
                btn.textContent = originalText;
                btn.style.background = '';
            }, 2000);
        }
    }
};

// Export for use in other modules
if (typeof module !== 'undefined' && module.exports) {
    module.exports = UI;
}
