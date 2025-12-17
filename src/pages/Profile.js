import { useTranslation } from 'react-i18next';

const Profile = () => {
  const { t } = useTranslation();
  return <h2>{t('profile')}</h2>;
};

export default Profile;