import type { MetadataRoute } from 'next';
import { BASE_PATH, SITE_DESCRIPTION, SITE_NAME } from '@/content/site';

export const dynamic = 'force-static';

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: SITE_NAME,
    short_name: SITE_NAME,
    description: SITE_DESCRIPTION,
    start_url: `${BASE_PATH}/`,
    display: 'browser',
    background_color: '#f6f7f4',
    theme_color: '#c8f169',
    icons: [192, 512].map((size) => ({ src: `${BASE_PATH}/icons/icon-${size}.png`, sizes: `${size}x${size}`, type: 'image/png' })),
  };
}
