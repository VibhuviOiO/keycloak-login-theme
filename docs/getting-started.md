# Getting started

## Build the JAR

```bash
npm ci
npm run typecheck
npm run build
```

Output:

```text
dist_keycloak/keycloak-kit-theme.jar
```

Requirements: Node 20+, Java 17+, Maven 3.9+.

## Localhost, no DNS

Use `http://localhost:8180` as `KEYCLOAK_PUBLIC_URL`; no DNS or TLS is needed for local development. The bundled `compose.yaml` does exactly that.

## Install with a volume

```yaml
services:
  keycloak:
    image: quay.io/keycloak/keycloak:26.8.2
    volumes:
      - ./dist_keycloak/keycloak-kit-theme.jar:/opt/keycloak/providers/keycloak-kit-theme.jar:ro
```

Start Keycloak, then set:

```text
Realm settings → Themes → Login theme = kit
```

## Use the published image

```bash
docker run -d -p 8180:8080 \
  -e KC_BOOTSTRAP_ADMIN_USERNAME=admin \
  -e KC_BOOTSTRAP_ADMIN_PASSWORD=change-me \
  vibhuvioio/keycloak-login-theme:1.0.0
```

The image includes the theme JAR.

## Verify

1. Open `http://localhost:8180`.
2. Confirm the login page is branded.
3. Check registration, reset and OTP pages.
4. Sign in to the admin console.
