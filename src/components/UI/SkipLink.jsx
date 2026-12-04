import { useTranslation } from 'react-i18next';
import { StyledSkipLink } from '../../styles/UI/StyledUI';

// First focusable element on the page: lets keyboard users jump past the
// navbar. It moves focus itself instead of changing the hash, because a hash
// change would close an open #/posts/<slug> article.
const SkipLink = () => {
  const { t } = useTranslation();

  const skipToMain = event => {
    const main = document.getElementById('main');
    if (!main) return;
    event.preventDefault();
    main.focus();
  };

  return (
    <StyledSkipLink href='#main' onClick={skipToMain}>
      {t('common.skip-to-content')}
    </StyledSkipLink>
  );
};

export default SkipLink;
