// @vitest-environment happy-dom
import { describe, expect, test } from 'vitest';
import mainCss from '../styles/main.css?raw';

describe('Side-by-side grid layout', () => {
  test('keeps the track definition parseable by split-grid', () => {
    // split-grid only understands px, fr, % and auto values; minmax() would
    // make Gutter#drag throw when reading trackValues[aTrack].type.
    expect(mainCss).toMatch(/\.markdown-container\s*\{[^}]*grid-template-columns:\s*1fr 5px 1fr;/);
  });

  test('lets grid items shrink below their content width', () => {
    // Grid items default to min-width: auto. With line wrapping disabled the
    // editor's longest line becomes its min-content width and forces the
    // editor track wider than its share, squeezing the preview into a sliver.
    expect(mainCss).toMatch(/\.markdown-container\s*>\s*\*\s*\{[^}]*min-width:\s*0;/);
  });
});
