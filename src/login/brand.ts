import { useEffect, useState } from 'react';
import type { KcContext } from './KcContext';

const COLOR = /^#[0-9a-fA-F]{3,8}$|^(rgb|hsl|oklch)\(/;
const KEYS = ['brandName', 'brandColor', 'brandTagline', 'brandLogoUrl', 'brandNotice'] as const;
type RealmBrand = Partial<Record<(typeof KEYS)[number], string>>;

export type Brand = { name: string; color: string; tagline: string; logoUrl: string; notice: string };

/**
 * The page's brand: the realm's own brand texts first (Realm settings → Localization → Realm overrides: brandName,
 * brandColor, brandTagline, brandLogoUrl, brandNotice; set per tenant), then Keycloak's BRAND_* environment, then
 * the realm's display name. Realm texts come from Keycloak's public messages endpoint (the one its own account page
 * uses) and are cached for the browser session. `ready` is false while they load (at most 1.5 s).
 */
export function useBrand(kcContext: KcContext): { brand: Brand; ready: boolean } {
  const realm = kcContext.realm.name;
  const cacheKey = `kit-brand:${realm}`;
  const [realmBrand, setRealmBrand] = useState<RealmBrand | undefined>(() => {
    try {
      const cached = sessionStorage.getItem(cacheKey);
      return cached ? (JSON.parse(cached) as RealmBrand) : undefined;
    } catch {
      return undefined;
    }
  });

  useEffect(() => {
    if (realmBrand) return;
    let done = false;
    const finish = (b: RealmBrand) => {
      if (done) return;
      done = true;
      setRealmBrand(b);
      try { sessionStorage.setItem(cacheKey, JSON.stringify(b)); } catch { /* private mode */ }
    };
    const timer = window.setTimeout(() => { done = true; setRealmBrand({}); }, 1500);
    const base = kcContext.url.resourcesPath.split('/resources/')[0];
    fetch(`${base}/resources/${encodeURIComponent(realm)}/login/en`)
      .then((r) => (r.ok ? r.json() : []))
      .then((data: { key: string; value: string }[] | Record<string, string>) => {
        const list = Array.isArray(data) ? data : Object.entries(data).map(([key, value]) => ({ key, value }));
        const b: RealmBrand = {};
        for (const { key, value } of list) if ((KEYS as readonly string[]).includes(key) && value) b[key as keyof RealmBrand] = value;
        finish(b);
      })
      .catch(() => finish({}))
      .finally(() => window.clearTimeout(timer));
    return () => window.clearTimeout(timer);
  }, [cacheKey, kcContext.url.resourcesPath, realm, realmBrand]);

  const p = kcContext.properties;
  const r = realmBrand ?? {};
  const color = r.brandColor || p.BRAND_COLOR;
  return {
    ready: realmBrand !== undefined,
    brand: {
      name: r.brandName || p.BRAND_NAME || kcContext.realm.displayName || realm,
      color: COLOR.test(color) ? color : '#2563eb',
      tagline: r.brandTagline || p.BRAND_TAGLINE,
      logoUrl: r.brandLogoUrl || p.BRAND_LOGO_URL,
      notice: r.brandNotice || p.BRAND_NOTICE,
    },
  };
}
