'use client';

import type { LegalLinks } from '@c15t/core';
import { useContext } from 'react';

import { V3UIConfigContext } from '~/ui-config-context';

/**
 * Legal links configured on the consent provider.
 *
 * @remarks
 * Reads `options.legalLinks` from the nearest `ConsentProvider` (or
 * `ConsentRoot` in Next.js). The value is provider configuration, not consent
 * state, so the hook does not subscribe to the kernel and re-renders only when
 * the provider's configuration changes.
 *
 * @returns The configured legal links, or `undefined` when none are set.
 *
 * @example
 * ```tsx
 * import { useLegalLinks } from 'c15t/next';
 *
 * function LegalLinks() {
 *   const legalLinks = useLegalLinks();
 *   return legalLinks?.privacyPolicy ? (
 *     <a href={legalLinks.privacyPolicy.href}>Privacy policy</a>
 *   ) : null;
 * }
 * ```
 *
 * @public
 */
export const useLegalLinks = function useLegalLinks(): LegalLinks | undefined {
	return useContext(V3UIConfigContext).legalLinks;
};
