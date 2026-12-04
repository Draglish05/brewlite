'use client';

import Link from 'next/link';
import { formatPrice } from '@/lib/format';
import { useHydrated } from '@/lib/useHydrated';
import { useCart } from '@/store/cart';
import { BagIcon, MinusIcon, PlusIcon } from './icons';

const stepButton =
  'flex size-7 items-center justify-center rounded-full border border-line-strong text-fg-2 transition-colors duration-200 hover:border-fg hover:text-fg';

// Khung giỏ hàng bên phải trang menu, như ảnh mẫu: danh sách món, tổng cộng, nút thanh toán
export default function CartPanel() {
  const hydrated = useHydrated();
  const items = useCart((state) => state.items);
  const setQty = useCart((state) => state.setQty);
  const removeItem = useCart((state) => state.removeItem);
  const clear = useCart((state) => state.clear);

  const list = hydrated ? items : [];
  let total = 0;
  for (const item of list) {
    total += item.unitPrice * item.qty;
  }

  return (
    <aside
      aria-label="Giỏ hàng"
      className="relative z-10 flex flex-col rounded-xl border border-accent/70 bg-deep p-6"
    >
      <div className="flex items-baseline justify-between gap-4 border-b border-line-strong pb-4">
        <h2 className="font-serif text-[28px] font-semibold text-peach">Giỏ hàng</h2>
        <button
          type="button"
          onClick={clear}
          disabled={list.length === 0}
          className="font-serif text-[15px] text-fg underline underline-offset-4 transition-opacity duration-200 hover:opacity-70 disabled:pointer-events-none disabled:opacity-40"
        >
          Xóa tất cả
        </button>
      </div>

      {list.length === 0 ? (
        <div className="flex flex-col items-center gap-5 border-b border-line-strong py-10 text-center text-fg-2">
          <BagIcon width={52} height={52} strokeWidth={1} />
          <p className="leading-relaxed">
            Chưa có món nào
            <br />
            trong giỏ hàng.
          </p>
        </div>
      ) : (
        <ul className="max-h-64 divide-y divide-line overflow-y-auto border-b border-line-strong">
          {list.map((item) => (
            <li key={item.key} className="flex items-start gap-3 py-3">
              <div className="min-w-0 flex-1">
                <p className="truncate font-medium">
                  {item.name} <span className="font-normal text-fg-3">· {item.size}</span>
                </p>
                {(item.toppings.length > 0 || item.note) && (
                  <p className="mt-0.5 truncate text-sm text-fg-3">
                    {[item.toppings.join(', '), item.note].filter(Boolean).join(' · ')}
                  </p>
                )}
                <div className="mt-2 flex items-center gap-2">
                  <button
                    type="button"
                    aria-label={`Bớt một ${item.name}`}
                    onClick={() =>
                      item.qty > 1 ? setQty(item.key, item.qty - 1) : removeItem(item.key)
                    }
                    className={stepButton}
                  >
                    <MinusIcon width={14} height={14} />
                  </button>
                  <span className="w-5 text-center text-sm tabular-nums">{item.qty}</span>
                  <button
                    type="button"
                    aria-label={`Thêm một ${item.name}`}
                    onClick={() => setQty(item.key, item.qty + 1)}
                    className={stepButton}
                  >
                    <PlusIcon width={14} height={14} />
                  </button>
                </div>
              </div>
              <p className="shrink-0 font-serif text-lg font-semibold tabular-nums">
                {formatPrice(item.unitPrice * item.qty)}
              </p>
            </li>
          ))}
        </ul>
      )}

      <div className="mt-5 flex items-baseline justify-between">
        <span className="font-serif text-2xl font-semibold">Tổng cộng</span>
        <span className="font-serif text-[28px] font-bold tabular-nums">{formatPrice(total)}</span>
      </div>

      {list.length === 0 ? (
        <span
          aria-disabled="true"
          className="mt-4 flex h-12 items-center justify-center gap-2 rounded-full bg-accent text-[15px] text-accent-ink opacity-50"
        >
          Tiến hành thanh toán <span aria-hidden="true">→</span>
        </span>
      ) : (
        <Link
          href="/checkout"
          className="mt-4 flex h-12 items-center justify-center gap-2 rounded-full bg-accent text-[15px] text-accent-ink transition-[background-color,transform] duration-200 hover:bg-accent-hover active:scale-[0.98]"
        >
          Tiến hành thanh toán <span aria-hidden="true">→</span>
        </Link>
      )}
    </aside>
  );
}
