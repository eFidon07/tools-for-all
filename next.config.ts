import type { NextConfig } from 'next';

// Every page is plain HTML in dist/, so any static host can serve it.
const config: NextConfig = { output: 'export', distDir: 'dist', reactStrictMode: true };

export default config;
