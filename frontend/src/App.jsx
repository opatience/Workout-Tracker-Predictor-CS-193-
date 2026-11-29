import React from 'react';
import Login from './Login.jsx';
import Templates from './Templates.jsx';

export default function App() {
  if (window.location.pathname === '/login') return <Login />;
  if (window.location.pathname === '/templates') return <Templates />;

  return (
    <main className="landing">
      <h1>Welcome to <span>Workout Predictor</span></h1>
      <div className="actions">
        <a className="button" href="/login?mode=signup">Sign up</a>
        <a className="button secondary" href="/login?mode=login">Log in</a>
      </div>
    </main>
  );
}
