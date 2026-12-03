import { useLegalLinks as reactUseLegalLinks } from '@c15t/react';
import { describe, expect, test } from 'vitest';

import { useLegalLinks } from '../index';

describe('@c15t/nextjs legal links entry', () => {
	test('re-exports useLegalLinks from the React adapter', () => {
		expect(useLegalLinks).toBe(reactUseLegalLinks);
	});
});
