import { useEffect, useState } from 'react';
import { buildApiUrl } from '../utils/api';

export default function Teams() {
  const [teams, setTeams] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const codespaceApiUrl = `https://${import.meta.env.VITE_CODESPACE_NAME || 'your-codespace'}-8000.app.github.dev/api/teams`;

  useEffect(() => {
    async function loadTeams() {
      try {
        const response = await fetch(buildApiUrl('teams') || codespaceApiUrl);
        const payload = await response.json();
        const items = Array.isArray(payload) ? payload : payload.items || [];
        setTeams(items);
      } catch (err) {
        setError(err.message || 'Unable to load teams.');
      } finally {
        setLoading(false);
      }
    }

    loadTeams();
  }, []);

  if (loading) return <div className="alert alert-secondary">Loading teams…</div>;
  if (error) return <div className="alert alert-danger">{error}</div>;

  return (
    <div className="card shadow-sm">
      <div className="card-body">
        <h2 className="h4">Teams</h2>
        <ul className="list-group">
          {teams.map((team) => (
            <li key={team._id || team.id || team.name} className="list-group-item">
              <strong>{team.name}</strong> — {team.focus}
              <div className="text-muted small">{team.members} members • Captain {team.captain}</div>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
