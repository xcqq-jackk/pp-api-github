import { Link, NavLink } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useTheme } from '../context/ThemeContext';
import { useLanguage } from '../context/LanguageContext';

const Header = () => {
  const { user, logout } = useAuth();
  const { theme, toggleTheme } = useTheme();
  const { t, toggleLanguage } = useLanguage();

  const navItems = [
    { path: '/', label: t('nav.home') },
    { path: '/projects', label: t('nav.projects') },
    { path: '/blog', label: t('nav.blog') },
    { path: '/contact', label: t('nav.contact') },
  ];

  const linkClass = ({ isActive }) => `nav-link ${isActive ? 'active' : ''}`;

  return (
    <header className="app-header">
      <div className="brand">
        <Link to="/">{t('brand')}</Link>
      </div>
      <nav>
        {navItems.map((item) => (
          <NavLink key={item.path} to={item.path} className={linkClass}>
            {item.label}
          </NavLink>
        ))}
        {user ? (
          <>
            <NavLink to="/admin" className={linkClass}>
              {t('nav.admin')}
            </NavLink>
            <button type="button" onClick={logout} className="pill-button danger">
              {t('nav.logout')}
            </button>
          </>
        ) : (
          <>
            <NavLink to="/login" className={linkClass}>
              {t('nav.login')}
            </NavLink>
            <NavLink to="/register" className={linkClass}>
              {t('nav.register')}
            </NavLink>
          </>
        )}
        <button type="button" className="pill-button" onClick={toggleTheme}>
          {theme === 'dark' ? t('toggles.light') : t('toggles.dark')}
        </button>
        <button type="button" className="pill-button" onClick={toggleLanguage}>
          {t('toggles.language')}
        </button>
      </nav>
    </header>
  );
};

export default Header;
