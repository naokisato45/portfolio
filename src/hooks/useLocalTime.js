import { useNow } from './useNow';

// Current time ("14:32") in the given IANA time zone.
export const useLocalTime = (timeZone, locale) => {
  const now = useNow();
  return new Intl.DateTimeFormat(locale, {
    hour: '2-digit',
    minute: '2-digit',
    hourCycle: 'h23',
    timeZone,
  }).format(now);
};
