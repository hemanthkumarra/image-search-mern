// client/src/components/SearchBar.jsx
import React, { useState } from 'react';
import api from '../api';

export default function SearchBar({ onResults }) {
  const [term, setTerm] = useState('');
  const [loading, setLoading] = useState(false);

  const submit = async (e) => {
    e.preventDefault();
    if (!term.trim()) return;
    setLoading(true);
    try {
      const res = await api.post('/api/search', { term });
      const results = res.data.results || res.data || [];
      onResults(results);
    } catch (err) {
      alert('Error fetching images (login required?).');
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={submit} style={{ marginTop: 16 }}>
      <input value={term} onChange={e => setTerm(e.target.value)} placeholder="Search images..." style={{ padding: 8, width: 300 }} />
      <button style={{ marginLeft: 8 }} disabled={loading}>{loading ? 'Searching...' : 'Search'}</button>
    </form>
  );
}
