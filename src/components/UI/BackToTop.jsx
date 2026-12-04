import { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { FaArrowUp } from 'react-icons/fa6';
import { StyledBackToTop } from '../../styles/UI/StyledUI';

// Floating button that appears once the visitor has scrolled a screen down.
// It scrolls rather than following a hash link, so it also works on the
// #/posts/<slug> article pages without leaving them.
const BackToTop = () => {
  const { t } = useTranslation();
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const update = () => setVisible(window.scrollY > window.innerHeight);
    update();
    window.addEventListener('scroll', update, { passive: true });
    return () => window.removeEventListener('scroll', update);
  }, []);

  const scrollToTop = () => {
    const reduceMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;
    window.scrollTo({ top: 0, behavior: reduceMotion ? 'auto' : 'smooth' });
    document.getElementById('main')?.focus({ preventScroll: true });
  };

  return (
    <StyledBackToTop
      type='button'
      $visible={visible}
      onClick={scrollToTop}
      aria-label={t('common.back-to-top')}
      title={t('common.back-to-top')}
    >
      <FaArrowUp aria-hidden='true' />
    </StyledBackToTop>
  );
};

export default BackToTop;
