import { describe, expect, it } from 'vitest';

import { cn } from '@/app/utils/cn';

describe('cn', () => {
  it('merges conditional class names and resolves Tailwind conflicts', () => {
    expect(cn('p-2', false, null, undefined, 'p-4', 'text-primary-500')).toBe(
      'p-4 text-primary-500',
    );
  });
});
