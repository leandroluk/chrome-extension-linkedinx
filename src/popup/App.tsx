import React from 'react';
import {FeatureMenu} from './components/FeatureMenu/FeatureMenu';
import {StatusBar} from './components/StatusBar/StatusBar';

export default function App() {
  return (
    <div style={{width: 320, fontFamily: 'system-ui, sans-serif'}}>
      <StatusBar />
      <FeatureMenu />
    </div>
  );
}
