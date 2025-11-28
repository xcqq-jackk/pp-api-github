import { useState } from 'react';
import apiClient from '../services/apiClient';

const ContactPage = () => {
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [status, setStatus] = useState({ loading: false, error: null, success: null });

  const handleChange = (event) => {
    const { name, value } = event.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setStatus({ loading: true, error: null, success: null });
    try {
      await apiClient.post('/contact', form);
      setStatus({ loading: false, error: null, success: 'Message sent successfully.' });
      setForm({ name: '', email: '', message: '' });
    } catch (err) {
      setStatus({ loading: false, error: err.response?.data?.message || 'Unable to send message', success: null });
    }
  };

  return (
    <section>
      <div className="page-heading">
        <h1>Contact</h1>
        <p>Reach out via the live API contact endpoint.</p>
      </div>
      <form className="form-grid" onSubmit={handleSubmit}>
        <input name="name" value={form.name} onChange={handleChange} placeholder="Name" required />
        <input name="email" value={form.email} onChange={handleChange} placeholder="Email" type="email" required />
        <textarea name="message" value={form.message} onChange={handleChange} placeholder="Message" rows={5} required />
        {status.error && <p className="alert">{status.error}</p>}
        {status.success && <p className="muted">{status.success}</p>}
        <button type="submit" className="primary" disabled={status.loading}>
          {status.loading ? 'Sending...' : 'Send Message'}
        </button>
      </form>
    </section>
  );
};

export default ContactPage;
