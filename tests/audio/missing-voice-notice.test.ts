// Fork-only (FORK_CHANGES.md): notice when the device has no voice for the narrated language.
import { beforeEach, describe, expect, it, vi } from 'vitest';

const warning = vi.fn();
vi.mock('sonner', () => ({ toast: { warning: (...args: unknown[]) => warning(...args) } }));
vi.mock('@/lib/i18n/config', () => ({
  default: {
    language: 'en',
    t: (key: string, options: { language: string }) => `${key}:${options.language}`,
  },
}));

import {
  missingVoiceLanguage,
  noticeMissingVoice,
  resetMissingVoiceNotices,
} from '@/lib/audio/missing-voice-notice';

const englishOnly = [{ lang: 'en-GB' }, { lang: 'en-GB' }, { lang: 'en-US' }];

describe('missing voice notice', () => {
  beforeEach(() => {
    warning.mockClear();
    resetMissingVoiceNotices();
  });

  it('reports a language the device has no voice for', () => {
    expect(missingVoiceLanguage(englishOnly, 'ta-IN')).toBe('ta');
  });

  it('matches voices by language, not region', () => {
    expect(missingVoiceLanguage(englishOnly, 'en-AU')).toBeNull();
    expect(missingVoiceLanguage([{ lang: 'ta-LK' }], 'ta-IN')).toBeNull();
    expect(missingVoiceLanguage([{ lang: 'ta_IN' }], 'ta-IN')).toBeNull();
  });

  it('stays quiet while the voice list has not loaded', () => {
    expect(missingVoiceLanguage([], 'ta-IN')).toBeNull();
  });

  it('shows the notice once per language', () => {
    noticeMissingVoice(englishOnly, 'ta-IN');
    noticeMissingVoice(englishOnly, 'ta-IN');
    noticeMissingVoice(englishOnly, 'vi-VN');
    expect(warning).toHaveBeenCalledTimes(2);
    expect(warning.mock.calls[0][0]).toBe('voice.missingForLanguage:Tamil');
    expect(warning.mock.calls[1][0]).toBe('voice.missingForLanguage:Vietnamese');
  });

  it('shows nothing when a voice exists', () => {
    noticeMissingVoice(englishOnly, 'en-US');
    expect(warning).not.toHaveBeenCalled();
  });
});
