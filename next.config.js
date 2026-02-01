const isProd = process.env.NODE_ENV === 'production';

const nextConfig = {
  output: 'export',
  images: { unoptimized: true },
  basePath: isProd ? '/koshursafar' : '',
  assetPrefix: isProd ? '/koshursafar/' : '',
};

module.exports = nextConfig;
