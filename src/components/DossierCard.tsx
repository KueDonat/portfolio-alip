import React from 'react';

interface DossierCardProps {
  title: string;
  children: React.ReactNode;
  style?: React.CSSProperties;
  stamp?: string;
}

export default function DossierCard({ title, children, style, stamp }: DossierCardProps) {
  return (
    <div style={{ position: 'relative', marginBottom: '3rem', ...style }}>
      {/* Folder Tab */}
      <div style={{
        display: 'inline-block',
        backgroundColor: 'var(--color-folder)',
        border: 'var(--border-ink)',
        borderBottom: 'none',
        padding: '0.5rem 1.5rem',
        borderRadius: '8px 8px 0 0',
        fontFamily: 'var(--font-serif)',
        fontWeight: 'bold',
        fontSize: '1.2rem',
        textTransform: 'uppercase',
        position: 'relative',
        zIndex: 2,
        marginLeft: '1rem',
        boxShadow: 'inset 0 2px 4px rgba(255,255,255,0.5)'
      }}>
        {title}
      </div>

      {/* Main Folder Body */}
      <div style={{
        backgroundColor: 'var(--color-folder)',
        border: 'var(--border-ink)',
        padding: '2rem',
        position: 'relative',
        zIndex: 1,
        boxShadow: 'var(--shadow-paper)',
        marginTop: '-2px'
      }}>
        {stamp && (
          <div className="stamp" style={{ position: 'absolute', top: '10px', right: '20px' }}>
            {stamp}
          </div>
        )}
        
        {/* Paper pinned inside */}
        <div style={{
          backgroundColor: 'var(--color-paper)',
          padding: '2rem',
          border: '1px solid var(--color-ink-light)',
          boxShadow: 'inset 0 0 20px rgba(0,0,0,0.05)',
          position: 'relative'
        }}>
          <div className="paperclip"></div>
          {children}
        </div>
      </div>
    </div>
  );
}
