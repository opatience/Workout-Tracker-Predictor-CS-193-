import React from 'react';
import Templates from './Templates.jsx';

export default function App() {
  if (window.location.pathname === '/templates') return <Templates />;

  return (
    <main className="landing">
      <h1>Welcome to <span>Workout Predictor</span></h1>
      <div className="actions">
        <a className="button" href="/templates">Sign up</a>
        <a className="button secondary" href="/templates">Log in</a>
      </div>
    </main>
  );
}
