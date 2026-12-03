import type { Metadata, Viewport } from 'next';
import { Be_Vietnam_Pro, Geist_Mono } from 'next/font/google';
import Link from 'next/link';
import AuthLink from '@/components/AuthLink';
import CartLink from '@/components/CartLink';
import { container } from '@/lib/ui';
import './globals.css';

// Phông được thiết kế cho tiếng Việt; 900 chỉ dùng cho logo
const beVietnam = Be_Vietnam_Pro({
  variable: '--font-be-vietnam',
  subsets: ['latin', 'vietnamese'],
  weight: ['400', '500', '600', '900'],
});

// Mono cho mã đơn và số thứ tự
const geistMono = Geist_Mono({
  variable: '--font-geist-mono',
  subsets: ['latin'],
});

export const metadata: Metadata = {
  title: 'BrewLite',
  description: 'Đặt đồ uống trước, trả không tiền mặt, nhận ly tại quầy',
};

export const viewport: Viewport = {
  themeColor: '#0f0f10',
};

export default function RootLayout({ children }: LayoutProps<'/'>) {
  return (
    <html lang="vi" className={`${beVietnam.variable} ${geistMono.variable} h-full antialiased`}>
      <body className="flex min-h-full flex-col">
        <header className="sticky top-0 z-30 border-b border-line bg-deep">
          <div className={`${container} flex h-16 items-center justify-between gap-2 min-[360px]:gap-4`}>
            <Link
              href="/"
              className="shrink-0 rounded-md bg-accent px-2.5 py-1.5 text-base leading-none max-[359px]:px-2 max-[359px]:text-sm sm:px-3 sm:text-lg font-black tracking-wide text-accent-ink uppercase"
            >
              BrewLite
            </Link>
            <nav className="flex items-center gap-0.5 text-sm sm:gap-2">
              <AuthLink />
              <CartLink />
            </nav>
          </div>
        </header>
        <div className="flex flex-1 flex-col">{children}</div>
      </body>
    </html>
  );
}
