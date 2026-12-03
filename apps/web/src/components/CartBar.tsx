'use client';

import Link from 'next/link';
import { formatPrice } from '@/lib/format';
import { buttonPrimary } from '@/lib/ui';
import { useHydrated } from '@/lib/useHydrated';
import { useCart } from '@/store/cart';

// Thanh tóm tắt giỏ dính dưới cùng trang menu (đặt trong MenuView), chỉ hiện khi giỏ đã có món
export default function CartBar() {
  const hydrated = useHydrated();
  const items = useCart((state) => state.items);

  if (hydrated === false || items.length === 0) {
    return null;
  }

  let count = 0;
  let total = 0;
  for (const item of items) {
    count += item.qty;
    total += item.unitPrice * item.qty;
  }

  return (
    <div className="pointer-events-none fixed inset-x-0 bottom-0 z-30 px-4 pb-4">
      <div className="rise pointer-events-auto mx-auto flex max-w-md items-center justify-between gap-4 rounded-2xl border border-line-strong bg-raised py-3 pr-3 pl-5 shadow-[0_8px_24px_rgba(0,0,0,0.4)]">
        <p className="text-sm text-fg-2">
          <span className="tabular-nums">{count}</span> món
          <span className="mx-2 text-fg-3">·</span>
          <span className="font-medium text-fg tabular-nums">{formatPrice(total)}</span>
        </p>
        <Link href="/cart" className={`${buttonPrimary} h-10`}>
          Xem giỏ
        </Link>
      </div>
    </div>
  );
}
