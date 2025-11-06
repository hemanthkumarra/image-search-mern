// client/src/components/AuthButtons.jsx
import React from 'react';

export default function AuthButtons({ user }) {
  return (
    <div style={{ display: 'flex', gap: 12, marginTop: 12 }}>
      {!user ? (
        <>
          <a href="http://localhost:5000/auth/google"><button style={{ background: '#FBBC05', color: '#fff' }}>Login with Google</button></a>
          <a href="http://localhost:5000/auth/github"><button style={{ background: '#666666', color: '#fff' }}>Login with GitHub</button></a>
          <a href="http://localhost:5000/auth/facebook">
            <button style={{ background: '#4267B2', color: '#fff' }}>Login with Facebook</button>
          </a>
        </>
      ) : (
        <a href="http://localhost:5000/auth/logout"><button>Logout</button></a>
      )}
    </div>
  );
}
