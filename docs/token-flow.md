# Token flow: Authorization Code + PKCE

## The 9 steps

1. **Browser → React:**
    The user clicks on login. 

2. **React → Keycloak:**
    react creates a verifier to keep and a code challenge to send to Keycloak. The code challenge is the verifier hashed. 

3. **user → Keycloak's login page:**
    the user is redirected to login on Keycloaks page. 

4. **Keycloak → React:** 
    Keycloak redirects the user back to React with a one-time authorization code in the URL. It can only go to an address on the Valid redirect URIs list.

5. **React → Keycloak:**
    React sends the authorization code plus the code verifier (the original secret) to Keycloak's token endpoint.

6. **Keycloak → React:**
    Keycloak hashes the code verifier and compares it to the code challenge it saved in step 2. If they match, it sends back the tokens (access, refresh and ID tokens)." >> docs/token-flow.md

7. **React → API:**
     React calls the API with the access token in the header: Authorization: Bearer <token>.

8. **API → Keycloak:**
    The API downloads Keycloak's public keys from the jwks_uri (a JSON Web Key Set) and caches them.

9. **API → React:** 
    The API checks the issuer (iss matches the org-portal realm), the signature (using the public key the kid points to) and the expiration (exp). If all pass, it sends back the user's data.