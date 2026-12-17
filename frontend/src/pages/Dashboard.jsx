import { useEffect, useState } from 'react';
import { api } from '../services/api';

export default function Dashboard({ onLogout }) {
  const [stats, setStats] = useState(null);
  const [error, setError] = useState('');
  useEffect(() => {
    api('/leads/stats').then(setStats)
      .catch(e => (e.status === 401 ? onLogout() : setError(e.message)));
  }, [onLogout]);

  if (!stats) return <main><p role="alert">{error || 'Loading...'}</p></main>;
  const count = s => stats.byStatus.find(r => r.status === s)?.count || 0;
  const cards = [
    ['Total', stats.total, 'All enquiries'],
    ['New', count('New'), 'Not contacted yet'],
    ['Contacted', count('Contacted'), 'In conversation'],
    ['Converted', count('Converted'), 'Became customers'],
  ];
  return (
    <main>
      <h1>Dashboard</h1>
      <div className="cards">
        {cards.map(([label, value, help]) => (
          <div key={label} className={'card ' + label}>
            <h2>{label}</h2>
            <b>{value}</b>
            <p>{help}</p>
          </div>
        ))}
      </div>

      <h2>Where leads came from</h2>
      {stats.total === 0 && <p>No leads yet.</p>}
      {stats.bySource.map(r => (
        <div key={r.source} className="bar">
          <span>{r.source}</span>
          <div><i style={{ width: `${(r.count / stats.total) * 100}%` }} /></div>
          <span>{r.count}</span>
        </div>
      ))}
    </main>
  );
}
