import { useHabits } from './hooks/useHabits';
import { HabitList } from './components/HabitList';
import { AddHabitForm } from './components/AddHabitForm';
import { getTodayDate } from './utils';

function App() {
  const { habits, addHabit, toggleHabit, deleteHabit } = useHabits();

  const today = new Date().toLocaleDateString('en-US', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  });

  return (
    <div className="app-container">
      <header className="app-header">
        <h1>Habit Tracker</h1>
        <p className="date-display">{today}</p>
      </header>

      <main>
        <AddHabitForm onAdd={addHabit} />
        <HabitList
          habits={habits}
          onToggle={toggleHabit}
          onDelete={deleteHabit}
        />
      </main>

      <style>{`
        .app-container {
          max-width: 800px;
          margin: 0 auto;
          padding: 2rem 1rem;
        }

        .app-header {
          text-align: center;
          margin-bottom: 2rem;
          color: white;
        }

        .app-header h1 {
          font-size: 2.5rem;
          margin-bottom: 0.5rem;
          background: linear-gradient(to right, #a78bfa, #2dd4bf);
          -webkit-background-clip: text;
          background-clip: text;
          color: transparent;
          font-weight: 800;
          letter-spacing: -1px;
        }

        .date-display {
          color: var(--text-muted);
          font-size: 1.1rem;
          font-weight: 500;
        }
      `}</style>
    </div>
  )
}

export default App
