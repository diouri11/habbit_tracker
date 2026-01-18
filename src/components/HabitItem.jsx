import React from 'react';
import { calculateStreak, getTodayDate } from '../utils';

export function HabitItem({ habit, onToggle, onDelete }) {
    const today = getTodayDate();
    const isCompletedToday = habit.completedDates.includes(today);
    const streak = calculateStreak(habit.completedDates);

    return (
        <div className="habit-item" style={{ '--habit-color': habit.color }}>
            <div className="habit-content">
                <label className="checkbox-container">
                    <input
                        type="checkbox"
                        checked={isCompletedToday}
                        onChange={() => onToggle(habit.id, today)}
                    />
                    <span className="checkmark"></span>
                </label>

                <div className="habit-info">
                    <h3>{habit.name}</h3>
                    <div className="streak-badge">
                        <span role="img" aria-label="fire">🔥</span> {streak} day streak
                    </div>
                </div>
            </div>

            <button className="delete-btn" onClick={() => onDelete(habit.id)} title="Delete Habit">
                &times;
            </button>

            <style>{`
        .habit-item {
          background: var(--glass-bg);
          border: 1px solid var(--glass-border);
          box-shadow: var(--glass-shadow);
          backdrop-filter: var(--backdrop-blur);
          border-radius: var(--radius-lg);
          padding: 1rem;
          display: flex;
          justify-content: space-between;
          align-items: center;
          transition: transform 0.2s, box-shadow 0.2s;
          margin-bottom: 1rem;
          position: relative;
          overflow: hidden;
        }

        .habit-item:hover {
          transform: translateY(-2px);
          box-shadow: 0 12px 40px 0 rgba(0, 0, 0, 0.45);
          border-color: rgba(255, 255, 255, 0.2);
        }

        /* Tiny color indicator line on left */
        .habit-item::before {
          content: '';
          position: absolute;
          left: 0;
          top: 0;
          bottom: 0;
          width: 4px;
          background-color: var(--habit-color);
        }

        .habit-content {
          display: flex;
          align-items: center;
          gap: 1rem;
        }

        .habit-info h3 {
          margin: 0;
          font-size: 1.1rem;
          font-weight: 600;
          color: var(--text-main);
        }

        .streak-badge {
          font-size: 0.85rem;
          color: var(--text-muted);
          margin-top: 0.25rem;
          display: flex;
          align-items: center;
          gap: 4px;
        }

        /* Premium Checkbox */
        .checkbox-container {
          position: relative;
          cursor: pointer;
          user-select: none;
          width: 24px;
          height: 24px;
        }

        .checkbox-container input {
          opacity: 0;
          cursor: pointer;
          height: 0;
          width: 0;
        }

        .checkmark {
          position: absolute;
          top: 0;
          left: 0;
          height: 24px;
          width: 24px;
          background-color: rgba(255, 255, 255, 0.1);
          border-radius: 8px;
          transition: all 0.2s ease;
          border: 2px solid rgba(255,255,255,0.2);
        }

        .checkbox-container:hover input ~ .checkmark {
          background-color: rgba(255, 255, 255, 0.2);
        }

        .checkbox-container input:checked ~ .checkmark {
          background-color: var(--habit-color);
          border-color: var(--habit-color);
          box-shadow: 0 0 10px var(--habit-color);
        }

        .checkmark:after {
          content: "";
          position: absolute;
          display: none;
        }

        .checkbox-container input:checked ~ .checkmark:after {
          display: block;
        }

        /* Check mark icon */
        .checkbox-container .checkmark:after {
          left: 7px;
          top: 3px;
          width: 6px;
          height: 12px;
          border: solid white;
          border-width: 0 3px 3px 0;
          transform: rotate(45deg);
        }

        .delete-btn {
          background: transparent;
          color: var(--text-muted);
          font-size: 1.5rem;
          line-height: 1;
          opacity: 0;
          transition: all 0.2s;
          padding: 0 0.5rem;
        }

        .habit-item:hover .delete-btn {
          opacity: 1;
        }

        .delete-btn:hover {
          color: var(--danger);
          transform: scale(1.1);
        }
      `}</style>
        </div>
    );
}
