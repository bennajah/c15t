import type { LegalLinks } from '@c15t/core';
import type { ReactNode } from 'react';
import { useMemo, useState } from 'react';
import { describe, expect, test } from 'vitest';
import { render, renderHook } from 'vitest-browser-react';

import { V3UIConfigContext } from '~/ui-config-context';

import { useLegalLinks } from '../../index';
import { useLegalLinks as useLegalLinksDirect } from '../use-legal-links';

const configuredLinks: LegalLinks = {
	cookiePolicy: { href: '/cookie-policy' },
	privacyPolicy: { href: '/privacy-policy', label: 'Privacy policy' },
	termsOfService: {
		href: '/terms-of-service',
		rel: 'nofollow',
		target: '_self',
	},
};

const LegalLinksWrapper = ({
	children,
	links,
}: {
	children: ReactNode;
	links?: LegalLinks;
}) => {
	const value = useMemo(() => ({ legalLinks: links }), [links]);

	return (
		<V3UIConfigContext.Provider value={value}>
			{children}
		</V3UIConfigContext.Provider>
	);
};

const withLegalLinks = function withLegalLinks(links?: LegalLinks) {
	const Wrapper = ({ children }: { children: ReactNode }) => (
		<LegalLinksWrapper links={links}>{children}</LegalLinksWrapper>
	);

	return Wrapper;
};

const Reader = () => {
	const legalLinks = useLegalLinks();

	return (
		<output data-testid="privacy-href">
			{legalLinks?.privacyPolicy?.href ?? 'none'}
		</output>
	);
};

const Harness = () => {
	const [legalLinks, setLegalLinks] = useState<LegalLinks | undefined>(
		configuredLinks
	);
	const value = useMemo(() => ({ legalLinks }), [legalLinks]);

	return (
		<>
			<button
				type="button"
				onClick={() => setLegalLinks({ privacyPolicy: { href: '/privacy' } })}
			>
				Change configuration
			</button>
			<V3UIConfigContext.Provider value={value}>
				<Reader />
			</V3UIConfigContext.Provider>
		</>
	);
};

describe('useLegalLinks', () => {
	test('returns the links configured on the nearest provider', async () => {
		const { result } = await renderHook(() => useLegalLinksDirect(), {
			wrapper: withLegalLinks(configuredLinks),
		});

		expect(result.current).toEqual(configuredLinks);
	});

	test('returns undefined when the provider configures no legal links', async () => {
		const { result } = await renderHook(() => useLegalLinksDirect(), {
			wrapper: withLegalLinks(),
		});

		expect(result.current).toBeUndefined();
	});

	test('updates when the provider configuration changes', async () => {
		const { getByTestId, getByRole } = await render(<Harness />);

		await expect
			.element(getByTestId('privacy-href'))
			.toHaveTextContent('/privacy-policy');

		await getByRole('button', { name: 'Change configuration' }).click();

		await expect
			.element(getByTestId('privacy-href'))
			.toHaveTextContent('/privacy');
	});

	test('is exported from the package entry point', () => {
		expect(useLegalLinks).toBe(useLegalLinksDirect);
	});
});
