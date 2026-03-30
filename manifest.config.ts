import {defineManifest} from '@crxjs/vite-plugin';
import packageJson from './package.json';

export default defineManifest({
  manifest_version: 3,
  name: 'LinkedIn X',
  version: packageJson.version,
  description: 'Extract job listings from LinkedIn into JSON.',
  permissions: ['storage', 'tabs', 'scripting', 'unlimitedStorage'],
  host_permissions: ['https://www.linkedin.com/*'],
  action: {
    default_popup: 'src/popup/index.html',
    default_icon: {
      '16': 'icons/icon-16.png',
      '32': 'icons/icon-32.png',
      '48': 'icons/icon-48.png',
      '128': 'icons/icon-128.png',
    },
  },
  icons: {
    '16': 'icons/icon-16.png',
    '32': 'icons/icon-32.png',
    '48': 'icons/icon-48.png',
    '128': 'icons/icon-128.png',
  },
  background: {
    service_worker: 'src/background/index.ts',
    type: 'module',
  },
  content_scripts: [
    {
      matches: ['https://www.linkedin.com/jobs/search/*'],
      js: ['src/content/index.ts'],
    },
  ],
});
