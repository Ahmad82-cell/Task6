import { useTranslation } from 'react-i18next';

const Settings = () => {
  const { t } = useTranslation();
  return <h2>{t('settings')}</h2>;
};

export default Settings;