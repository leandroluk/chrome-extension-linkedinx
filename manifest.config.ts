import {defineManifest} from '@crxjs/vite-plugin';
import packageJson from './package.json';

export default defineManifest({
  manifest_version: 3,
  name: 'LinkedIn Extension',
  version: packageJson.version,
  description: 'LinkedIn extension to ensure you never miss an opportunity.',
  permissions: ['storage', 'tabs', 'scripting', 'unlimitedStorage'],
  host_permissions: ['https://www.linkedin.com/*'],
  icons: {
    '16': 'icons/icon-16.png',
    '32': 'icons/icon-32.png',
    '48': 'icons/icon-48.png',
    '128': 'icons/icon-128.png',
  },
  action: {
    default_popup: 'src/index.html',
    default_icon: {
      '16': 'icons/icon-16.png',
      '32': 'icons/icon-32.png',
      '48': 'icons/icon-48.png',
      '128': 'icons/icon-128.png',
    },
  },
  background: {
    service_worker: 'src/presentation/worker/index.ts',
  },
  content_scripts: [{
    matches: ['https://www.linkedin.com/jobs/search/*'],
    js: ['src/presentation/content/index.ts'],
  }],
});
