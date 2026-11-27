# Multi-stage build: Keycloakify needs Node, Java 17 and Maven.
FROM node:24-bookworm AS build
RUN apt-get update \
 && apt-get install -y --no-install-recommends openjdk-17-jdk-headless maven \
 && rm -rf /var/lib/apt/lists/*
WORKDIR /app
COPY package.json package-lock.json ./
RUN npm ci --no-audit --no-fund
COPY . .
RUN npm run build

FROM quay.io/keycloak/keycloak:26.8.2
COPY --from=build /app/dist_keycloak/keycloak-kit-theme.jar /opt/keycloak/providers/keycloak-kit-theme.jar
# Keep the stock entrypoint. Set KC_* environment at deploy time.
