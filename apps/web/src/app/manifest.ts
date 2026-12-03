import type { MetadataRoute } from 'next';

// Thông tin để cài BrewLite lên màn hình chính điện thoại (PWA)
export default function manifest(): MetadataRoute.Manifest {
  return {
    name: 'BrewLite',
    short_name: 'BrewLite',
    description: 'Đặt đồ uống trước, trả không tiền mặt, nhận ly tại quầy',
    start_url: '/',
    display: 'standalone',
    background_color: '#141415',
    theme_color: '#0f0f10',
    icons: [{ src: '/icon.svg', sizes: 'any', type: 'image/svg+xml' }],
  };
}
