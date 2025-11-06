// client/src/components/TopSearches.jsx
import React, { useEffect, useState } from 'react';
import api from '../api';

export default function TopSearches() {
  const [top, setTop] = useState([]);

  useEffect(() => {
    let mounted = true;
    api.get('/api/top-searches').then(res => {
      if (!mounted) return;
      setTop(res.data || []);
    }).catch(() => setTop([]));
    return () => { mounted = false; };
  }, []);

  if (!top || top.length === 0) return null;
  return (
    <div style={{ marginTop: 12, padding: 8, background: '#f2f4f8', borderRadius: 8 }}>
      <strong>Top searches: </strong>
      {top.map(t => <span key={t.term} style={{ marginLeft: 8 }}>{t.term} ({t.count})</span>)}
    </div>
  );
}
