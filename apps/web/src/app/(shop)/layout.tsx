import Link from 'next/link';
import type { ReactNode } from 'react';
import AuthLink from '@/components/AuthLink';
import CartLink from '@/components/CartLink';
import SiteHeader from '@/components/SiteHeader';

// Các trang đặt món dùng chung thanh tiêu đề: thêm lối vào menu, tài khoản và giỏ hàng
export default function ShopLayout({ children }: { children: ReactNode }) {
  return (
    <>
      <SiteHeader
        right={
          <>
            <Link
              href="/menu"
              className="hidden text-xs font-light tracking-[0.25em] text-fg-2 uppercase transition-colors duration-200 hover:text-fg sm:inline"
            >
              Menu
            </Link>
            <AuthLink />
            <CartLink />
          </>
        }
      />
      <div className="flex flex-1 flex-col">{children}</div>
    </>
  );
}
