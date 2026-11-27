# Configuration

## Compose

Copy `.env.example`, set a strong database password, then:

```bash
docker compose up -d
```

Keycloak listens on `KEYCLOAK_PORT` and uses PostgreSQL.

## Keycloak hostname

```bash
KEYCLOAK_PUBLIC_URL=https://login.example.com
```

Behind TLS, set:

```text
KC_PROXY_HEADERS=xforwarded
```

## Theme selection

The jar provides the `kit` login theme. Set it per realm:

```text
Realm settings → Themes → Login theme → kit
```

## Optional account theme

This repository does not ship an account console theme. Use Keycloak's account console or install Identity Console for the custom account/admin experience.
