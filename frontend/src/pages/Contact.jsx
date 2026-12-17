import { useState } from 'react';
import { api } from '../services/api';

export default function Contact() {
  const [sent, setSent] = useState(null);
  const [error, setError] = useState('');

  async function submit(e) {
    e.preventDefault();
    const { name, email, phone, need, why, work } = Object.fromEntries(new FormData(e.target));
    const message = `Needs: ${need}\nWhy: ${why}\nWhat they do: ${work || 'Not given'}`;
    try {
      await api('/enquiries', 'POST', { name, email, phone, message });
      setSent({ name, need, why, work });
      setError('');
    } catch (err) { setError(err.message); }
  }

  if (sent) return (
    <div className="login">
      <h1>Thank you, {sent.name}</h1>
      <p>You asked for: {sent.need}</p>
      <p>Why: {sent.why}</p>
      {sent.work && <p>What you do: {sent.work}</p>}
      <p>What happens next: our team will review your enquiry and contact you.</p>
      <button onClick={() => setSent(null)}>Send another enquiry</button>
    </div>
  );

  return (
    <form className="login" onSubmit={submit}>
      <h1>Let’s build your idea</h1>
      <p>We create websites and mobile apps, and help businesses with digital marketing.</p>
      <h2>Why fill in this form?</h2>
      <p>Tell us what you need and why. We will review your enquiry and contact you to discuss it.</p>
      <h2>Contact us</h2>
      <input name="name" placeholder="Name" required maxLength="100" />
      <input name="email" type="email" placeholder="Email" required />
      <input name="phone" placeholder="Phone" maxLength="20" />
      <select name="need" aria-label="What do you need?" required defaultValue="">
        <option value="" disabled>What do you need?</option>
        <option>Website</option>
        <option>Mobile app</option>
        <option>Digital marketing</option>
        <option>Something else</option>
      </select>
      <textarea name="why" placeholder="Why do you need it?" rows="3" required maxLength="1000" />
      <input name="work" placeholder="What do you do? (job or business)" maxLength="200" />
      <button>Send enquiry</button>
      <p role="alert">{error}</p>
    </form>
  );
}
