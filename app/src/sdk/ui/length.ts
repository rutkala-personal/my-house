// Length entry for value boxes: the kernel's parser (kernel/length.ts – sums, products, parentheses, units, Polish
// comma, relative '+52,6') is the single implementation; parseNumber is for angles and counts.
export { parseLength, type ParseLengthResult } from '../../kernel/length';

/** Plain number entry (angles, counts): '90', '-45', '12,5'. */
export function parseNumber(input: string): number | null {
  const s = input.trim().replace(/[\s ]+/g, '').replace(',', '.').replace(/°$/, '');
  if (!/^[+-]?\d*(\.\d+)?$/.test(s) || s === '' || s === '+' || s === '-') return null;
  const v = Number(s);
  return Number.isFinite(v) ? v : null;
}

/** A price as typed. `unclear` = never store it, ask first: `options` are the two prices it can mean (none when it only
 *  has too many decimals). */
export type PriceEntry = { kind: 'empty' } | { kind: 'invalid' } | { kind: 'value'; value: number } | { kind: 'unclear'; options?: [string, string] };

/** Price entry, for price fields only: '1,200.00' is 1200, '1,20' is 1.2, '1200,5' is 1200.5. '1,200' can be 1200 or 1.20,
 *  so it is unclear, and so is any price with more than two decimals. The rule needs no language setting. */
export function readPrice(input: string): PriceEntry {
  const s = input.replace(/\s+/g, '');
  if (!s) return { kind: 'empty' };
  if (/^\d{1,3}(,\d{3})+\.\d{1,2}$/.test(s)) return { kind: 'value', value: Number(s.replace(/,/g, '')) };
  if (!/^(\d+[.,]?\d*|[.,]\d+)$/.test(s)) return { kind: 'invalid' };
  const [whole, decimals = ''] = s.split(/[.,]/), value = Number(`${whole || '0'}.${decimals || '0'}`);
  if (decimals.length <= 2) return { kind: 'value', value };
  return decimals.length === 3 && /^[1-9]\d{0,2}$/.test(whole) ? { kind: 'unclear', options: [whole + decimals, value.toFixed(2)] } : { kind: 'unclear' };
}

/** The question under a price field for an unclear price. */
export const priceQuestion = (p: { options?: [string, string] }): string =>
  (p.options ? `Did you mean ${p.options[0]} or ${p.options[1]}? Type it that way.` : 'A price has at most two decimals. Type it again, e.g. 89.90.');
