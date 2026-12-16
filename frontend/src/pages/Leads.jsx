import { useCallback, useEffect, useState } from 'react';
import { api } from '../services/api';

const STATUSES = ['New', 'Contacted', 'Converted'];

export default function Leads({ onLogout, onOpen }) {
  const [data, setData] = useState({ leads: [], pages: 0 });
  const [search, setSearch] = useState('');
  const [status, setStatus] = useState('');
  const [page, setPage] = useState(1);
  const [error, setError] = useState('');

  const load = useCallback(() =>
    api('/leads?' + new URLSearchParams({ search, status, page }))
      .then(setData)
      .catch(e => (e.status === 401 ? onLogout() : setError(e.message))),
  [search, status, page, onLogout]);
  useEffect(() => { load(); }, [load]);

  async function run(action) {
    try { setError(''); await action(); await load(); }
    catch (e) { setError(e.message); }
  }
  function add(e) {
    e.preventDefault();
    const form = e.target;
    run(async () => {
      await api('/leads', 'POST', Object.fromEntries(new FormData(form)));
      form.reset();
    });
  }

  return (
    <main>
      <header>
        <h1>Lead desk</h1>
        <button onClick={() => api('/auth/logout', 'POST').then(onLogout)}>Log out</button>
      </header>

      <form className="row" onSubmit={add}>
        <input name="name" placeholder="Name" required />
        <input name="email" type="email" placeholder="Email" required />
        <input name="phone" placeholder="Phone" />
        <input name="source" placeholder="Source" />
        <button>Add lead</button>
      </form>

      <div className="row">
        <input placeholder="Search name or email" value={search}
          onChange={e => { setSearch(e.target.value); setPage(1); }} />
        <select aria-label="Filter by status" value={status}
          onChange={e => { setStatus(e.target.value); setPage(1); }}>
          <option value="">All statuses</option>
          {STATUSES.map(s => <option key={s}>{s}</option>)}
        </select>
      </div>
      <p role="alert">{error}</p>

      <div className="table">
        <table>
          <thead><tr><th>Name</th><th>Email</th><th>Source</th><th>Status</th><th>Actions</th></tr></thead>
          <tbody>
            {data.leads.map(l => (
              <tr key={l.id}>
                <td><button onClick={() => onOpen(l.id)}>{l.name}</button></td><td>{l.email}</td><td>{l.source}</td>
                <td>
                  <select className={l.status} aria-label={'Status of ' + l.name} value={l.status}
                    onChange={e => run(() => api('/leads/' + l.id, 'PUT', { ...l, status: e.target.value }))}>
                    {STATUSES.map(s => <option key={s}>{s}</option>)}
                  </select>
                </td>
                <td><button onClick={() => window.confirm(`Delete ${l.name}?`) && run(() => api('/leads/' + l.id, 'DELETE'))}>Delete</button></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {data.leads.length === 0 && <p>No leads found. Add one above or change your search.</p>}

      <div className="row">
        <button disabled={page <= 1} onClick={() => setPage(page - 1)}>Previous</button>
        <button disabled={page >= data.pages} onClick={() => setPage(page + 1)}>Next</button>
      </div>
    </main>
  );
}
