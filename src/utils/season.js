import { contactData } from '../data/contactData';

export const SEASONS = ['spring', 'summer', 'autumn', 'winter'];

// Japanese seasons by month: spring March–May, summer June–August, autumn
// September–November, winter December–February.
const SEASON_BY_MONTH = [
  'winter',
  'winter',
  'spring',
  'spring',
  'spring',
  'summer',
  'summer',
  'summer',
  'autumn',
  'autumn',
  'autumn',
  'winter',
];

// The season in Tokyo, where the site is based, so every visitor sees the
// same one wherever they are. `?season=spring` (summer, autumn, winter)
// previews another season.
export const getSeason = (date = new Date()) => {
  const preview = new URLSearchParams(window.location.search).get('season');
  if (SEASONS.includes(preview)) return preview;
  const month = Number(
    new Intl.DateTimeFormat('en-US', {
      month: 'numeric',
      timeZone: contactData.timeZone,
    }).format(date)
  );
  return SEASON_BY_MONTH[month - 1];
};

// Time-of-day greeting for the visitor's own clock.
export const getGreetingPeriod = (date = new Date()) => {
  const hour = date.getHours();
  if (hour >= 5 && hour < 12) return 'morning';
  if (hour >= 12 && hour < 18) return 'afternoon';
  return 'evening';
};
