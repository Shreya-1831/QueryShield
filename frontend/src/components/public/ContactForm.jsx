import { useState } from 'react';
import { Send, Loader2 } from 'lucide-react';
import { submitContact } from '../../services/contactService.js';

export default function ContactForm() {
  const [form, setForm] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [state, setState] = useState('');
  const [loading, setLoading] = useState(false);

  async function submit(e) {
    e.preventDefault();
    setState('');
    setLoading(true);
    try {
      const result = await submitContact(form);
      setState(result.message);
    } catch {
      setState('An error occurred. Please try again.');
    } finally {
      setLoading(false);
    }
  }

  function update(e) {
    setForm((p) => ({ ...p, [e.target.name]: e.target.value }));
  }

  return (
    <form className="form-card" onSubmit={submit}>
      <label className="field-label">
        <span>Name</span>
        <input
          name="name"
          value={form.name}
          onChange={update}
          required
          maxLength={100}
        />
      </label>

      <label className="field-label">
        <span>Email</span>
        <input
          type="email"
          name="email"
          value={form.email}
          onChange={update}
          required
          maxLength={200}
        />
      </label>

      <label className="field-label">
        <span>Subject</span>
        <input
          name="subject"
          value={form.subject}
          onChange={update}
          required
          maxLength={160}
        />
      </label>

      <label className="field-label">
        <span>Message</span>
        <textarea
          name="message"
          value={form.message}
          onChange={update}
          required
          rows={5}
          maxLength={3000}
        />
      </label>

      <button className="button button-primary" type="submit" disabled={loading}>
        {loading ? (
          <>
            <span>Sending…</span>
            <Loader2 size={16} className="spin" />
          </>
        ) : (
          <>
            <span>Send message</span>
            <Send size={16} />
          </>
        )}
      </button>

      {state && <p className="form-notice">{state}</p>}
    </form>
  );
}