import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const LoginPage = () => {
  const { login, error, loading } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ email: '', password: '' });
  const [localError, setLocalError] = useState(null);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setLocalError(null);
    try {
      await login(form);
      navigate('/admin');
    } catch (err) {
      setLocalError(err.response?.data?.message || 'Unable to login');
    }
  };

  return (
    <section>
      <div className="page-heading">
        <h1>Login</h1>
        <p>Access the protected admin dashboard.</p>
      </div>
      <form className="form-grid" onSubmit={handleSubmit}>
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
          {loading ? 'Entering...' : 'Login'}
        </button>
      </form>
    </section>
  );
};

export default LoginPage;
