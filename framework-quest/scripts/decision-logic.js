/**
 * Framework Quest - Decision Logic
 * Determines which framework to recommend based on answers
 */

const DecisionEngine = {
    /**
     * Scoring weights for each answer
     * Positive scores favor BUILD, negative scores favor CRISP
     */
    weights: {
        taskType: {
            quick: -3,
            detailed: 3
        },
        contextLevel: {
            high: 3,
            low: -3
        },
        specificityLevel: {
            high: 2,
            low: -1
        }
    },

    /**
     * Calculate framework recommendation
     * @param {Object} answers - User's answers
     * @returns {Object} Result with framework, confidence, scores
     */
    calculate(answers) {
        let score = 0;

        // Calculate weighted score
        score += this.weights.taskType[answers.taskType] || 0;
        score += this.weights.contextLevel[answers.contextLevel] || 0;
        score += this.weights.specificityLevel[answers.specificityLevel] || 0;

        // Determine framework
        const framework = score > 0 ? 'BUILD' : 'CRISP';
        const confidence = this.getConfidenceLevel(Math.abs(score));
        const isTie = score === 0;

        return {
            framework: isTie ? 'BUILD' : framework, // Default to BUILD on tie
            confidence,
            scores: {
                build: Math.max(0, score),
                crisp: Math.max(0, -score)
            },
            rawScore: score,
            isTie
        };
    },

    /**
     * Get confidence level based on score magnitude
     * @param {number} absScore - Absolute value of score
     * @returns {string} Confidence level
     */
    getConfidenceLevel(absScore) {
        if (absScore >= 7) return 'high';
        if (absScore >= 4) return 'medium';
        return 'low';
    },

    /**
     * Get explanation text for the recommendation
     * @param {Object} answers - User's answers
     * @param {Object} result - Calculation result
     * @returns {string} Explanation text
     */
    getExplanation(answers, result) {
        const { framework, isTie } = result;

        // BUILD explanations
        if (framework === 'BUILD') {
            if (isTie) {
                return "This was close! Either framework could work, but BUILD gives you more control with structured context. You can always simplify to CRISP if you don't need all the sections.";
            }

            if (answers.contextLevel === 'high' && answers.specificityLevel === 'high') {
                return "Your quest needs detailed backstory and specific requirements. BUILD helps you give the AI all the context and constraints it needs to create exactly what you want.";
            }

            if (answers.taskType === 'detailed') {
                return "Epic quests benefit from BUILD's structured approach. You can provide comprehensive background, define your audience, and set clear constraints.";
            }

            if (answers.contextLevel === 'high') {
                return "Since the AI needs lots of lore to understand your quest, BUILD's Background and User sections help you provide that context systematically.";
            }

            return "Your quest benefits from BUILD's comprehensive structure. It helps you organize your context, instructions, and requirements clearly.";
        }

        // CRISP explanations
        if (answers.taskType === 'quick' && answers.contextLevel === 'low') {
            return "Your quest is straightforward and doesn't need extensive backstory. CRISP keeps things simple and focused, perfect for quick missions.";
        }

        if (answers.specificityLevel === 'low') {
            return "Since you have flexibility in the output, CRISP gives you just enough structure without overcomplicating your quest.";
        }

        return "Your quest is focused enough that CRISP's streamlined approach works perfectly. It's quick to use and gets you great results.";
    },

    /**
     * Get badge name based on framework and answers
     * @param {string} framework - Framework chosen
     * @param {Object} answers - User's answers
     * @returns {string} Badge name
     */
    getBadgeName(framework, answers) {
        if (framework === 'BUILD') {
            if (answers.contextLevel === 'high') {
                return GameConfig.BADGE_NAMES.BUILD.highContext;
            }
            if (answers.specificityLevel === 'high') {
                return GameConfig.BADGE_NAMES.BUILD.highSpecificity;
            }
            return GameConfig.BADGE_NAMES.BUILD.default;
        } else {
            if (answers.taskType === 'quick') {
                return GameConfig.BADGE_NAMES.CRISP.quickTask;
            }
            if (answers.specificityLevel === 'low') {
                return GameConfig.BADGE_NAMES.CRISP.lowSpecificity;
            }
            return GameConfig.BADGE_NAMES.CRISP.default;
        }
    },

    /**
     * Get weapon type for visual display
     * @param {string} framework - Framework chosen
     * @returns {string} Weapon type (hammer or lightning)
     */
    getWeaponType(framework) {
        return framework === 'BUILD' ? 'hammer' : 'lightning';
    },

    /**
     * Calculate stats for display (percentage values)
     * @param {Object} answers - User's answers
     * @returns {Object} Stats object with percentages
     */
    calculateStats(answers) {
        // Context Power: Based on contextLevel
        const contextPower = answers.contextLevel === 'high' ? 80 :
                            answers.contextLevel === 'low' ? 20 : 50;

        // Precision: Based on specificityLevel
        const precision = answers.specificityLevel === 'high' ? 90 :
                         answers.specificityLevel === 'low' ? 30 : 60;

        return {
            contextPower,
            precision
        };
    },

    /**
     * Get match strength (star rating 1-3)
     * @param {string} confidence - Confidence level
     * @returns {number} Number of stars (1-3)
     */
    getMatchStars(confidence) {
        if (confidence === 'high') return 3;
        if (confidence === 'medium') return 2;
        return 1;
    },

    /**
     * Get social proof percentage (simulated for now)
     * @param {string} framework - Framework chosen
     * @param {Object} answers - User's answers
     * @returns {number} Percentage of users with same path who chose this framework
     */
    getSocialProof(framework, answers) {
        // Simulated social proof based on decision logic
        // In production, this would come from analytics
        const score = (this.weights.taskType[answers.taskType] || 0) +
                     (this.weights.contextLevel[answers.contextLevel] || 0) +
                     (this.weights.specificityLevel[answers.specificityLevel] || 0);

        const confidence = this.getConfidenceLevel(Math.abs(score));

        if (confidence === 'high') return Math.floor(85 + Math.random() * 10);
        if (confidence === 'medium') return Math.floor(70 + Math.random() * 15);
        return Math.floor(55 + Math.random() * 15);
    }
};

// Export for use in other modules
if (typeof module !== 'undefined' && module.exports) {
    module.exports = DecisionEngine;
}
