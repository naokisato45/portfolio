import { useTranslation } from 'react-i18next';
import Logo from '../UI/Logo';
import {
  StyledMeishi,
  StyledMeishiColumns,
  StyledMeishiMark,
} from '../../styles/About/StyledAbout';
import { contactData } from '../../data/contactData';
import { experienceData } from '../../data/experienceData';

// 名刺 (meishi): the Japanese side of a bilingual business card, set
// vertically (縦書き) as on a traditional card. Columns read right to left:
// company and title, the name, then address and email. It stays in Japanese
// whatever the page language, like the card you are handed in Japan; the
// romanised name sits beside the mark at the bottom.
const Meishi = props => {
  const { i18n } = useTranslation();
  const ja = i18n.getFixedT('ja');
  const en = i18n.getFixedT('en');
  const currentIndex = experienceData.findIndex(job => !job.end);
  const currentJob = experienceData[currentIndex];

  return (
    <StyledMeishi lang='ja' {...props}>
      <StyledMeishiColumns>
        {currentJob && (
          <div>
            <p>{currentJob.company}</p>
            <p>{ja(`experience.${currentIndex}.role`)}</p>
          </div>
        )}
        <p>{ja('hero.name')}</p>
        <div>
          <p>{ja('footer-address')}</p>
          <p>{contactData.email}</p>
        </div>
      </StyledMeishiColumns>
      <StyledMeishiMark>
        <Logo />
        <span lang='en'>{en('hero.name')}</span>
      </StyledMeishiMark>
    </StyledMeishi>
  );
};

export default Meishi;
