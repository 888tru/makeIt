import React from 'react';
import { StatusBar } from './StatusBar.jsx';

export function Frame({ children, fonts, scrollable = true, style = {} }) {
  return (
    <div style={{
      width: '100%', height: '100%',
      background: '#fff',
      position: 'relative', display: 'flex', flexDirection: 'column',
      fontFamily: fonts.body, color: '#000',
      overflow: 'hidden', boxSizing: 'border-box',
      ...style,
    }}>
      <StatusBar fonts={fonts} />
      <div style={{
        flex: 1,
        overflow: scrollable ? 'auto' : 'hidden',
        display: 'flex',
        flexDirection: 'column',
        minHeight: 0,
      }}>
        {children}
      </div>
    </div>
  );
}
