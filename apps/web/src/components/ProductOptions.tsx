'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';
import { formatPrice } from '@/lib/format';
import { SIZES, TOPPINGS } from '@/lib/options';
import type { Product } from '@/lib/products';
import { buttonPrimary, input } from '@/lib/ui';
import { useCart } from '@/store/cart';
import { CheckIcon } from './icons';

// Ô bấm lớn cho size và topping; trên điện thoại phần tổng tiền và nút thêm dính ở cuối màn hình
const tile =
  'flex cursor-pointer items-center rounded-lg border border-line bg-raised transition-colors duration-150 hover:border-line-strong has-checked:border-accent has-checked:bg-accent-soft has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-accent';

export default function ProductOptions({ product }: { product: Product }) {
  const [size, setSize] = useState(SIZES[0]);
  const [selectedToppings, setSelectedToppings] = useState<string[]>([]);
  const [note, setNote] = useState('');
  const [added, setAdded] = useState(false);
  const addItem = useCart((state) => state.addItem);

  // Thông báo "Đã thêm" tự tắt sau 2 giây
  useEffect(() => {
    if (added === false) {
      return;
    }
    const timer = setTimeout(() => setAdded(false), 2000);
    return () => clearTimeout(timer);
  }, [added]);

  function toggleTopping(name: string) {
    if (selectedToppings.includes(name)) {
      setSelectedToppings(selectedToppings.filter((t) => t !== name));
    } else {
      setSelectedToppings([...selectedToppings, name]);
    }
  }

  let total = product.price + size.extra;
  for (const topping of TOPPINGS) {
    if (selectedToppings.includes(topping.name)) {
      total += topping.extra;
    }
  }

  function handleAdd() {
    addItem({
      productId: product.id,
      name: product.name,
      size: size.name,
      toppings: selectedToppings,
      note: note.trim(),
      unitPrice: total,
    });
    setAdded(true);
  }

  return (
    <div className="mt-8 flex flex-1 flex-col">
      <fieldset>
        <legend className="text-[15px] font-medium">Size</legend>
        <div className="mt-3 grid grid-cols-3 gap-2">
          {SIZES.map((s) => (
            <label key={s.name} className={`${tile} flex-col px-3 py-3`}>
              <input
                type="radio"
                name="size"
                checked={size.name === s.name}
                onChange={() => setSize(s)}
                className="sr-only"
              />
              <span className="text-lg font-medium">{s.name}</span>
              <span className="mt-0.5 text-[13px] text-fg-2 tabular-nums">
                +{formatPrice(s.extra)}
              </span>
            </label>
          ))}
        </div>
      </fieldset>

      <fieldset className="mt-8">
        <legend className="text-[15px] font-medium">Topping</legend>
        <div className="mt-3 grid gap-2 sm:grid-cols-2">
          {TOPPINGS.map((t) => (
            <label key={t.name} className={`${tile} gap-3 px-4 py-3`}>
              <input
                type="checkbox"
                checked={selectedToppings.includes(t.name)}
                onChange={() => toggleTopping(t.name)}
                className="peer sr-only"
              />
              <span className="flex size-[18px] shrink-0 items-center justify-center border border-line-strong text-accent-ink transition-colors duration-150 peer-checked:border-accent peer-checked:bg-accent [&>svg]:opacity-0 peer-checked:[&>svg]:opacity-100">
                <CheckIcon width={14} height={14} strokeWidth={2} />
              </span>
              <span className="flex-1">{t.name}</span>
              <span className="text-sm text-fg-2 tabular-nums">+{formatPrice(t.extra)}</span>
            </label>
          ))}
        </div>
      </fieldset>

      <label className="mt-8 block">
        <span className="text-[15px] font-medium">Ghi chú</span>
        <span className="ml-2 text-sm text-fg-3">không bắt buộc</span>
        <input
          type="text"
          value={note}
          onChange={(e) => setNote(e.target.value)}
          maxLength={100}
          className={`${input} mt-3`}
        />
      </label>

      <div className="z-20 max-md:fixed max-md:inset-x-0 max-md:bottom-0 max-md:border-t max-md:border-line max-md:bg-deep max-md:px-4 max-md:py-3 md:mt-auto md:pt-8">
        <div className="flex items-center justify-between gap-4 md:block md:border-t md:border-line md:pt-6">
          <div>
            <p className="text-sm text-fg-2">Tổng</p>
            <p className="text-2xl font-medium tabular-nums">{formatPrice(total)}</p>
          </div>
          <button type="button" onClick={handleAdd} className={`${buttonPrimary} md:mt-4 md:w-full`}>
            {added ? (
              <>
                <CheckIcon />
                Đã thêm vào giỏ
              </>
            ) : (
              'Thêm vào giỏ'
            )}
          </button>
        </div>
        <p className="mt-3 hidden text-sm text-fg-2 md:block" aria-live="polite">
          {added ? (
            <Link href="/cart" className="text-accent underline-offset-4 hover:underline">
              Xem giỏ hàng
            </Link>
          ) : (
            'Giá đã gồm size và topping bạn chọn'
          )}
        </p>
      </div>
    </div>
  );
}
