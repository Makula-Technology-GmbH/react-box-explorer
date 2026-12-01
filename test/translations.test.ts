import { describe, expect, it } from 'vitest';
import {
  builtInTranslations,
  defaultTranslations,
  getTranslations,
  resolveLanguage,
} from '../src/lib';
import { interpolate, plural } from '../src/lib/i18n';

type Leaves = Map<string, string>;

function collectLeaves(obj: unknown, prefix = '', out: Leaves = new Map()): Leaves {
  for (const [key, value] of Object.entries(obj as Record<string, unknown>)) {
    const path = prefix ? `${prefix}.${key}` : key;
    if (typeof value === 'string') out.set(path, value);
    else collectLeaves(value, path, out);
  }
  return out;
}

const placeholders = (s: string) => [...s.matchAll(/\{(\w+)\}/g)].map((m) => m[1]).sort();

const english = collectLeaves(defaultTranslations);

describe('built-in dictionaries', () => {
  for (const [lang, dict] of Object.entries(builtInTranslations)) {
    describe(lang, () => {
      const leaves = collectLeaves(dict);

      it('has exactly the same keys as English', () => {
        expect([...leaves.keys()].sort()).toEqual([...english.keys()].sort());
      });

      it('uses the same {placeholders} as English', () => {
        for (const [key, enValue] of english) {
          expect(placeholders(leaves.get(key) ?? ''), `${lang}:${key}`).toEqual(
            placeholders(enValue),
          );
        }
      });

      it('has no empty strings', () => {
        for (const [key, value] of leaves) {
          expect(value.trim(), `${lang}:${key}`).not.toBe('');
        }
      });
    });
  }
});

describe('resolveLanguage', () => {
  it.each([
    ['ja', 'ja'],
    ['ja-JP', 'ja'],
    ['de-DE', 'de'],
    ['de_AT', 'de'],
    ['NL', 'nl'],
    ['es-419', 'es'],
    ['it-CH', 'it'],
    ['fr-FR', 'en'],
    ['', 'en'],
    [undefined, 'en'],
  ])('%s -> %s', (input, expected) => {
    expect(resolveLanguage(input)).toBe(expected);
  });
});

describe('helpers', () => {
  it('interpolates placeholders and keeps unknown ones', () => {
    expect(interpolate('Delete "{name}" {x}', { name: 'a.pdf' })).toBe('Delete "a.pdf" {x}');
  });

  it('selects plural forms', () => {
    const forms = defaultTranslations.fileList.selectedCount;
    expect(plural(forms, 1)).toBe('1 item selected');
    expect(plural(forms, 3)).toBe('3 items selected');
    expect(plural(forms, 0)).toBe('0 items selected');
  });

  it('merges overrides over the locale dictionary', () => {
    const t = getTranslations('ja-JP', { toolbar: { upload: 'Hochladen!' } });
    expect(t.toolbar.upload).toBe('Hochladen!');
    expect(t.toolbar.newFolder).toBe('新しいフォルダー');
    // the built-in dictionary is not mutated
    expect(builtInTranslations.ja.toolbar.upload).toBe('アップロード');
  });
});
