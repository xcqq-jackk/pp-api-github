import { useLanguage } from '../context/LanguageContext';

const Footer = () => {
  const { t } = useLanguage();
  return (
    <footer className="app-footer">
      <p>© {new Date().getFullYear()} {t('footer')}</p>
    </footer>
  );
};

export default Footer;
