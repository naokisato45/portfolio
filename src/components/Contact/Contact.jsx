import { useReducedMotion } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import {
  FaClock,
  FaDownload,
  FaEnvelope,
  FaGithub,
  FaLocationDot,
  FaPaperPlane,
} from 'react-icons/fa6';
import SectionHeader from '../UI/SectionHeader';
import { Button, Container, Section } from '../../styles/UI/StyledUI';
import {
  StyledContactGrid,
  StyledContactList,
  StyledContactIcon,
  StyledContactCta,
  StyledCtaPerson,
  StyledBowingAvatar,
  StyledCtaActions,
} from '../../styles/Contact/StyledContact';
import { contactData } from '../../data/contactData';
import { profileData } from '../../data/profileData';
import { bow, fadeUp, revealProps } from '../../utils/animations';
import { CONSTANTS } from '../../constants';
import { useLocalTime } from '../../hooks/useLocalTime';
import CopyButton from './CopyButton';

const Contact = () => {
  const { t, i18n } = useTranslation();
  const shouldReduceMotion = useReducedMotion();
  const locale = i18n.resolvedLanguage === 'ja' ? 'ja-JP' : 'en-US';
  const localTime = useLocalTime(contactData.timeZone, locale);

  const channels = [
    {
      key: 'email',
      Icon: FaEnvelope,
      label: t('contact.email'),
      value: contactData.email,
      href: `mailto:${contactData.email}`,
      copyable: true,
    },
    {
      key: 'github',
      Icon: FaGithub,
      label: 'GitHub',
      value: contactData.githubLabel,
      href: contactData.githubUrl,
      external: true,
    },
    {
      key: 'location',
      Icon: FaLocationDot,
      label: t('contact.location'),
      value: t('footer-address'),
      href: contactData.mapsUrl,
      external: true,
    },
    {
      key: 'time',
      Icon: FaClock,
      label: t('contact.local-time'),
      value: (
        <>
          <time>{localTime}</time> {contactData.timeZoneLabel}
        </>
      ),
    },
  ];

  // Keeps section backgrounds alternating whether or not Posts is shown.
  return (
    <Section
      id='contact'
      $alt={CONSTANTS.SHOW_POSTS}
      aria-labelledby='contact-title'
    >
      <Container>
        <SectionHeader
          id='contact-title'
          title={t('contact.title')}
          subtitle={t('contact.subtitle')}
        />
        <StyledContactGrid>
          <StyledContactList
            {...revealProps(shouldReduceMotion)}
            variants={fadeUp}
          >
            {channels.map(
              ({ key, Icon, label, value, href, external, copyable }) => (
                <li key={key}>
                  <StyledContactIcon aria-hidden='true'>
                    <Icon />
                  </StyledContactIcon>
                  <div>
                    <h3>{label}</h3>
                    {href ? (
                      <a
                        href={href}
                        {...(external && {
                          target: '_blank',
                          rel: 'noreferrer noopener',
                        })}
                      >
                        {value}
                      </a>
                    ) : (
                      <p>{value}</p>
                    )}
                  </div>
                  {copyable && <CopyButton text={contactData.email} />}
                </li>
              )
            )}
          </StyledContactList>
          <StyledContactCta
            {...revealProps(shouldReduceMotion)}
            variants={fadeUp}
          >
            {/* The portrait bows once (お辞儀) as the panel comes into view. */}
            <StyledCtaPerson>
              <StyledBowingAvatar
                src={profileData.avatarUrl}
                alt=''
                width='480'
                height='480'
                loading='lazy'
                style={{ originY: 1, transformPerspective: 480 }}
                whileInView={shouldReduceMotion ? undefined : bow}
                viewport={{ once: true, amount: 1 }}
              />
              <div>
                <strong>{t('footer.name')}</strong>
                <span>{t('footer.tagline')}</span>
              </div>
            </StyledCtaPerson>
            <h3>{t('contact.cta-title')}</h3>
            <p>{t('contact.cta-text')}</p>
            <StyledCtaActions>
              <Button href={`mailto:${contactData.email}`} $variant='primary'>
                <FaPaperPlane aria-hidden='true' />
                {t('contact.send-email')}
              </Button>
              <Button
                href={contactData.resumeUrl}
                target='_blank'
                rel='noopener noreferrer'
                $variant='secondary'
              >
                <FaDownload aria-hidden='true' />
                {t('common.resume')}
              </Button>
            </StyledCtaActions>
          </StyledContactCta>
        </StyledContactGrid>
      </Container>
    </Section>
  );
};

export default Contact;
