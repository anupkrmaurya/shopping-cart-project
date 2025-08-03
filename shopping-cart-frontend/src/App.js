import React, { useState } from 'react';
import Login from './Login';
import Items from './Items';
import Toolbar from './Toolbar';

export default function App() {
  const [token, setToken] = useState(null);

  return (
    <div style={{ maxWidth: 420, margin: '40px auto', padding: 20 }}>
      {!token ? (
        <Login setToken={setToken} />
      ) : (
        <>
          <Toolbar token={token} setToken={setToken} />
          <Items token={token} />
        </>
      )}
    </div>
  );
}
