import 'reflect-metadata'

import '@/infrastructure'

import '@/application'

import {ApplicationListener} from '@/application/listener'
import {container} from 'tsyringe'

// Workaround para auto-reload do HMR do Vite em Chromes com idioma PT-BR.
// O plugin @crxjs espera o erro em inglês ("Extension context invalidated."),
// o que falha em Chrome PT-BR ("O contexto de extensão foi invalidado."),
// gerando spam de "chrome-extension://invalid/" no console.
function handleContextInvalidation(msg: string) {
  if (msg.toLowerCase().includes('invalid')) {
    console.warn('[Vite/CRXJS] Contexto recarregado via Catch.');
    setTimeout(() => location.reload(), 100);
  }
}
window.addEventListener('error', (e) => handleContextInvalidation(e.error?.message || ''));
window.addEventListener('unhandledrejection', (e) => handleContextInvalidation(e.reason?.message || ''));

container.resolve(ApplicationListener).initialize()