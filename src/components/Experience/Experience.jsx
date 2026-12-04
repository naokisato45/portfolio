import { useReducedMotion } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import SectionHeader from '../UI/SectionHeader';
import {
  Badge,
  Container,
  Section,
  Tag,
  TagList,
} from '../../styles/UI/StyledUI';
import {
  StyledExperienceList,
  StyledExperienceItem,
  StyledExperienceMeta,
  StyledExperienceBody,
  StyledCompany,
  StyledPeriod,
  StyledSummary,
  StyledMetrics,
  StyledHighlights,
} from '../../styles/Experience/StyledExperience';
import { experienceData } from '../../data/experienceData';
import { fadeUp, revealProps } from '../../utils/animations';

const BADGE_TONES = { current: 'primary', data: 'info', backend: 'success' };

const asList = value => (Array.isArray(value) ? value : []);

const eraYear = new Intl.DateTimeFormat('ja-JP-u-ca-japanese', {
  era: 'long',
  year: 'numeric',
});

// "Mar 2024" in English. Japanese adds the era year (和暦) in brackets after
// the Western year, as Japanese résumés and business documents do:
// 2024年（令和6年）3月.
const formatMonth = (yearMonth, locale) => {
  const date = new Date(`${yearMonth}-01T00:00:00`);
  if (locale === 'ja-JP') {
    return `${date.getFullYear()}年（${eraYear.format(date)}）${
      date.getMonth() + 1
    }月`;
  }
  return new Intl.DateTimeFormat(locale, {
    year: 'numeric',
    month: 'short',
  }).format(date);
};

const Experience = () => {
  const { t, i18n } = useTranslation();
  const shouldReduceMotion = useReducedMotion();
  const locale = i18n.resolvedLanguage === 'ja' ? 'ja-JP' : 'en-US';

  return (
    <Section id='experience' aria-labelledby='experience-title'>
      <Container>
        <SectionHeader
          id='experience-title'
          title={t('experience-heading')}
          subtitle={t('experience-section.subtitle')}
        />
        <StyledExperienceList>
          {experienceData.map((job, index) => {
            const metricLabels = asList(
              t(`experience.${index}.metrics`, { returnObjects: true })
            );
            const highlights = asList(
              t(`experience.${index}.highlights`, { returnObjects: true })
            );
            const end = job.end
              ? formatMonth(job.end, locale)
              : t('experience-section.present');
            return (
              <StyledExperienceItem
                key={job.id}
                {...revealProps(shouldReduceMotion, 0.15)}
                variants={fadeUp}
              >
                <StyledExperienceMeta>
                  {/* Each date stays on one line; the range breaks at the dash. */}
                  <StyledPeriod>
                    <span>{formatMonth(job.start, locale)}</span> –{' '}
                    <span>{end}</span>
                  </StyledPeriod>
                  <StyledCompany>{job.company}</StyledCompany>
                  <Badge $tone={BADGE_TONES[job.badge]}>
                    {t(`experience-section.badges.${job.badge}`)}
                  </Badge>
                </StyledExperienceMeta>

                <StyledExperienceBody>
                  <h3>{t(`experience.${index}.role`)}</h3>
                  <StyledSummary>
                    {t(`experience.${index}.summary`)}
                  </StyledSummary>

                  {job.metrics.length > 0 && (
                    <>
                      <h4>{t('experience-section.achievements')}</h4>
                      <StyledMetrics>
                        {job.metrics.map((value, metricIndex) => (
                          <div key={value}>
                            <dt>{metricLabels[metricIndex]}</dt>
                            <dd>{value}</dd>
                          </div>
                        ))}
                      </StyledMetrics>
                    </>
                  )}

                  <h4>{t('experience-section.highlights')}</h4>
                  <StyledHighlights>
                    {highlights.map(highlight => (
                      <li key={highlight}>{highlight}</li>
                    ))}
                  </StyledHighlights>

                  <TagList aria-label={t('common.tech-stack')}>
                    {job.technologies.map(tech => (
                      <Tag key={tech}>{tech}</Tag>
                    ))}
                  </TagList>
                </StyledExperienceBody>
              </StyledExperienceItem>
            );
          })}
        </StyledExperienceList>
      </Container>
    </Section>
  );
};

export default Experience;
