/**
 * Get the current day based on the calendar start date (Dec 1, 2025)
 * All times are calculated in ET (UTC-5)
 */
export const getCurrentDay = () => {
  const startDate = new Date('2025-12-01T00:00:00-05:00'); // Dec 1, 12 AM ET
  const now = new Date();
  const daysPassed = Math.floor((now - startDate) / (1000 * 60 * 60 * 24));
  return Math.min(Math.max(daysPassed + 1, 1), 15); // Clamp between 1-15
};

/**
 * Check if a specific day is unlocked
 * A day is unlocked if:
 * 1. It's the current day or earlier
 * 2. OR it's been completed (for revisiting)
 */
export const isDayUnlocked = (dayNumber, completedDays = [], demoMode = false) => {
  if (demoMode) return true;

  const currentDay = getCurrentDay();
  return dayNumber <= currentDay || completedDays.includes(dayNumber);
};

/**
 * Get completed days from localStorage
 */
export const getCompletedDays = () => {
  try {
    const completed = localStorage.getItem('completedDays');
    return completed ? JSON.parse(completed) : [];
  } catch (error) {
    console.error('Error reading completed days:', error);
    return [];
  }
};

/**
 * Mark a day as complete in localStorage
 */
export const markDayComplete = (dayNumber) => {
  try {
    const completed = getCompletedDays();
    if (!completed.includes(dayNumber)) {
      completed.push(dayNumber);
      localStorage.setItem('completedDays', JSON.stringify(completed));
    }
    return completed;
  } catch (error) {
    console.error('Error marking day complete:', error);
    return getCompletedDays();
  }
};

/**
 * Get completion count
 */
export const getCompletionCount = () => {
  return getCompletedDays().length;
};

/**
 * Check if demo mode is active (via URL parameter)
 */
export const isDemoMode = () => {
  const urlParams = new URLSearchParams(window.location.search);
  return urlParams.get('demo') === 'true';
};

/**
 * Get the status of a day (locked, current, completed)
 */
export const getDayStatus = (dayNumber, completedDays = [], demoMode = false) => {
  if (completedDays.includes(dayNumber)) {
    return 'completed';
  }

  const currentDay = getCurrentDay();
  if (demoMode) {
    return dayNumber === 5 ? 'current' : 'unlocked'; // Show day 5 as current in demo
  }

  if (dayNumber === currentDay) {
    return 'current';
  }

  if (dayNumber < currentDay) {
    return 'unlocked';
  }

  return 'locked';
};
