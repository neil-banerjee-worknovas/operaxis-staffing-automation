import React from 'react';

interface A4PageProps {
  children: React.ReactNode;
  scale?: number;
}

export function A4Page({ children, scale = 1 }: A4PageProps) {
  return (
    <div 
      className="relative mx-auto shadow-2xl border border-neutral-200 bg-white select-none"
      style={{ 
        width: '210mm', 
        height: '297mm', 
        transform: `scale(${scale})`, 
        transformOrigin: 'top left' 
      }}
    >
      <div 
        className="absolute inset-0 preview-surface" 
        style={{ padding: '20mm 18mm' }}
      >
        {children}
      </div>
    </div>
  );
}