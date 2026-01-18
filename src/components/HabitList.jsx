import React from 'react';
import { HabitItem } from './HabitItem';

export function HabitList({ habits, onToggle, onDelete }) {
    if (habits.length === 0) {
        return (
            <div className="empty-state">
                <p>No habits tracked yet. Start your journey today!</p>
                <span style={{ fontSize: '3rem', display: 'block', marginTop: '1rem' }}>🌱</span>
                <style>{`
          .empty-state {
            text-align: center;
            color: var(--text-muted);
            padding: 3rem;
            background: var(--glass-bg);
            border-radius: var(--radius-lg);
            border: 1px dashed var(--glass-border);
          }
        `}</style>
            </div>
        );
    }

    return (
        <div className="habit-list">
            {habits.map(habit => (
                <HabitItem
                    key={habit.id}
                    habit={habit}
                    onToggle={onToggle}
                    onDelete={onDelete}
                />
            ))}
            <style>{`
        .habit-list {
          display: flex;
          flex-direction: column;
          gap: 0.5rem;
          width: 100%;
          max-width: 600px;
          margin: 0 auto;
        }
      `}</style>
        </div>
    );
}
