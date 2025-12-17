import { useContext } from 'react';
import { AppContext } from '../context/AppContext';
import { useTranslation } from 'react-i18next';
import { NavLink } from 'react-router-dom';

const Navbar = () => {
  const { theme, setTheme, language, setLanguage } =
    useContext(AppContext);
  const { t } = useTranslation();

  return (
    <nav
      className={`navbar navbar-expand-lg ${
        theme === 'dark'
          ? 'navbar-dark bg-dark'
          : 'navbar-light bg-light'
      }`}
    >
      <div className="container">
        <span className="navbar-brand">Task 6</span>

        <div className="navbar-nav me-auto">
          <NavLink className="nav-link" to="/">
            {t('home')}
          </NavLink>
          <NavLink className="nav-link" to="/profile">
            {t('profile')}
          </NavLink>
          <NavLink className="nav-link" to="/settings">
            {t('settings')}
          </NavLink>
        </div>

        <div className="d-flex gap-2">
          <button
            className="btn btn-outline-primary"
            onClick={() =>
              setLanguage(language === 'en' ? 'ar' : 'en')
            }
          >
            {language === 'en' ? 'العربية' : 'English'}
          </button>

          <button
            className="btn btn-outline-secondary"
            onClick={() =>
              setTheme(theme === 'light' ? 'dark' : 'light')
            }
          >
            {theme === 'light' ? '🌙' : '☀'}
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;