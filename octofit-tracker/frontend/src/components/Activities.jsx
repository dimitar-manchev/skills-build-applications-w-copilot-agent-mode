import { useEffect, useState } from 'react';
import { buildApiUrl } from '../utils/api';

export default function Activities() {
  const [activities, setActivities] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const codespaceApiUrl = `https://${import.meta.env.VITE_CODESPACE_NAME || 'your-codespace'}-8000.app.github.dev/api/activities`;

  useEffect(() => {
    async function loadActivities() {
      try {
        const response = await fetch(buildApiUrl('activities') || codespaceApiUrl);
        const payload = await response.json();
        const items = Array.isArray(payload) ? payload : payload.items || [];
        setActivities(items);
      } catch (err) {
        setError(err.message || 'Unable to load activities.');
      } finally {
        setLoading(false);
      }
    }

    loadActivities();
  }, []);

  if (loading) return <div className="alert alert-secondary">Loading activities…</div>;
  if (error) return <div className="alert alert-danger">{error}</div>;

  return (
    <div className="card shadow-sm">
      <div className="card-body">
        <h2 className="h4">Activities</h2>
        <ul className="list-group">
          {activities.map((activity) => (
            <li key={activity._id || activity.id || `${activity.type}-${activity.date}`} className="list-group-item">
              <strong>{activity.type}</strong> — {activity.duration} min
              <div className="text-muted small">{activity.calories} calories • {activity.date}</div>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
