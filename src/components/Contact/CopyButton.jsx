import { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { FaCheck, FaCopy } from 'react-icons/fa6';
import { StyledCopyButton } from '../../styles/Contact/StyledContact';

const RESET_AFTER_MS = 2000;

// Copies the email address and confirms it for two seconds. The status line
// sits outside the button so screen readers announce "Copied" once.
const CopyButton = ({ text }) => {
  const { t } = useTranslation();
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!copied) return undefined;
    const timeout = setTimeout(() => setCopied(false), RESET_AFTER_MS);
    return () => clearTimeout(timeout);
  }, [copied]);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
    } catch {
      // The clipboard can be unavailable (old browser, permission denied);
      // the address is still on screen to copy by hand.
    }
  };

  return (
    <>
      <StyledCopyButton
        type='button'
        onClick={handleCopy}
        $copied={copied}
        aria-label={t('contact.copy-email')}
      >
        {copied ? (
          <FaCheck aria-hidden='true' />
        ) : (
          <FaCopy aria-hidden='true' />
        )}
        <span aria-hidden='true'>
          {copied ? t('contact.copied') : t('contact.copy')}
        </span>
      </StyledCopyButton>
      <span role='status' className='sr-only'>
        {copied ? t('contact.copied') : ''}
      </span>
    </>
  );
};

export default CopyButton;
