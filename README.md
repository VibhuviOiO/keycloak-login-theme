# Keycloak Login Theme

A Keycloakify login theme in React, Tailwind CSS and shadcn/ui.

Product: **Keycloak Login Theme by VibhuviOiO**.

Docs: [Getting started](docs/getting-started.md) · [Branding](docs/branding.md) · [Configuration](docs/configuration.md) · [Screenshots](docs/screenshots.md).

This repository contains **only** the login theme and a Keycloak image with the theme baked in. It does not contain
the Identity Console account/admin application.

## Artifacts

```text
dist_keycloak/keycloak-kit-theme.jar   Keycloak 26+
vibhuvioio/keycloak-login-theme:26.8.2
```

## Build

```bash
npm ci
npm run typecheck
npm run build
```

The jar is written to `dist_keycloak/keycloak-kit-theme.jar`.

## Branding

The theme reads realm localization keys first:

```text
brandName
brandColor
brandTagline
brandLogoUrl
brandNotice
```

Fallback environment variables:

```text
BRAND_NAME
BRAND_COLOR
BRAND_TAGLINE
BRAND_LOGO_URL
BRAND_NOTICE
```

Set them on Keycloak or create realm localization overrides.

## Compose

```bash
cp .env.example .env
docker compose up -d
```

Set the realm login theme to `kit` after creating the realm.

## Scope

Included: login, OTP, registration, password reset, error pages, branding.

Not included: account center, custom admin, access reviews, SCIM, DSAR, audit UI.

For those, use **Identity Console for Keycloak**.
