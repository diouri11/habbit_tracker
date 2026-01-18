import React, { useState } from 'react';

const COLORS = [
    '#8b5cf6', // Violet
    '#10b981', // Emerald
    '#f43f5e', // Rose
    '#3b82f6', // Blue
    '#f59e0b', // Amber
];

export function AddHabitForm({ onAdd }) {
    const [name, setName] = useState('');
    const [color, setColor] = useState(COLORS[0]);

    const handleSubmit = (e) => {
        e.preventDefault();
        if (!name.trim()) return;
        onAdd(name, color);
        setName('');
        // Keep last color or reset? Let's keep it.
    };

    return (
        <form className="add-habit-form" onSubmit={handleSubmit}>
            <input
                type="text"
                placeholder="Enter a new habit..."
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="habit-input"
            />

            <div className="color-picker">
                {COLORS.map(c => (
                    <button
                        key={c}
                        type="button"
                        className={`color-btn ${color === c ? 'selected' : ''}`}
                        style={{ backgroundColor: c }}
                        onClick={() => setColor(c)}
                        aria-label={`Select color ${c}`}
                    />
                ))}
            </div>

            <button type="submit" className="add-btn" disabled={!name.trim()}>
                Add Habit
            </button>

            <style>{`
        .add-habit-form {
          background: var(--glass-bg);
          backdrop-filter: var(--backdrop-blur);
          border: 1px solid var(--glass-border);
          padding: 1.5rem;
          border-radius: var(--radius-lg);
          margin-bottom: 2rem;
          display: flex;
          flex-direction: column;
          gap: 1rem;
          max-width: 600px;
          margin-left: auto;
          margin-right: auto;
          box-shadow: var(--glass-shadow);
        }

        .habit-input {
          width: 100%;
          background: rgba(0, 0, 0, 0.2);
          border: 1px solid var(--glass-border);
          padding: 1rem;
          border-radius: var(--radius-md);
          color: white;
          font-size: 1rem;
          outline: none;
          transition: border-color 0.2s;
        }

        .habit-input:focus {
          border-color: var(--primary);
        }

        .color-picker {
          display: flex;
          gap: 0.5rem;
          justify-content: center;
        }

        .color-btn {
          width: 32px;
          height: 32px;
          border-radius: 50%;
          border: 2px solid transparent;
          transition: transform 0.2s;
        }

        .color-btn:hover {
          transform: scale(1.1);
        }

        .color-btn.selected {
          border-color: white;
          box-shadow: 0 0 10px rgba(255,255,255,0.3);
          transform: scale(1.15);
        }

        .add-btn {
          background: var(--primary);
          color: white;
          padding: 1rem;
          border-radius: var(--radius-md);
          font-weight: 600;
          text-transform: uppercase;
          letter-spacing: 0.5px;
          transition: background 0.2s, transform 0.1s;
        }

        .add-btn:hover:not(:disabled) {
          background: #7c3aed; /* Darker violet */
          transform: translateY(-1px);
        }

        .add-btn:active:not(:disabled) {
          transform: translateY(1px);
        }
        
        .add-btn:disabled {
          opacity: 0.5;
          cursor: not-allowed;
        }
      `}</style>
        </form>
    );
}
