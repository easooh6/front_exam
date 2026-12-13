const API_SOURCE = '/api/:path*';
const ALLOWED_METHODS = 'GET';
const ANY_ORIGIN = '*';

const nextConfig = {
  async headers() {
    return [
      {
        source: API_SOURCE,
        headers: [
          {
            key: 'Access-Control-Allow-Origin',
            value: process.env.CLIENT_ORIGIN || ANY_ORIGIN,
          },
          { key: 'Access-Control-Allow-Methods', value: ALLOWED_METHODS },
        ],
      },
    ];
  },
};

export default nextConfig;
