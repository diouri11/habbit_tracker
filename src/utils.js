export const getTodayDate = () => {
    const date = new Date();
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const day = String(date.getDate()).padStart(2, '0');
    return `${year}-${month}-${day}`;
};

export const calculateStreak = (completedDates) => {
    // Simple streak calculation: count consecutive days backwards from yesterday/today
    // This is a simplified version for MVP
    if (!completedDates || completedDates.length === 0) return 0;

    const sorted = [...completedDates].sort((a, b) => new Date(b) - new Date(a));
    const today = getTodayDate();
    const yesterday = new Date(Date.now() - 86400000).toISOString().split('T')[0];

    let currentStreak = 0;
    let checkDate = new Date();

    // Check if today is completed, if so start from today, else start from yesterday to see if streak is alive
    // Actually, standard streak logic:
    // If today is completed: streak includes today.
    // If today is NOT completed: check if yesterday was completed to keep streak alive?
    // Usually "Current Streak" implies consecutive days up to now.

    // Let's count consecutive days present in the array
    // For precise calculation we need to iterate days backwards

    // MVP simplified: just count existing entries? No, that's "Total Check-ins".
    // Let's try a robust basic one.

    // Convert all to set for easy lookup
    const datesSet = new Set(completedDates);
    let streak = 0;
    let d = new Date();

    // Check today
    if (datesSet.has(formatDate(d))) {
        streak++;
    }

    // Go back
    while (true) {
        d.setDate(d.getDate() - 1);
        if (datesSet.has(formatDate(d))) {
            streak++;
        } else {
            break;
        }
    }

    return streak;
};

function formatDate(date) {
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const day = String(date.getDate()).padStart(2, '0');
    return `${year}-${month}-${day}`;
}
