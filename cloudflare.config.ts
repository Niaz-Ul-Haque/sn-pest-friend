import { defineConfig } from 'cf/config';

export default defineConfig({
  worker: {
    name: 'sn-pest-control',
    compatibilityDate: '2027-01-02',
    assets: { notFoundHandling: '404-page' },
    domains: ['www.silvernestpestcontrol.com'],
  },
});
