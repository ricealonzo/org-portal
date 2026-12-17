# Token flow: Authorization Code + PKCE

## The 9 steps

1. **Browser → React:**
    The user clicks on login. 

2. **React → Keycloak:**
    React creates a verifier to keep and a code challenge to send to Keycloak. The code challenge is the verifier hashed. 

3. **User → Keycloak's login page:**
    The user is redirected to login on Keycloak's page. The user types their username and password there. React never sees the password.

4. **Keycloak → React:** 
    Keycloak redirects the user back to React with a one-time authorization code in the URL. It can only go to an address on the Valid redirect URIs list.

5. **React → Keycloak:**
    React sends the authorization code plus the code verifier (the original secret) to Keycloak's token endpoint.

6. **Keycloak → React:**
    Keycloak hashes the code verifier and compares it to the code challenge it saved in step 2. If they match, it sends back the tokens (access, refresh and ID tokens).

7. **React → API:**
     React calls the API with the access token in the header: Authorization: Bearer <token>.

8. **API → Keycloak:**
    The API downloads Keycloak's public keys from the jwks_uri (a JSON Web Key Set) and caches them.

9. **API → React:** 
    The API checks the issuer (iss matches the org-portal realm), the signature (using the public key the kid points to) and the expiration (exp). If all pass, it sends back the user's data.

## What's in a token

A token has three parts: header.payload.signature

**Header**
- `alg`:  The cryptographic algorithm used to sign the token (RS256 for RSA Signature with SHA-256) so the receiving app knows how to verify it.

- `kid`: The key ID. It tells the API which public key (from the jwks_uri) to use to check the signature.

**Payload**
- `iss`: the issuer, the org-portal realm that made and signed the token.

- `azp`: the client that asked for the token (org-portal-web).

- `preferred_username`: the user the token belongs to.

- `exp`: when the access token expires, as a Unix timestamp (seconds since Jan 1, 1970). The API rejects the token after that time.

## What I learned doing it by hand

- Authorization codes: The authorization code is a one-time code Keycloak sends to React in the URL. It expires in about 60 seconds. If you're too slow, or reuse it, Keycloak returns invalid_grant.

- The token request is a POST because: The token request is a POST so the code and verifier travel in the request body instead of the URL, where they could be saved in browser history or server logs.

- `&` in the shell: Unquoted, & runs the command before it in the background, so a URL with & in it gets split into separate commands. Inside quotes, & is just a character.

- Single vs double quotes: single quotes treat everything inside as a character, even & and $. Double quotes also protect & from backgrounding the process. They also allow interpolation "$AUTH_CODE".





