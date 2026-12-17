import { useState } from 'react';
import { api } from '../services/api';
import './Contact.css';

export default function Contact() {
  const [sent, setSent] = useState(null);
  const [error, setError] = useState('');

  async function submit(e) {
    e.preventDefault();
    const { name, email, phone, need, why, work } = Object.fromEntries(new FormData(e.target));
    const message = `Needs: ${need}\nWhy: ${why}\nWhat they do: ${work || 'Not given'}`;
    try {
      await api('/enquiries', 'POST', { name, email, phone, message });
      setSent({ name, need, why });
      setError('');
    } catch (err) { setError(err.message); }
  }

  return (
    <div className="contact">
      <section className="intro">
        <h1>Let’s build your idea</h1>
        <p>We create websites and mobile apps, and help businesses with digital marketing.</p>
        <h2>What happens next</h2>
        <ol>
          <li>You tell us what you need.</li>
          <li>We review your enquiry.</li>
          <li>We contact you to discuss it.</li>
        </ol>
      </section>

      {sent ? (
        <div className="panel">
          <h2>Thank you, {sent.name}</h2>
          <p>You asked for: {sent.need}</p>
          <p>Why: {sent.why}</p>
          <button onClick={() => setSent(null)}>Send another enquiry</button>
        </div>
      ) : (
        <form className="panel" onSubmit={submit}>
          <h2>Tell us about your project</h2>
          <label>Name<input name="name" required maxLength="100" /></label>
          <label>Email<input name="email" type="email" required /></label>
          <label>Phone (optional)<input name="phone" maxLength="20" /></label>
          <label>What do you need?
            <select name="need" required defaultValue="">
              <option value="" disabled>Choose one</option>
              <option>Website</option>
              <option>Mobile app</option>
              <option>Digital marketing</option>
              <option>Something else</option>
            </select>
          </label>
          <label>Why do you need it?<textarea name="why" rows="3" required maxLength="1000" /></label>
          <label>Your job or business (optional)<input name="work" maxLength="200" /></label>
          <button>Send enquiry</button>
          <p role="alert">{error}</p>
        </form>
      )}
    </div>
  );
}
