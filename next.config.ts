import type { NextConfig } from 'next';

// Every page is plain HTML in out/, so any static host can serve it.
const config: NextConfig = { output: 'export', reactStrictMode: true };

export default config;
