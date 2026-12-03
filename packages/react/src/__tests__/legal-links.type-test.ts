// The hook and the legal links type are public on the same entry point that
// exports the provider, so consumers do not import from `@c15t/core` for it.
import type { LegalLinks, useLegalLinks } from '../index';

const legalLinks: ReturnType<typeof useLegalLinks> = {
	cookiePolicy: { href: '/cookie-policy' },
	privacyPolicy: { href: '/privacy-policy', label: 'Privacy policy' },
	termsOfService: { href: '/terms-of-service', target: '_self' },
};

const typed: LegalLinks | undefined = legalLinks;

void typed;
