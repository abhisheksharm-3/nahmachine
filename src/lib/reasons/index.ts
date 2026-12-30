import { lazyReasons } from './lazy';
import { sarcasticReasons } from './sarcastic';
import { creativeReasons } from './creative';
import { relatedReasons } from './relatable';
import { professionalReasons } from './professional';

/**
 * Every reason the site can show. Some lines sit in two category files, so repeats are dropped here.
 */
export const reasons = Array.from(
  new Set([
    ...lazyReasons,
    ...sarcasticReasons,
    ...creativeReasons,
    ...relatedReasons,
    ...professionalReasons,
  ])
);

/**
 * Picks a random reason that is never the same as the previous one.
 */
export function pickReason(previous: string | null): string {
  const candidates = reasons.filter((reason) => reason !== previous);
  return candidates[Math.floor(Math.random() * candidates.length)];
}
