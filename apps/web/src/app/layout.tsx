import type { Metadata, Viewport } from 'next';
import { Be_Vietnam_Pro, Playfair_Display } from 'next/font/google';
import SiteFooter from '@/components/SiteFooter';
import './globals.css';

// Chữ giao diện: sans được thiết kế cho tiếng Việt, có nét mảnh 300 cho chữ nhỏ
const beVietnam = Be_Vietnam_Pro({
  variable: '--font-be-vietnam',
  subsets: ['latin', 'vietnamese'],
  weight: ['300', '400', '500', '600'],
});

// Chữ tiêu đề: serif nét đậm nhạt như ảnh mẫu, có dấu tiếng Việt và kiểu nghiêng
const playfair = Playfair_Display({
  variable: '--font-playfair',
  subsets: ['latin', 'vietnamese'],
  weight: ['400', '500', '600', '700'],
  style: ['normal', 'italic'],
});

export const metadata: Metadata = {
  title: 'BrewLite',
  description: 'Đặt cà phê trước, trả không tiền mặt, nhận ly tại quầy',
};

export const viewport: Viewport = {
  themeColor: '#080807',
};

export default function RootLayout({ children }: LayoutProps<'/'>) {
  return (
    <html lang="vi" className={`${beVietnam.variable} ${playfair.variable} antialiased`}>
      <body className="flex min-h-svh flex-col">
        {/* Khung xanh rêu giữa nền đen, rộng khoảng 95% màn hình, bo góc trên như ảnh mẫu */}
        <div className="mx-auto mt-3 flex w-[calc(100%-24px)] flex-1 flex-col overflow-hidden rounded-t-2xl border border-b-0 border-white/8 bg-bg sm:mt-[2vw] sm:w-[95%]">
          {children}
        </div>
        <SiteFooter />
      </body>
    </html>
  );
}
