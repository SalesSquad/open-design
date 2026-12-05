import { describe, expect, it } from 'vitest';
import { renderTailwindV4Css } from '../src/design-systems/derived-token-outputs.js';

describe('renderTailwindV4Css', () => {
  it('uses inline aliases so utilities resolve source tokens in their own scope', () => {
    const css = renderTailwindV4Css([{ name: '--font-body' }, { name: '--accent' }]);

    expect(css).toContain('@import "./tokens.css";\n\n@theme inline {');
    expect(css).toContain('  --color-accent: var(--accent);');
    expect(css).toContain('  --font-sans: var(--font-body);');
    expect(css).not.toContain('--color-bg:');
  });

  it('keeps canonical source ordering and ignores repeated or unmapped bindings', () => {
    expect(renderTailwindV4Css([
      { name: '--font-body' }, { name: '--unmapped' }, { name: '--accent' }, { name: '--accent' },
    ])).toBe(renderTailwindV4Css([{ name: '--accent' }, { name: '--font-body' }]));
  });
});
