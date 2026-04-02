import 'reflect-metadata';

import './globals.css';

import './infrastructure';

import './application';

import React from 'react';
import ReactDOM from 'react-dom/client';
import {container} from 'tsyringe';
import {BrokerPort} from './domain/_shared/ports';
import App from './presentation/ui/App';
import {ExtractionProvider} from './presentation/ui/contexts/extraction';

const brokerPort = container.resolve<BrokerPort>('BrokerPort')

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <ExtractionProvider brokerPort={brokerPort}>
      <App />
    </ExtractionProvider>
  </React.StrictMode>,
);