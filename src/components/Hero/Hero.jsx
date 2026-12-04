import { useEffect, useRef, useState } from 'react';
import { useReducedMotion } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import { FaArrowRight, FaPause, FaPlay } from 'react-icons/fa6';
import { Container } from '../../styles/UI/StyledUI';
import {
  StyledHero,
  StyledHeroGrid,
  StyledHeroText,
  StyledHeroTitle,
  StyledGreeting,
  StyledName,
  StyledRole,
  StyledCaret,
  StyledHeroDescription,
  StyledStats,
  StyledActions,
  StyledHeroVisual,
  StyledTategaki,
  StyledTilt,
  StyledScrollIndicator,
  StyledSeasonBar,
  StyledSeasonNote,
} from '../../styles/Hero/StyledHero';
import CodeWindow from './CodeWindow';
import SeasonalLayer from './SeasonalLayer';
import MagneticButton from '../UI/MagneticButton';
import { useGlobalContext } from '../../Context/Context';
import { useTypingEffect } from '../../hooks/useTypingEffect';
import { useNow } from '../../hooks/useNow';
import { useFinePointer } from '../../hooks/useFinePointer';
import { useTilt } from '../../hooks/useTilt';
import { useIdle } from '../../hooks/useIdle';
import { getGreetingPeriod, getSeason } from '../../utils/season';
import { slideInLeft, slideInRight } from '../../utils/animations';

// Ambient mode starts after this long without mouse, scroll or key input.
const IDLE_AFTER = 40 * 1000;

const Hero = () => {
  const { t, i18n } = useTranslation();
  const shouldReduceMotion = useReducedMotion();
  const [hasScrolled, setHasScrolled] = useState(false);
  const [season] = useState(getSeason);
  const [seasonPaused, setSeasonPaused] = useState(false);
  const heroRef = useRef(null);
  const tiltRef = useRef(null);
  const { returning } = useGlobalContext();
  // おかえりなさい for returning visitors; otherwise おはようございます /
  // こんにちは / こんばんは by the visitor's own clock.
  const now = useNow();
  const greetingKey = returning ? 'returning' : getGreetingPeriod(now);
  const greeting = t(`hero.greetings.${greetingKey}`);

  // The code window turns towards the cursor (mouse and trackpad only).
  const finePointer = useFinePointer();
  useTilt(heroRef, tiltRef, { enabled: finePointer && !shouldReduceMotion });

  // Idle for a while: the seasonal layer deepens and the paper dims, until
  // the next input. Not while the animation is paused or reduced.
  const ambient = useIdle(IDLE_AFTER, !shouldReduceMotion && !seasonPaused);

  const roles = t('hero.roles', { returnObjects: true });
  const roleList = Array.isArray(roles) ? roles : [];
  const stats = t('hero.stats', { returnObjects: true });
  const typedRole = useTypingEffect(roleList, { enabled: !shouldReduceMotion });

  useEffect(() => {
    const handleScroll = () => setHasScrolled(window.scrollY > 100);
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <StyledHero
      ref={heroRef}
      id='home'
      aria-labelledby='hero-title'
      $season={season}
      $ambient={ambient}
    >
      <SeasonalLayer
        season={season}
        paused={seasonPaused || shouldReduceMotion}
        ambient={ambient}
      />
      <Container>
        <StyledHeroGrid>
          <StyledHeroText
            initial={shouldReduceMotion ? 'visible' : 'hidden'}
            animate='visible'
            variants={slideInLeft}
          >
            <StyledHeroTitle id='hero-title'>
              <StyledGreeting>{greeting}</StyledGreeting>
              <StyledName>{t('hero.name')}</StyledName>
              <span className='sr-only'>{roleList.join(', ')}</span>
              <StyledRole aria-hidden='true'>
                {typedRole}
                {!shouldReduceMotion && <StyledCaret />}
              </StyledRole>
            </StyledHeroTitle>
            <StyledHeroDescription>
              {t('hero.description')}
            </StyledHeroDescription>
            {Array.isArray(stats) && (
              <StyledStats>
                {stats.map(stat => (
                  <div key={stat.label}>
                    <dt>{stat.label}</dt>
                    <dd>{stat.value}</dd>
                  </div>
                ))}
              </StyledStats>
            )}
            <StyledActions>
              <MagneticButton href='#projects' $variant='primary'>
                {t('hero.cta-work')}
                <FaArrowRight aria-hidden='true' />
              </MagneticButton>
              <MagneticButton href='#contact' $variant='secondary'>
                {t('hero.cta-contact')}
              </MagneticButton>
            </StyledActions>
          </StyledHeroText>
          <StyledHeroVisual
            initial={shouldReduceMotion ? 'visible' : 'hidden'}
            animate='visible'
            variants={slideInRight}
          >
            {i18n.resolvedLanguage === 'ja' && (
              <StyledTategaki aria-hidden='true'>
                {t('hero.name')}
              </StyledTategaki>
            )}
            <StyledTilt ref={tiltRef}>
              <CodeWindow />
            </StyledTilt>
          </StyledHeroVisual>
        </StyledHeroGrid>
      </Container>
      <StyledScrollIndicator
        href='#about'
        aria-label={t('hero.scroll-label')}
        $hidden={hasScrolled}
        tabIndex={hasScrolled ? -1 : 0}
      >
        <span />
      </StyledScrollIndicator>
      <StyledSeasonBar>
        <Container>
          <StyledSeasonNote>
            {t(`hero.season.${season}`)}
            {!shouldReduceMotion && (
              <button
                type='button'
                onClick={() => setSeasonPaused(paused => !paused)}
                aria-label={t(
                  seasonPaused ? 'hero.season-play' : 'hero.season-pause'
                )}
                title={t(
                  seasonPaused ? 'hero.season-play' : 'hero.season-pause'
                )}
              >
                {seasonPaused ? (
                  <FaPlay aria-hidden='true' />
                ) : (
                  <FaPause aria-hidden='true' />
                )}
              </button>
            )}
          </StyledSeasonNote>
        </Container>
      </StyledSeasonBar>
    </StyledHero>
  );
};

export default Hero;
