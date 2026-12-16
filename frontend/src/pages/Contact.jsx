import { useState } from 'react';
import { api } from '../services/api';

export default function Contact() {
  const [message, setMessage] = useState('');
  async function submit(e) {
    e.preventDefault();
    const form = e.target;
    try {
      await api('/enquiries', 'POST', Object.fromEntries(new FormData(form)));
      form.reset();
      setMessage('Thank you. Your enquiry has been sent.');
    } catch (err) { setMessage(err.message); }
  }
  return (
    <form className="login" onSubmit={submit}>
      <h1>Contact us</h1>
      <input name="name" placeholder="Name" required maxLength="100" />
      <input name="email" type="email" placeholder="Email" required />
      <input name="phone" placeholder="Phone" maxLength="20" />
      <textarea name="message" placeholder="How can we help?" rows="4" maxLength="2000" />
      <button>Send enquiry</button>
      <p role="status">{message}</p>
    </form>
  );
}
