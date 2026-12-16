import { useCallback, useState } from 'react';
import Login from './pages/Login';
import Leads from './pages/Leads';
import LeadDetails from './pages/LeadDetails';

export default function App() {
  const [loggedIn, setLoggedIn] = useState(true);
  const [openId, setOpenId] = useState(null);
  const logout = useCallback(() => { setLoggedIn(false); setOpenId(null); }, []);

  if (!loggedIn) return <Login onLogin={() => setLoggedIn(true)} />;
  if (openId) return <LeadDetails id={openId} onBack={() => setOpenId(null)} />;
  return <Leads onLogout={logout} onOpen={setOpenId} />;
}
