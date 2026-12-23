import {describe, expect, it} from '@jest/globals';

import {getBarcodeCandidates} from './product-barcode.helpers';

describe('getBarcodeCandidates', () => {
  it('returns the trimmed barcode', () => {
    expect(getBarcodeCandidates(' 9990001069148 ')).toEqual(['9990001069148']);
  });

  it('matches UPC-A with and without the EAN-13 leading zero', () => {
    expect(getBarcodeCandidates('036000291452')).toEqual([
      '036000291452',
      '0036000291452',
    ]);
    expect(getBarcodeCandidates('0036000291452')).toEqual([
      '0036000291452',
      '036000291452',
    ]);
  });

  it('returns no candidates for a blank barcode', () => {
    expect(getBarcodeCandidates('  ')).toEqual([]);
  });
});
