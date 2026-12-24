import type { MetadataRoute } from 'next';
import { BUSINESS_NAME } from '@/constants/contact';

export const dynamic = 'force-static';

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: `${BUSINESS_NAME} Montréal`,
    short_name: BUSINESS_NAME,
    start_url: '/',
    display: 'browser',
    background_color: '#FDF8F3',
    theme_color: '#056838',
    icons: [
      { src: '/images/icon-192.png', sizes: '192x192', type: 'image/png' },
      { src: '/images/icon-512.png', sizes: '512x512', type: 'image/png' },
    ],
  };
}
