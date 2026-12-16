import { useEffect, useState } from 'react';
import { api } from '../services/api';

function Chart({ title, rows, total }) {
  return (
    <section>
      <h2>{title}</h2>
      {rows.map(([label, count]) => (
        <div key={label} className="bar">
          <span>{label}: {count}</span>
          <div style={{ width: `${total ? (count / total) * 100 : 0}%` }} />
        </div>
      ))}
    </section>
  );
}

export default function Dashboard({ onLogout }) {
  const [stats, setStats] = useState(null);
  const [error, setError] = useState('');
  useEffect(() => {
    api('/leads/stats').then(setStats)
      .catch(e => (e.status === 401 ? onLogout() : setError(e.message)));
  }, [onLogout]);

  if (!stats) return <main><p role="alert">{error || 'Loading...'}</p></main>;
  const byStatus = ['New', 'Contacted', 'Converted'].map(s =>
    [s, stats.byStatus.find(r => r.status === s)?.count || 0]);
  return (
    <main>
      <h1>Total leads: {stats.total}</h1>
      <Chart title="By status" rows={byStatus} total={stats.total} />
      <Chart title="By source" rows={stats.bySource.map(r => [r.source, r.count])} total={stats.total} />
    </main>
  );
}
