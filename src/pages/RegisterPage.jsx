import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const RegisterPage = () => {
  const { register, error, loading } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ username: '', email: '', password: '' });
  const [localError, setLocalError] = useState(null);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setLocalError(null);
    try {
      await register(form);
      navigate('/admin');
    } catch (err) {
      setLocalError(err.response?.data?.message || 'Unable to register');
    }
  };

  return (
    <section>
      <div className="page-heading">
        <h1>Register</h1>
        <p>Create an admin/blog author account.</p>
      </div>
      <form className="form-grid" onSubmit={handleSubmit}>
        <input name="username" placeholder="Username" value={form.username} onChange={handleChange} required />
        <input type="email" name="email" placeholder="Email" value={form.email} onChange={handleChange} required />
        <input
          type="password"
          name="password"
          placeholder="Password"
          value={form.password}
          onChange={handleChange}
          required
        />
        {(localError || error) && <p className="alert">{localError || error}</p>}
        <button type="submit" className="primary" disabled={loading}>
          {loading ? 'Creating account...' : 'Register'}
        </button>
      </form>
    </section>
  );
};

export default RegisterPage;
