import React from 'react';
import { TransformWrapper, TransformComponent } from 'react-zoom-pan-pinch';

export default function ImageViewer({ src, alt }) {
  return (
    <div style={{ width: '100%', height: '300px', backgroundColor: '#000', borderRadius: '12px', overflow: 'hidden' }} className="glass-panel">
      <TransformWrapper
        initialScale={1}
        minScale={1}
        maxScale={4}
        centerOnInit={true}
      >
        <TransformComponent wrapperStyle={{ width: '100%', height: '100%' }}>
          <img 
            src={src} 
            alt={alt} 
            style={{ width: '100%', height: '300px', objectFit: 'contain' }}
          />
        </TransformComponent>
      </TransformWrapper>
    </div>
  );
}
