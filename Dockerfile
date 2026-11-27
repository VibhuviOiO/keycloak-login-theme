# Keycloak with the Keycloak Login Theme baked in.
# Build after `npm run build` in this directory (the jar is not committed).
FROM quay.io/keycloak/keycloak:26.8.2

COPY dist_keycloak/keycloak-kit-theme.jar /opt/keycloak/providers/keycloak-kit-theme.jar

# Keep the stock entrypoint. Set KC_* environment at deploy time.
