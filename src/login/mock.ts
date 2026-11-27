import { createGetKcContextMock } from 'keycloakify/login/KcContext';
import { kcEnvDefaults, themeNames } from '../kc.gen';
import type { KcContext, KcContextExtension, KcContextExtensionPerPage } from './KcContext';

const { getKcContextMock } = createGetKcContextMock({
  kcContextExtension: {
    themeName: themeNames[0],
    properties: { ...kcEnvDefaults, BRAND_TAGLINE: 'One account for every app', BRAND_NOTICE: 'For authorised users only.' },
  } satisfies KcContextExtension,
  kcContextExtensionPerPage: {} satisfies KcContextExtensionPerPage,
  overrides: { realm: { displayName: 'Example Org' } },
  overridesPerPage: {},
});

/** Preview only: ?page=login.ftl&error=1 */
export function mockContext(q: URLSearchParams): KcContext {
  const pageId = (q.get('page') ?? 'login.ftl') as KcContext['pageId'];
  const error = q.get('error') === '1';
  return getKcContextMock({
    pageId,
    overrides: error ? { message: { type: 'error', summary: 'Invalid username or password.' }, messagesPerField: undefined } : {},
  } as never) as KcContext;
}
