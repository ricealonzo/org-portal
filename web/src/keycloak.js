import Keycloak from 'keycloak-js';

// Who to talk to: the same three things you set up in Lesson 2
const keycloak = new Keycloak({
  url: 'http://localhost:8080',
  realm: 'org-portal',
  clientId: 'org-portal-web',
});

// Start Keycloak once, when the app loads
export const initKeycloak = keycloak.init({
  pkceMethod: 'S256',
  checkLoginIframe: false,
});

// When the access token expires, use the refresh token to get a new one
keycloak.onTokenExpired = () => {
  keycloak.updateToken(30).catch(() => keycloak.login());
};

export default keycloak;