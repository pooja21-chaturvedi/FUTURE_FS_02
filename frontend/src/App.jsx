import { useCallback, useState } from 'react';
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import Leads from './pages/Leads';
import LeadDetails from './pages/LeadDetails';
import Contact from './pages/Contact';

export default function App() {
  const [loggedIn, setLoggedIn] = useState(true);
  const [view, setView] = useState('dashboard');
  const [openId, setOpenId] = useState(null);
  const logout = useCallback(() => { setLoggedIn(false); setOpenId(null); }, []);

  if (window.location.hash === '#contact') return <Contact />;
  if (!loggedIn) return <Login onLogin={() => setLoggedIn(true)} />;
  if (openId) return <LeadDetails id={openId} onBack={() => setOpenId(null)} />;
  return (
    <>
      <nav>
        <button onClick={() => setView('dashboard')}>Dashboard</button>
        <button onClick={() => setView('leads')}>Leads</button>
      </nav>
      {view === 'dashboard'
        ? <Dashboard onLogout={logout} />
        : <Leads onLogout={logout} onOpen={setOpenId} />}
    </>
  );
}
