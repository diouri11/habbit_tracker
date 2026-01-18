import { useState, useEffect } from 'react';

/**
 * @typedef {Object} Habit
 * @property {string} id
 * @property {string} name
 * @property {string[]} completedDates - ISO date strings YYYY-MM-DD
 * @property {string} color
 * @property {string} createdAt
 */

const STORAGE_KEY = 'premium-habits-data';

export function useHabits() {
    const [habits, setHabits] = useState(() => {
        try {
            const stored = localStorage.getItem(STORAGE_KEY);
            return stored ? JSON.parse(stored) : [];
        } catch (e) {
            console.error("Failed to load habits", e);
            return [];
        }
    });

    useEffect(() => {
        try {
            localStorage.setItem(STORAGE_KEY, JSON.stringify(habits));
        } catch (e) {
            console.error("Failed to save habits", e);
        }
    }, [habits]);

    const addHabit = (name, color = 'var(--primary)') => {
        const newHabit = {
            id: crypto.randomUUID(),
            name,
            completedDates: [],
            color,
            createdAt: new Date().toISOString()
        };
        setHabits(prev => [newHabit, ...prev]);
    };

    const toggleHabit = (id, dateStr) => {
        setHabits(prev => prev.map(habit => {
            if (habit.id !== id) return habit;

            const isCompleted = habit.completedDates.includes(dateStr);
            let newDates;
            if (isCompleted) {
                newDates = habit.completedDates.filter(d => d !== dateStr);
            } else {
                newDates = [...habit.completedDates, dateStr];
            }
            return { ...habit, completedDates: newDates };
        }));
    };

    const deleteHabit = (id) => {
        setHabits(prev => prev.filter(h => h.id !== id));
    };

    return { habits, addHabit, toggleHabit, deleteHabit };
}
