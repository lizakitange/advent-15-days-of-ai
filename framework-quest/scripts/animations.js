/**
 * Framework Quest - Animation Helpers
 * Utility functions for managing animations
 */

const Animations = {
    /**
     * Fade out an element
     * @param {HTMLElement} element - Element to fade out
     * @param {Function} callback - Called when complete
     */
    fadeOut(element, callback) {
        if (!element) return;

        element.classList.add('screen-transition-out');

        setTimeout(() => {
            element.style.display = 'none';
            element.classList.remove('screen-transition-out');
            if (callback) callback();
        }, GameConfig.ANIMATIONS.SCREEN_TRANSITION);
    },

    /**
     * Fade in an element
     * @param {HTMLElement} element - Element to fade in
     * @param {Function} callback - Called when complete
     */
    fadeIn(element, callback) {
        if (!element) return;

        element.style.display = 'block';
        element.classList.add('screen-transition-in');

        setTimeout(() => {
            element.classList.remove('screen-transition-in');
            if (callback) callback();
        }, GameConfig.ANIMATIONS.SCREEN_TRANSITION);
    },

    /**
     * Animate door opening
     * @param {HTMLElement} door - Door element
     * @param {Function} callback - Called when complete
     */
    openDoor(door, callback) {
        if (!door) return;

        door.classList.add('opening');

        setTimeout(() => {
            door.classList.remove('opening');
            if (callback) callback();
        }, GameConfig.ANIMATIONS.DOOR_OPEN);
    },

    /**
     * Shake an element (for errors or emphasis)
     * @param {HTMLElement} element - Element to shake
     */
    shake(element) {
        if (!element) return;

        element.classList.add('animate-shake');

        setTimeout(() => {
            element.classList.remove('animate-shake');
        }, 500);
    },

    /**
     * Pulse animation (for buttons or emphasis)
     * @param {HTMLElement} element - Element to pulse
     */
    pulse(element) {
        if (!element) return;

        element.classList.add('animate-pulse');
    },

    /**
     * Stop pulse animation
     * @param {HTMLElement} element - Element to stop pulsing
     */
    stopPulse(element) {
        if (!element) return;

        element.classList.remove('animate-pulse');
    },

    /**
     * Typewriter effect for text
     * @param {HTMLElement} element - Element containing text
     * @param {string} text - Text to display
     * @param {number} speed - Speed in ms per character
     * @param {Function} callback - Called when complete
     */
    typewriter(element, text, speed = 50, callback) {
        if (!element) return;

        let index = 0;
        element.textContent = '';

        const timer = setInterval(() => {
            if (index < text.length) {
                element.textContent += text.charAt(index);
                index++;
            } else {
                clearInterval(timer);
                if (callback) callback();
            }
        }, speed);
    },

    /**
     * Count up animation for numbers
     * @param {HTMLElement} element - Element to update
     * @param {number} start - Start value
     * @param {number} end - End value
     * @param {number} duration - Duration in ms
     */
    countUp(element, start, end, duration = 1000) {
        if (!element) return;

        const range = end - start;
        const startTime = Date.now();

        const timer = setInterval(() => {
            const elapsed = Date.now() - startTime;
            const progress = Math.min(elapsed / duration, 1);
            const current = Math.floor(start + (range * progress));

            element.textContent = current;

            if (progress >= 1) {
                clearInterval(timer);
            }
        }, 16); // ~60fps
    },

    /**
     * Apply reduced motion if preference is set
     * @returns {boolean} True if reduced motion is active
     */
    isReducedMotion() {
        return GameState.preferences.reduceMotion ||
               window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    },

    /**
     * Get animation duration (respects reduced motion)
     * @param {number} normalDuration - Normal duration in ms
     * @returns {number} Adjusted duration
     */
    getDuration(normalDuration) {
        return this.isReducedMotion() ? 0 : normalDuration;
    }
};

// Export for use in other modules
if (typeof module !== 'undefined' && module.exports) {
    module.exports = Animations;
}
