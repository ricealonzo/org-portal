import { useEffect, useState } from 'react';
import keycloak, { initKeycloak } from './keycloak';

export default function App() {
  const [ready, setReady] = useState(false);
  const [loggedIn, setLoggedIn] = useState(false);
  const [error, setError] = useState(null);

  // When the page loads, wait for Keycloak to finish starting up
  useEffect(() => {
    initKeycloak
      .then((authenticated) => {
        setLoggedIn(authenticated);
        setReady(true);
      })
      .catch((err) => {
        console.error(err);
        setError('Could not reach Keycloak. Is it running?');
      });
  }, []);

  if (error) return <p>{error}</p>;
  if (!ready) return <p>Loading...</p>;

  if (!loggedIn) {
    return (
      <main>
        <h1>Org Portal</h1>
        <button onClick={() => keycloak.login()}>Log in</button>
      </main>
    );
  }

  const user = keycloak.idTokenParsed; // the ID token: who logged in
  const expires = new Date(keycloak.tokenParsed.exp * 1000).toLocaleTimeString();

  return (
    <main>
      <h1>Welcome, {user.preferred_username}</h1>
      <p>Email: {user.email}</p>
      <p>Your access token expires at {expires}</p>
      <button onClick={() => keycloak.logout({ redirectUri: 'http://localhost:5173/' })}>
        Log out
      </button>
    </main>
  );
}