// client/src/components/HistoryPanel.jsx
import React, { useEffect, useState } from 'react';
import api from '../api';

export default function HistoryPanel() {
  const [history, setHistory] = useState([]);

  useEffect(() => {
    let mounted = true;
    api.get('/api/history').then(res => { if (mounted) setHistory(res.data || []); }).catch(() => setHistory([]));
    return () => { mounted = false; };
  }, []);

  if (!history.length) return (<div style={{ color:'#666' }}>No recent searches</div>);

  return (
    <div>
      <h3 style={{ marginTop:0 }}>Your searches</h3>
      <ul style={{ paddingLeft: 16 }}>
        {history.map(h => <li key={h._id}>{h.term} <small style={{color:'#888'}}>({new Date(h.timestamp).toLocaleString()})</small></li>)}
      </ul>
    </div>
  );
}
