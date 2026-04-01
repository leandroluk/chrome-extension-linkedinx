import './globals.css';

import './infrastructure';

import './application';

import React from 'react';
import ReactDOM from 'react-dom/client';
import {BrokerPort} from './domain/_shared/ports';
import {container} from './infrastructure/_shared';
import App from './presentation/ui/App';
import {ExtractionProvider} from './presentation/ui/contexts/extraction';

const broker = container.resolve<BrokerPort>('BrokerPort')

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <ExtractionProvider broker={broker}>
      <App />
    </ExtractionProvider>
  </React.StrictMode>,
);