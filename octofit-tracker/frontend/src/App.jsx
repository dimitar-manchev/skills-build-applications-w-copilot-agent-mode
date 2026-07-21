import { BrowserRouter, NavLink, Route, Routes } from 'react-router-dom';
import 'bootstrap/dist/css/bootstrap.min.css';
import './App.css';
import Activities from './components/Activities';
import Leaderboard from './components/Leaderboard';
import Teams from './components/Teams';
import Users from './components/Users';
import Workouts from './components/Workouts';

function Home() {
  return (
    <div className="container py-4">
      <div className="card shadow-sm mb-4">
        <div className="card-body">
          <h1 className="display-6">OctoFit Tracker</h1>
          <p className="lead">A modern multi-tier fitness tracking experience.</p>
          <p className="text-muted">
            Configure <code>VITE_CODESPACE_NAME</code> in <code>.env.local</code> to use a Codespaces API URL. If it is unset, the app falls back to localhost.
          </p>
        </div>
      </div>
      <div className="row g-3">
        <div className="col-md-6"><Users /></div>
        <div className="col-md-6"><Teams /></div>
        <div className="col-md-6"><Activities /></div>
        <div className="col-md-6"><Workouts /></div>
        <div className="col-12"><Leaderboard /></div>
      </div>
    </div>
  );
}

function AppShell() {
  return (
    <BrowserRouter>
      <nav className="navbar navbar-expand-lg navbar-dark bg-dark">
        <div className="container">
          <NavLink className="navbar-brand" to="/">OctoFit</NavLink>
          <div className="navbar-nav ms-auto">
            <NavLink className="nav-link" to="/users">Users</NavLink>
            <NavLink className="nav-link" to="/teams">Teams</NavLink>
            <NavLink className="nav-link" to="/activities">Activities</NavLink>
            <NavLink className="nav-link" to="/leaderboard">Leaderboard</NavLink>
            <NavLink className="nav-link" to="/workouts">Workouts</NavLink>
          </div>
        </div>
      </nav>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/users" element={<Users />} />
        <Route path="/teams" element={<Teams />} />
        <Route path="/activities" element={<Activities />} />
        <Route path="/leaderboard" element={<Leaderboard />} />
        <Route path="/workouts" element={<Workouts />} />
      </Routes>
    </BrowserRouter>
  );
}

export default function App() {
  return <AppShell />;
}
