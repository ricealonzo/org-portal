# Org Portal: multi-company login with Keycloak

## Client: org-portal-web

- **Client authentication: Off** Because it would need a client secret, a password the app uses to identify itself. React runs in the browser, where anyone can open dev tools and see the code, so the secret would be exposed.

- **Standard flow: On** Because the app hands the whole login proxess to Keycloak. The user types their password on Keycloak's page, so the app never sees the password.

- **Direct access grants: Off** Because lets the app use its own login form to collect users' credentials, and a bad or hacked app could steal them.

- **PKCE: S256** Because the app creates a one-time secret (the verifier), hashes it, and sends the hash (the code challenge) to Keycloak, which remembers it. If someone steals the authorization code, it doesn't matter, because they would also need the verifier, which only the app has.

- **Valid redirect URI: http://localhost:5173/\*** Because Keycloak will only send users back to this address after login, so a hacker can't trick it into sending a user's authorization code to their own site.