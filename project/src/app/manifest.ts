
import { MetadataRoute } from 'next';

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: 'SaveYour | Stress-free Savings',
    short_name: 'SaveYour',
    description: 'Simple tools to help you save for what matters most.',
    start_url: '/',
    display: 'standalone',
    background_color: '#ffffff',
    theme_color: '#2E7D32',
    icons: [
      {
        src: '/icon',
        sizes: 'any',
        type: 'image/png',
      },
      {
        src: '/apple-icon',
        sizes: '180x180',
        type: 'image/png',
      },
    ],
  };
}
