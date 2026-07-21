import { useEffect, useState } from 'react';
import { buildApiUrl } from '../utils/api';

export default function Workouts() {
  const [workouts, setWorkouts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const codespaceApiUrl = `https://${import.meta.env.VITE_CODESPACE_NAME || 'your-codespace'}-8000.app.github.dev/api/workouts`;

  useEffect(() => {
    async function loadWorkouts() {
      try {
        const response = await fetch(buildApiUrl('workouts') || codespaceApiUrl);
        const payload = await response.json();
        const items = Array.isArray(payload) ? payload : payload.items || [];
        setWorkouts(items);
      } catch (err) {
        setError(err.message || 'Unable to load workouts.');
      } finally {
        setLoading(false);
      }
    }

    loadWorkouts();
  }, []);

  if (loading) return <div className="alert alert-secondary">Loading workouts…</div>;
  if (error) return <div className="alert alert-danger">{error}</div>;

  return (
    <div className="card shadow-sm">
      <div className="card-body">
        <h2 className="h4">Workouts</h2>
        <ul className="list-group">
          {workouts.map((workout) => (
            <li key={workout._id || workout.id || workout.title} className="list-group-item">
              <strong>{workout.title}</strong> — {workout.difficulty}
              <div className="text-muted small">{workout.duration} min • {workout.focus}</div>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
