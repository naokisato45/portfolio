import { useTranslation } from 'react-i18next';
import { FaEnvelope, FaGithub, FaLocationDot } from 'react-icons/fa6';
import { Container } from '../../styles/UI/StyledUI';
import { CONSTANTS } from '../../constants';
import {
  StyledFooter,
  StyledFooterTop,
  StyledFooterSignature,
  StyledHanko,
  StyledFooterLinks,
  StyledFooterBottom,
} from '../../styles/Footer/StyledFooter';
import { contactData } from '../../data/contactData';
import { profileData } from '../../data/profileData';

const Footer = () => {
  const { t } = useTranslation();
  const year = new Date().getFullYear();
  const sections = t('navigation', { returnObjects: true });
  const sectionLinks = (Array.isArray(sections) ? sections : []).filter(
    link => CONSTANTS.SHOW_POSTS || link.href !== '#posts'
  );

  const links = [
    {
      label: 'GitHub',
      href: contactData.githubUrl,
      Icon: FaGithub,
      external: true,
    },
    {
      label: t('contact.email'),
      href: `mailto:${contactData.email}`,
      Icon: FaEnvelope,
    },
    {
      label: t('contact.location'),
      href: contactData.mapsUrl,
      Icon: FaLocationDot,
      external: true,
    },
  ];

  return (
    <StyledFooter>
      <Container>
        <StyledFooterTop>
          <StyledFooterSignature>
            <div>
              <h2>{t('footer.name')}</h2>
              <p>{t('footer.tagline')}</p>
            </div>
            <StyledHanko
              name={profileData.sealName}
              label={t('footer.seal-label')}
            />
          </StyledFooterSignature>
          <StyledFooterLinks>
            {links.map(({ label, href, Icon, external }) => (
              <li key={label}>
                <a
                  href={href}
                  aria-label={label}
                  {...(external && {
                    target: '_blank',
                    rel: 'noreferrer noopener',
                  })}
                >
                  <Icon aria-hidden='true' />
                </a>
              </li>
            ))}
          </StyledFooterLinks>
        </StyledFooterTop>
        <StyledFooterBottom>
          <p>{t('footer.copyright', { year })}</p>
          <nav aria-label={t('footer.nav-label')}>
            <ul>
              {sectionLinks.map(link => (
                <li key={link.href}>
                  <a href={link.href}>{link.menuTitle}</a>
                </li>
              ))}
            </ul>
          </nav>
        </StyledFooterBottom>
      </Container>
    </StyledFooter>
  );
};

export default Footer;
