import { useCallback, useEffect, useState } from 'react';
import { api } from '../services/api';

import EditLead from './EditLead';
const when = d => new Date(d).toLocaleString();

export default function LeadDetails({ id, onBack }) {
  const [lead, setLead] = useState(null);
  const [notes, setNotes] = useState([]);
  const [error, setError] = useState('');

  const load = useCallback(async () => {
    try {
      setLead(await api('/leads/' + id));
      setNotes(await api(`/leads/${id}/notes`));
    } catch (e) { setError(e.message); }
  }, [id]);
  useEffect(() => { load(); }, [load]);

  async function addNote(e) {
    e.preventDefault();
    const form = e.target;
    const { note, date } = Object.fromEntries(new FormData(form));
    try {
      await api(`/leads/${id}/notes`, 'POST', { note, follow_up_date: date ? new Date(date).toISOString() : null });
      form.reset();
      setError('');
      load();
    } catch (err) { setError(err.message); }
  }

  return (
    <main>
      <button onClick={onBack}>Back to leads</button>
      <p role="alert">{error}</p>
      {lead && <>
        <h1>{lead.name}</h1>
        <p>Email: {lead.email}</p>
        <p>Phone: {lead.phone || 'Not given'}</p>
        <p>Source: {lead.source}</p>
        <p>Status: {lead.status}</p>
        <p>Message: {lead.message || 'None'}</p>
        <p>Created: {when(lead.created_at)}</p>

        <EditLead lead={lead} onSaved={load} />
        <h2>Notes and follow-ups</h2>
        <form className="row" onSubmit={addNote}>
          <input name="note" placeholder="Write a note" required />
          <label>Follow up on <input name="date" type="datetime-local" /></label>
          <button>Add note</button>
        </form>
        {notes.length === 0 && <p>No notes yet.</p>}
        <ul>
          {notes.map(n => (
            <li key={n.id}>
              {n.note} (added {when(n.created_at)})
              {n.follow_up_date && <strong> Follow up: {when(n.follow_up_date)}</strong>}
            </li>
          ))}
        </ul>
      </>}
    </main>
  );
}
