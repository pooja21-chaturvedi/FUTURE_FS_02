import { useState } from 'react';
import { api } from '../services/api';

export default function EditLead({ lead, onSaved }) {
  const [message, setMessage] = useState('');
  async function save(e) {
    e.preventDefault();
    try {
      await api('/leads/' + lead.id, 'PUT', { ...lead, ...Object.fromEntries(new FormData(e.target)) });
      setMessage('Changes saved');
      onSaved();
    } catch (err) { setMessage(err.message); }
  }
  return (
    <form className="row" onSubmit={save}>
      <input name="name" aria-label="Name" defaultValue={lead.name} required />
      <input name="email" aria-label="Email" type="email" defaultValue={lead.email} required />
      <input name="phone" aria-label="Phone" placeholder="Phone" defaultValue={lead.phone || ''} />
      <input name="source" aria-label="Source" placeholder="Source" defaultValue={lead.source || ''} />
      <select name="status" aria-label="Status" key={lead.status} defaultValue={lead.status}>
        <option>New</option><option>Contacted</option><option>Converted</option>
      </select>
      <button>Save changes</button>
      <span role="status">{message}</span>
    </form>
  );
}
