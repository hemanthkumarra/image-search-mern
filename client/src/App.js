// client/src/App.js
import React, { useEffect, useState } from 'react';
import api from './api';
import AuthButtons from './components/AuthButtons';
import SearchBar from './components/SearchBar';
import ImageGrid from './components/ImageGrid';
import TopSearches from './components/TopSearches';
import HistoryPanel from './components/HistoryPanel';

function App() {
  const [me, setMe] = useState(null);
  const [images, setImages] = useState([]);

  useEffect(() => {
    let mounted = true;
    api.get('/api/me').then(res => { if (mounted) setMe(res.data.user); }).catch(()=> { if (mounted) setMe(null); });
    return () => { mounted = false; };
  }, []);

  return (
    <div
  style={{
    padding: 20,
    maxWidth: 1000,
    margin: '0 auto',
    minHeight: '100vh',
    background: '#f0f8ff',
    fontFamily: 'Poppins, Arial, sans-serif'
  }}
>
<header style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <h2 style={{ margin: 0 }}>🖼️ Image Search App</h2>
        <div style={{ fontSize: 14 }}>{me ? `Signed in as ${me.name || me.email}` : 'Not signed in'}</div>
      </header>

      <AuthButtons user={me} />

      <TopSearches />

      {me ? <SearchBar onResults={setImages} /> : <p>Please log in to search images.</p>}

      <div style={{ display: 'flex', gap: 20, marginTop: 20 }}>
        <div style={{ flex: 1 }}>
          <ImageGrid images={images} />
        </div>
        <div style={{ width: 300 }}>
          <HistoryPanel />
        </div>
      </div>
    </div>
  );
}

export default App;
