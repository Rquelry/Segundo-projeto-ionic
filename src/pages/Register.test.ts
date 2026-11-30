import { describe, expect, it } from 'vitest';

import { formatPhoneNumber } from './Register';

describe('formatPhoneNumber', () => {
  it('formats an 11-digit mobile number with parentheses', () => {
    expect(formatPhoneNumber('11987654321')).toBe('(11) 98765-4321');
  });

  it('formats a 10-digit landline number', () => {
    expect(formatPhoneNumber('1134567890')).toBe('(11) 3456-7890');
  });

  it('removes non-digits and limits the number to 11 digits', () => {
    expect(formatPhoneNumber('(11) 98765-432199')).toBe('(11) 98765-4321');
  });
});
