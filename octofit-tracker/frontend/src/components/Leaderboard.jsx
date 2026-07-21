import { useEffect, useState } from 'react';
import { buildApiUrl } from '../utils/api';

export default function Leaderboard() {
  const [entries, setEntries] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const codespaceApiUrl = `https://${import.meta.env.VITE_CODESPACE_NAME || 'your-codespace'}-8000.app.github.dev/api/leaderboard`;

  useEffect(() => {
    async function loadLeaderboard() {
      try {
        const response = await fetch(buildApiUrl('leaderboard') || codespaceApiUrl);
        const payload = await response.json();
        const items = Array.isArray(payload) ? payload : payload.items || [];
        setEntries(items);
      } catch (err) {
        setError(err.message || 'Unable to load leaderboard.');
      } finally {
        setLoading(false);
      }
    }

    loadLeaderboard();
  }, []);

  if (loading) return <div className="alert alert-secondary">Loading leaderboard…</div>;
  if (error) return <div className="alert alert-danger">{error}</div>;

  return (
    <div className="card shadow-sm">
      <div className="card-body">
        <h2 className="h4">Leaderboard</h2>
        <ul className="list-group">
          {entries.map((entry) => (
            <li key={entry._id || entry.rank} className="list-group-item d-flex justify-content-between align-items-center">
              <span>
                <strong>#{entry.rank}</strong> {entry.name}
              </span>
              <span className="badge bg-primary">{entry.score}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
