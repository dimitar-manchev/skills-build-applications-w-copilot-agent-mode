import { useEffect, useState } from 'react';
import { buildApiUrl } from '../utils/api';

export default function Users() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const codespaceApiUrl = `https://${import.meta.env.VITE_CODESPACE_NAME || 'your-codespace'}-8000.app.github.dev/api/users`;

  useEffect(() => {
    async function loadUsers() {
      try {
        const response = await fetch(buildApiUrl('users') || codespaceApiUrl);
        const payload = await response.json();
        const items = Array.isArray(payload) ? payload : payload.items || [];
        setUsers(items);
      } catch (err) {
        setError(err.message || 'Unable to load users.');
      } finally {
        setLoading(false);
      }
    }

    loadUsers();
  }, []);

  if (loading) return <div className="alert alert-secondary">Loading users…</div>;
  if (error) return <div className="alert alert-danger">{error}</div>;

  return (
    <div className="card shadow-sm">
      <div className="card-body">
        <h2 className="h4">Users</h2>
        <ul className="list-group">
          {users.map((user) => (
            <li key={user._id || user.id || `${user.name}-${user.email}`} className="list-group-item">
              <strong>{user.name}</strong> — {user.fitnessGoal}
              <div className="text-muted small">{user.email}</div>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
