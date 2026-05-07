import React from 'react';
import { Analytics } from '@vercel/analytics/react';
import './App.css';

function App() {
  return (
    <div className="App">
      <header className="App-header">
        <h1>Ambade Agro AI</h1>
        <p>Smart Agriculture Solutions</p>
      </header>
      <Analytics />
    </div>
  );
}

export default App;
