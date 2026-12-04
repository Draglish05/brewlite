'use client';

import Link from 'next/link';
import { useHydrated } from '@/lib/useHydrated';
import { useCart } from '@/store/cart';
import { BagIcon } from './icons';

// Icon giỏ hàng góc phải, số món hiện ở chấm tròn khi giỏ có món
export default function CartLink() {
  const hydrated = useHydrated();
  const items = useCart((state) => state.items);

  let count = 0;
  if (hydrated) {
    for (const item of items) {
      count += item.qty;
    }
  }

  return (
    <Link
      href="/cart"
      aria-label={`Giỏ hàng, ${count} món`}
      className="relative flex size-10 items-center justify-center text-fg-2 transition-colors duration-200 hover:text-fg"
    >
      <BagIcon width={22} height={22} />
      {count > 0 && (
        <span
          key={count}
          className="bump absolute top-1 right-0.5 flex h-5 min-w-5 items-center justify-center rounded-full bg-accent px-1 text-[11px] font-medium text-accent-ink tabular-nums"
        >
          {count}
        </span>
      )}
    </Link>
  );
}
