// Set NEXT_PUBLIC_SITE_URL to the real address before building, e.g. https://example.com
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || 'https://example.com').replace(/\/+$/, '');
export const SITE_NAME = 'Sunday Syntax';
export const SITE_TITLE = 'Sunday Syntax — Computer Science, Clearly Explained';
export const SITE_DESCRIPTION = 'Deep, readable guides to computer science and technology: algorithms, systems, the internet, data, AI and security — explained clearly for curious readers everywhere.';

export const absoluteUrl = (path = '/') => `${SITE_URL}${path}`;
export const DEFAULT_IMAGE = absoluteUrl('/og-default.png');
export const BASE_PATH = new URL(SITE_URL).pathname.replace(/\/+$/, '');

// All images are our own generated files in public/ (paths start with "/").
export const imageUrl = (image: string) => absoluteUrl(image);
export const photo = (image: string, _width?: number, _quality?: number) => `${BASE_PATH}${image}`;
export const photoSet = (_image: string, _widths?: number[]) => undefined;
