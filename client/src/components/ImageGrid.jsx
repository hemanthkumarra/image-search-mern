// client/src/components/ImageGrid.jsx
import React from 'react';

export default function ImageGrid({ images=[] }) {
  if (!images || images.length === 0) return null;
  return (
    <div style={{
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))',
      gap: 10
    }}>
      {images.map(img => (
        <div key={img.id} style={{ overflow: 'hidden', borderRadius: 8 }}>
          <img src={img.urls?.small || img.urls?.thumb || img.url} alt={img.alt_description || ''} style={{ width: '100%', display: 'block' }} />
        </div>
      ))}
    </div>
  );
}
