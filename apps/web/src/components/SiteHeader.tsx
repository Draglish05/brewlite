import Link from 'next/link';
import type { ReactNode } from 'react';
import { BeanIcon } from './icons';

// Thanh tiêu đề trong khung olive: chữ BREWLITE bên trái, dấu hạt cà phê ở giữa, phần phải tùy trang
export default function SiteHeader({ right }: { right: ReactNode }) {
  return (
    <header className="grid grid-cols-[1fr_auto_1fr] items-center gap-4 border-b border-line-strong px-4 py-4 sm:px-8 sm:py-5">
      <Link
        href="/"
        className="justify-self-start text-[11px] font-light tracking-[0.3em] whitespace-nowrap text-fg sm:tracking-[0.4em] transition-opacity duration-200 hover:opacity-70 sm:text-xs"
      >
        BREWLITE
      </Link>
      <Link
        href="/"
        aria-label="Trang đầu BrewLite"
        className="text-fg transition-opacity duration-200 hover:opacity-70"
      >
        <BeanIcon width={26} height={26} strokeWidth={1.2} />
      </Link>
      <div className="flex items-center justify-self-end gap-3 sm:gap-5">{right}</div>
    </header>
  );
}

// Nút chỉ để trình bày: sáng lên khi rê chuột, bấm không dẫn đi đâu
export function InertButton({ children, active = false }: { children: ReactNode; active?: boolean }) {
  return (
    <button
      type="button"
      className={`text-[11px] font-light tracking-[0.25em] whitespace-nowrap uppercase transition-colors duration-200 hover:text-fg sm:text-xs ${
        active ? 'text-fg' : 'text-fg-2'
      }`}
    >
      {children}
    </button>
  );
}
