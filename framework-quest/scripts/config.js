/**
 * Framework Quest - Configuration
 * Game constants and settings
 */

const GameConfig = {
    // Game States
    SCREENS: {
        CAMERA_PERMISSION: 'CAMERA_PERMISSION',
        TITLE: 'TITLE',
        QUESTION: 'QUESTION',
        RESULT: 'RESULT'
    },

    // Input Modes
    INPUT_MODES: {
        CAMERA: 'CAMERA',
        KEYBOARD: 'KEYBOARD',
        TOUCH: 'TOUCH'
    },

    // Zones for head tracking / selection
    ZONES: {
        LEFT: 'LEFT',
        CENTER: 'CENTER',
        RIGHT: 'RIGHT'
    },

    // Hold duration for selections (ms)
    HOLD_DURATION: 1500,

    // Questions Configuration
    QUESTIONS: [
        {
            id: 'q1',
            level: '1-1',
            question: "WHAT'S YOUR QUEST TODAY?",
            left: {
                emoji: '✉️',
                label: 'QUICK MISSION',
                desc: 'Fast & focused tasks',
                value: 'quick'
            },
            right: {
                emoji: '📄',
                label: 'DETAILED QUEST',
                desc: 'Deep & comprehensive work',
                value: 'detailed'
            },
            answerKey: 'taskType'
        },
        {
            id: 'q2',
            level: '1-2',
            question: "HOW MUCH BACKSTORY NEEDED?",
            left: {
                emoji: '📚',
                label: 'EPIC LORE',
                desc: 'Lots of context & details',
                value: 'high'
            },
            right: {
                emoji: '⚡',
                label: 'QUICK START',
                desc: 'Minimal setup needed',
                value: 'low'
            },
            answerKey: 'contextLevel'
        },
        {
            id: 'q3',
            level: '1-3',
            question: "HOW PRECISE MUST IT BE?",
            left: {
                emoji: '🎯',
                label: 'EXACT SPECS',
                desc: 'Very specific requirements',
                value: 'high'
            },
            right: {
                emoji: '🌊',
                label: 'FLOW FREELY',
                desc: 'Flexible approach',
                value: 'low'
            },
            answerKey: 'specificityLevel'
        }
    ],

    // Framework Templates
    TEMPLATES: {
        BUILD: `Background: [Set the scene - what's the context, why does this matter, what's the broader situation?]

User: [Who are you? What's your role? Who is this for? Who's your audience?]

Instructions: [What exactly do you want AI to create? Be specific about the deliverable.]

Details:
- [Relevant detail 1]
- [Relevant detail 2]
- [Relevant detail 3]
- [Constraint or requirement 1]
- [Constraint or requirement 2]
- [Add more as needed]

Limits: [What should AI avoid? Length limits? Format requirements? Tone specifications?]`,

        CRISP: `Context: [Describe your situation - who you are, what you're working on, any relevant background]

Request: [What do you want AI to create or do?]

Instructions: [How should AI approach this? Any specific requirements, format, or style?]

Specifics:
- [Key detail 1]
- [Key detail 2]
- [Key detail 3]
- [Add more as needed]

Polish: [Any final adjustments - tone, length, what to emphasize or avoid]`
    },

    // Badge Names
    BADGE_NAMES: {
        BUILD: {
            default: 'BUILD BUILDER',
            highContext: 'CONTEXT MASTER',
            highSpecificity: 'DETAIL CRAFTER'
        },
        CRISP: {
            default: 'CRISP CREATOR',
            quickTask: 'SPEED RUNNER',
            lowSpecificity: 'FLOW MASTER'
        }
    },

    // Animation timings (ms)
    ANIMATIONS: {
        SCREEN_TRANSITION: 300,
        DOOR_OPEN: 500,
        CONFETTI_DURATION: 5000,
        STAT_BAR_FILL: 500
    },

    // LocalStorage Keys
    STORAGE_KEYS: {
        GAME_STATE: 'frameworkQuestState',
        PREFERENCES: 'frameworkQuestPreferences',
        HISTORY: 'frameworkQuestHistory'
    },

    // Audio Settings
    AUDIO: {
        MUSIC_DEFAULT_VOLUME: 0.8,
        SFX_DEFAULT_VOLUME: 1.0,
        MUSIC_ENABLED_DEFAULT: false,
        SFX_ENABLED_DEFAULT: true
    }
};

// Export for use in other modules
if (typeof module !== 'undefined' && module.exports) {
    module.exports = GameConfig;
}
