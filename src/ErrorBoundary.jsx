import React from 'react';

export class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { error: null };
  }

  static getDerivedStateFromError(error) {
    return { error };
  }

  render() {
    if (this.state.error) {
      return (
        <div style={{
          minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center',
          background: '#f0eee9', padding: 40,
        }}>
          <div style={{ maxWidth: 390, width: '100%' }}>
            <div style={{
              fontFamily: '"JetBrains Mono", monospace', fontSize: 9, letterSpacing: '0.2em',
              textTransform: 'uppercase', color: '#991b1b', marginBottom: 12,
            }}>Something went wrong</div>
            <div style={{
              fontFamily: '"Archivo", sans-serif', fontSize: 22, fontWeight: 800,
              letterSpacing: '-0.03em', lineHeight: 1.1, color: '#000', marginBottom: 20,
            }}>The app encountered an error.</div>
            <button
              onClick={() => { localStorage.removeItem('mk_v1'); window.location.reload(); }}
              style={{
                padding: '14px 20px', background: '#000', color: '#fff',
                border: '1px solid #000', cursor: 'pointer',
                fontFamily: '"Archivo", sans-serif', fontSize: 12, fontWeight: 700,
                letterSpacing: '0.08em', textTransform: 'uppercase',
              }}
            >
              Reset and reload
            </button>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}
