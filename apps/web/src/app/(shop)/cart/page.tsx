'use client';

import Link from 'next/link';
import { MinusIcon, PlusIcon, XIcon } from '@/components/icons';
import { formatPrice } from '@/lib/format';
import { buttonPrimary, buttonSecondary, card, container, pageTitle } from '@/lib/ui';
import { useHydrated } from '@/lib/useHydrated';
import { useCart } from '@/store/cart';

const iconButton =
  'flex size-8 items-center justify-center rounded-lg border border-line bg-raised text-fg-2 transition-colors duration-150 hover:bg-raised-hover hover:text-fg';

export default function CartPage() {
  const hydrated = useHydrated();
  const items = useCart((state) => state.items);
  const setQty = useCart((state) => state.setQty);
  const removeItem = useCart((state) => state.removeItem);

  if (hydrated === false) {
    return <p className="py-24 text-center text-fg-2">Đang tải giỏ hàng</p>;
  }

  if (items.length === 0) {
    return (
      <main className={`${container} py-24 text-center`}>
        <h1 className="font-serif text-3xl font-medium">Giỏ hàng trống</h1>
        <p className="mt-2 text-fg-2">Chọn một món ở menu để bắt đầu</p>
        <Link href="/menu" className={`${buttonPrimary} mt-6`}>
          Xem menu
        </Link>
      </main>
    );
  }

  let count = 0;
  let total = 0;
  for (const item of items) {
    count += item.qty;
    total += item.unitPrice * item.qty;
  }

  return (
    <main className={`${container} rise py-10`}>
      <h1 className={pageTitle}>Giỏ hàng</h1>

      <div className="mt-8 grid items-start gap-6 lg:grid-cols-[minmax(0,1fr)_22rem]">
        <ul className={`${card} divide-y divide-line`}>
          {items.map((item) => (
            <li key={item.key} className="flex flex-wrap items-center gap-x-4 gap-y-3 p-4 sm:p-5">
              <div className="min-w-0 flex-1 basis-48">
                <p className="font-medium">
                  {item.name} <span className="font-normal text-fg-2">· Size {item.size}</span>
                </p>
                <p className="mt-1 text-sm text-fg-3">
                  {item.toppings.length > 0 ? item.toppings.join(', ') : 'Không topping'}
                  <span className="mx-2">·</span>
                  <span className="tabular-nums">{formatPrice(item.unitPrice)} một ly</span>
                </p>
                {item.note && <p className="mt-1 text-sm text-fg-2">Ghi chú: {item.note}</p>}
              </div>

              <div className="flex items-center gap-3">
                <button
                  type="button"
                  aria-label={`Bớt một ${item.name}`}
                  onClick={() =>
                    item.qty > 1 ? setQty(item.key, item.qty - 1) : removeItem(item.key)
                  }
                  className={iconButton}
                >
                  <MinusIcon width={16} height={16} />
                </button>
                <span className="w-6 text-center tabular-nums">{item.qty}</span>
                <button
                  type="button"
                  aria-label={`Thêm một ${item.name}`}
                  onClick={() => setQty(item.key, item.qty + 1)}
                  className={iconButton}
                >
                  <PlusIcon width={16} height={16} />
                </button>
              </div>

              <p className="w-24 text-right font-medium tabular-nums">
                {formatPrice(item.unitPrice * item.qty)}
              </p>

              <button
                type="button"
                aria-label={`Xóa ${item.name} khỏi giỏ`}
                onClick={() => removeItem(item.key)}
                className="flex size-8 items-center justify-center rounded-lg text-fg-3 transition-colors duration-150 hover:bg-raised hover:text-fg"
              >
                <XIcon width={16} height={16} />
              </button>
            </li>
          ))}
        </ul>

        <aside className={`${card} p-5 lg:sticky lg:top-24`}>
          <h2 className="font-medium">Tóm tắt</h2>
          <div className="perforation my-4" />
          <dl className="space-y-2 text-sm">
            <div className="flex justify-between">
              <dt className="text-fg-2">Số ly</dt>
              <dd className="tabular-nums">{count}</dd>
            </div>
            <div className="flex justify-between">
              <dt className="text-fg-2">Tạm tính</dt>
              <dd className="tabular-nums">{formatPrice(total)}</dd>
            </div>
          </dl>
          <div className="perforation my-4" />
          <div className="flex items-baseline justify-between">
            <span className="text-fg-2">Tổng</span>
            <span className="text-2xl font-medium tabular-nums">{formatPrice(total)}</span>
          </div>
          <p className="mt-2 text-[13px] text-fg-3">Mã khuyến mãi nhập ở bước thanh toán</p>
          <Link href="/checkout" className={`${buttonPrimary} mt-5 w-full`}>
            Thanh toán
          </Link>
          <Link href="/menu" className={`${buttonSecondary} mt-2 w-full`}>
            Thêm món
          </Link>
        </aside>
      </div>
    </main>
  );
}
