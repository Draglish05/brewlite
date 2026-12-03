'use client';

import Link from 'next/link';
import { useHydrated } from '@/lib/useHydrated';
import { useCart } from '@/store/cart';
import { BagIcon } from './icons';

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
      className="inline-flex h-9 items-center gap-2 rounded-lg px-2 text-fg-2 sm:px-3 transition-colors duration-150 hover:bg-raised hover:text-fg"
    >
      <BagIcon />
      <span className="hidden sm:inline">Giỏ hàng</span>
      <span
        key={count}
        className={`bump inline-flex h-5 min-w-5 items-center justify-center rounded-md px-1.5 text-xs font-medium tabular-nums ${
          count > 0 ? 'bg-accent-soft text-accent' : 'bg-raised text-fg-3'
        }`}
      >
        {count}
      </span>
    </Link>
  );
}
