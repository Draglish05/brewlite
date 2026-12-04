'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useState } from 'react';
import { CardIcon, WalletIcon } from '@/components/icons';
import { getErrorMessage, postJson } from '@/lib/api';
import { formatPrice } from '@/lib/format';
import { buttonPrimary, card, container, input, pageTitle } from '@/lib/ui';
import { useHydrated } from '@/lib/useHydrated';
import { useAuth } from '@/store/auth';
import { useCart } from '@/store/cart';

const METHODS = [
  { value: 'WALLET', label: 'Ví điện tử', Icon: WalletIcon },
  { value: 'CARD', label: 'Thẻ ngân hàng', Icon: CardIcon },
] as const;

export default function CheckoutPage() {
  const router = useRouter();
  const hydrated = useHydrated();
  const token = useAuth((state) => state.token);
  const items = useCart((state) => state.items);
  const clear = useCart((state) => state.clear);

  const [method, setMethod] = useState<'WALLET' | 'CARD'>('WALLET');
  const [promoCode, setPromoCode] = useState('');
  const [simulateFail, setSimulateFail] = useState(false);
  const [orderId, setOrderId] = useState<number | null>(null);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [done, setDone] = useState(false);

  async function handlePay() {
    setError('');
    setLoading(true);

    try {
      // Đơn chỉ tạo một lần. Nếu thanh toán lỗi thì thử lại trên cùng đơn đó,
      // để không trừ tồn kho thêm lần nữa.
      let id = orderId;
      if (id === null) {
        const created = await postJson(
          '/orders',
          {
            items: items.map((i) => ({
              productId: i.productId,
              size: i.size,
              toppings: i.toppings,
              note: i.note || undefined,
              qty: i.qty,
            })),
            promoCode: promoCode.trim() === '' ? undefined : promoCode.trim(),
          },
          { token },
        );
        if (created.ok === false) {
          setError(getErrorMessage(created.data));
          return;
        }
        id = created.data.id as number;
        setOrderId(id);
      }

      const paid = await postJson(
        '/payments',
        { orderId: id, method, simulateFail },
        { token, headers: { 'Idempotency-Key': crypto.randomUUID() } },
      );
      if (paid.ok === false) {
        setError(
          getErrorMessage(paid.data) + '. Giỏ hàng được giữ nguyên, bạn có thể thử lại.',
        );
        return;
      }

      setDone(true);
      clear();
      router.push(`/orders/${id}`);
    } catch {
      setError('Không kết nối được máy chủ');
    } finally {
      setLoading(false);
    }
  }

  if (hydrated === false || done) {
    return <p className="py-24 text-center text-fg-2">Đang xử lý</p>;
  }

  if (token === '') {
    return (
      <main className={`${container} py-24 text-center`}>
        <h1 className="font-serif text-3xl font-medium">Đăng nhập để thanh toán</h1>
        <p className="mt-2 text-fg-2">Giỏ hàng của bạn vẫn được giữ nguyên</p>
        <Link href="/login" className={`${buttonPrimary} mt-6`}>
          Đăng nhập
        </Link>
      </main>
    );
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

  let total = 0;
  for (const item of items) {
    total += item.unitPrice * item.qty;
  }

  return (
    <main className={`${container} rise py-10`}>
      <h1 className={pageTitle}>Thanh toán</h1>

      <div className="mt-8 grid items-start gap-6 lg:grid-cols-[minmax(0,1fr)_24rem]">
        <div className={`${card} p-5 sm:p-6`}>
          <fieldset>
            <legend className="font-medium">Phương thức thanh toán</legend>
            <p className="mt-1 text-sm text-fg-3">BrewLite không nhận tiền mặt</p>
            <div className="mt-4 grid gap-2 sm:grid-cols-2">
              {METHODS.map(({ value, label, Icon }) => (
                <label
                  key={value}
                  className="flex cursor-pointer items-center gap-3 rounded-lg border border-line bg-raised px-4 py-3 transition-colors duration-150 hover:border-line-strong has-checked:border-accent has-checked:bg-accent-soft has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-accent"
                >
                  <input
                    type="radio"
                    name="method"
                    checked={method === value}
                    onChange={() => setMethod(value)}
                    disabled={loading}
                    className="sr-only"
                  />
                  <Icon className="shrink-0 text-fg-2" />
                  <span>{label}</span>
                </label>
              ))}
            </div>
          </fieldset>

          <label className="mt-8 block">
            <span className="font-medium">Mã khuyến mãi</span>
            <input
              type="text"
              placeholder="BREW10"
              value={promoCode}
              onChange={(e) => setPromoCode(e.target.value)}
              disabled={orderId !== null}
              className={`${input} mt-3 uppercase placeholder:normal-case`}
            />
          </label>
          {orderId !== null && (
            <p className="mt-2 text-[13px] text-fg-3">
              Đơn #{orderId} đã được tạo, mã khuyến mãi không đổi được nữa
            </p>
          )}

          <details className="mt-8 border-t border-line pt-4 text-sm">
            <summary className="cursor-pointer text-fg-3 transition-colors hover:text-fg-2">
              Chế độ demo
            </summary>
            <label className="mt-3 flex items-start gap-3 text-fg-2">
              <input
                type="checkbox"
                checked={simulateFail}
                onChange={(e) => setSimulateFail(e.target.checked)}
                className="mt-0.5 size-4 accent-accent"
              />
              <span>
                Giả lập thanh toán lỗi
                <span className="block text-[13px] text-fg-3">
                  Cổng thanh toán mô phỏng sẽ trả về lỗi, dùng để thử nhánh thanh toán thất bại
                </span>
              </span>
            </label>
          </details>
        </div>

        <aside className={`${card} p-5 lg:sticky lg:top-24`}>
          <h2 className="font-medium">Đơn của bạn</h2>
          <div className="perforation my-4" />
          <ul className="space-y-3 text-sm">
            {items.map((item) => (
              <li key={item.key} className="flex justify-between gap-4">
                <span className="min-w-0">
                  <span className="tabular-nums text-fg-3">{item.qty} ×</span> {item.name}
                  <span className="text-fg-3"> · {item.size}</span>
                  {item.toppings.length > 0 && (
                    <span className="block text-fg-3">{item.toppings.join(', ')}</span>
                  )}
                  {item.note && <span className="block text-fg-2">Ghi chú: {item.note}</span>}
                </span>
                <span className="shrink-0 tabular-nums">
                  {formatPrice(item.unitPrice * item.qty)}
                </span>
              </li>
            ))}
          </ul>
          <div className="perforation my-4" />
          <div className="flex items-baseline justify-between">
            <span className="text-fg-2">Tạm tính</span>
            <span className="text-2xl font-medium tabular-nums">{formatPrice(total)}</span>
          </div>
          <p className="mt-2 text-[13px] text-fg-3">Giảm giá của mã khuyến mãi được trừ khi xác nhận</p>

          {error !== '' && (
            <p role="alert" className="mt-4 rounded-lg border border-negative/30 bg-negative/10 px-3 py-2 text-sm text-fg">
              {error}
            </p>
          )}

          <button
            type="button"
            onClick={handlePay}
            disabled={loading}
            className={`${buttonPrimary} mt-5 w-full`}
          >
            {loading
              ? 'Đang thanh toán'
              : orderId === null
                ? 'Xác nhận thanh toán'
                : 'Thử thanh toán lại'}
          </button>
        </aside>
      </div>
    </main>
  );
}
