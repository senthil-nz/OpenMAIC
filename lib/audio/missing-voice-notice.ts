/**
 * Fork-only (FORK_CHANGES.md): tell the learner when the device has no voice
 * for the language being narrated.
 *
 * Browser narration picks an installed voice by the text's language. When the
 * device has none (no Tamil voice on many Linux installs, or in browsers that
 * only expose the system's local voices), the browser reads the text with
 * another language's voice and it comes out wrong. A one-time notice per
 * language and page says why, instead of leaving the learner guessing.
 */

import { toast } from 'sonner';
import i18n from '@/lib/i18n/config';

const noticed = new Set<string>();

/** Primary language subtag, lower case: `ta-IN` → `ta`. */
function primaryLanguage(lang: string | undefined): string {
  return (lang ?? '').trim().toLowerCase().split(/[-_]/)[0] ?? '';
}

/**
 * The language the device has no voice for, or null. Null as well while the
 * voice list is still empty, since browsers fill it in after page load.
 */
export function missingVoiceLanguage(
  voices: readonly Pick<SpeechSynthesisVoice, 'lang'>[],
  lang: string,
): string | null {
  const wanted = primaryLanguage(lang);
  if (!wanted || voices.length === 0) return null;
  return voices.some((voice) => primaryLanguage(voice.lang) === wanted) ? null : wanted;
}

function languageName(language: string): string {
  try {
    const names = new Intl.DisplayNames([i18n.language || 'en'], { type: 'language' });
    return names.of(language) ?? language;
  } catch {
    return language;
  }
}

/** Shows the notice once per language and page when the device lacks a voice for `lang`. */
export function noticeMissingVoice(
  voices: readonly Pick<SpeechSynthesisVoice, 'lang'>[],
  lang: string,
): void {
  const language = missingVoiceLanguage(voices, lang);
  if (!language || noticed.has(language)) return;
  noticed.add(language);
  toast.warning(i18n.t('voice.missingForLanguage', { language: languageName(language) }), {
    duration: 12_000,
  });
}

/** Test hook: forget which languages were already noticed. */
export function resetMissingVoiceNotices(): void {
  noticed.clear();
}
