# Branding

## Realm localization

The theme reads:

```text
brandName
brandColor
brandTagline
brandLogoUrl
brandNotice
```

Set them as realm localization overrides. The theme fetches Keycloak's public localized messages endpoint.

## Environment fallback

Keycloak process environment:

```bash
BRAND_NAME="Acme ID"
BRAND_COLOR="#0f6b5c"
BRAND_TAGLINE="One account for Acme"
BRAND_LOGO_URL="https://cdn.example.com/acme.svg"
BRAND_NOTICE="For authorised users only."
```

Precedence:

```text
realm localization
→ BRAND_* environment
→ realm display name
```

## Design rules

- Logo should work on a light card.
- Use a colour with sufficient contrast against white.
- Keep the tagline under 80 characters.
- Do not use the Keycloak name as the customer brand.
