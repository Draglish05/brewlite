'use client';

import Link from 'next/link';
import { useParams } from 'next/navigation';
import { useEffect, useState } from 'react';
import { getErrorMessage, getJson, postJson } from '@/lib/api';
import { formatPrice } from '@/lib/format';
import { PAID_STEPS, STATUS_DOT, STATUS_LABEL } from '@/lib/orders';
import type { Order } from '@/lib/orders';
import { buttonPrimary, buttonSecondary, card, container } from '@/lib/ui';
import { useHydrated } from '@/lib/useHydrated';
import { useAuth } from '@/store/auth';

export default function OrderConfirmationPage() {
  const { id } = useParams<{ id: string }>();
  const hydrated = useHydrated();
  const token = useAuth((state) => state.token);
  const [order, setOrder] = useState<Order | null>(null);
  const [error, setError] = useState('');

  useEffect(() => {
    if (token === '') {
      return;
    }
    getJson(`/orders/${id}`, { token })
      .then(({ ok, data }) => {
        if (ok) {
          setOrder(data);
        } else {
          setError(getErrorMessage(data));
        }
      })
      .catch(() => setError('Không kết nối được máy chủ'));
  }, [id, token]);

  async function handleCancel() {
    try {
      const { ok, data } = await postJson(`/orders/${id}/cancel`, {}, { token });
      if (ok) {
        setOrder(data);
      } else {
        setError(getErrorMessage(data));
      }
    } catch {
      setError('Không kết nối được máy chủ');
    }
  }

  if (hydrated === false) {
    return <p className="py-24 text-center text-fg-2">Đang tải</p>;
  }
  if (token === '') {
    return (
      <main className={`${container} py-24 text-center`}>
        <h1 className="font-serif text-3xl font-medium">Đăng nhập để xem đơn hàng</h1>
        <Link href="/login" className={`${buttonPrimary} mt-6`}>
          Đăng nhập
        </Link>
      </main>
    );
  }
  if (error !== '') {
    return (
      <main className={`${container} py-24 text-center`}>
        <h1 className="font-serif text-3xl font-medium">Không mở được đơn hàng</h1>
        <p className="mt-2 text-fg-2">{error}</p>
        <Link href="/orders" className={`${buttonSecondary} mt-6`}>
          Đơn hàng của tôi
        </Link>
      </main>
    );
  }
  if (order === null) {
    return <p className="py-24 text-center text-fg-2">Đang tải đơn hàng</p>;
  }

  const paid = order.status === 'PAID';
  const stepIndex = PAID_STEPS.indexOf(order.status);
  // Khớp với máy trạng thái ở API: hủy được khi PENDING, PAYMENT_FAILED hoặc PAID
  const canCancel = ['PENDING', 'PAYMENT_FAILED', 'PAID'].includes(order.status);

  return (
    <main className={`${container} py-10`}>
      <div className="rise mx-auto max-w-xl">
        <article className={`${card} overflow-hidden`}>
          <header className="p-6 text-center">
            <p className="text-sm text-fg-3">Phiếu gọi món</p>
            <h1 className="mt-1 text-xl font-medium">
              {paid ? 'Đặt hàng thành công' : (STATUS_LABEL[order.status] ?? 'Đơn hàng')}
            </h1>
            <p className="mt-4 font-serif text-[72px] leading-none font-medium text-accent tabular-nums">
              #{order.id}
            </p>
            <p className="mt-3 text-sm text-fg-2">
              {paid
                ? 'Mời bạn tới quầy lấy nước, đọc mã đơn này cho nhân viên'
                : `Đặt lúc ${new Date(order.createdAt).toLocaleString('vi-VN')}`}
            </p>
          </header>

          {stepIndex >= 0 ? (
            <ol className="grid grid-cols-4 gap-2 px-6 pb-6">
              {PAID_STEPS.map((step, index) => (
                <li key={step} className="text-center">
                  <span
                    className={`block h-px ${index <= stepIndex ? 'bg-accent' : 'bg-raised'}`}
                  />
                  <span
                    className={`mt-2 block text-xs ${index <= stepIndex ? 'text-fg' : 'text-fg-3'}`}
                  >
                    {STATUS_LABEL[step]}
                  </span>
                </li>
              ))}
            </ol>
          ) : (
            <p className="flex items-center justify-center gap-2 px-6 pb-6 text-sm text-fg-2">
              <span className={`size-2 rounded-full ${STATUS_DOT[order.status] ?? 'bg-fg-3'}`} />
              {STATUS_LABEL[order.status] ?? order.status}
            </p>
          )}

          <div className="perforation" />

          <ul className="space-y-3 p-6 text-sm">
            {order.items.map((item) => (
              <li key={item.id} className="flex justify-between gap-4">
                <span className="min-w-0">
                  <span className="text-fg-3 tabular-nums">{item.qty} ×</span> {item.product.name}
                  <span className="text-fg-3"> · {item.size}</span>
                  {item.toppings.length > 0 && (
                    <span className="block text-fg-3">{item.toppings.join(', ')}</span>
                  )}
                  {item.note && <span className="block text-fg-2">Ghi chú: {item.note}</span>}
                </span>
                <span className="shrink-0 tabular-nums">{formatPrice(item.lineTotal)}</span>
              </li>
            ))}
          </ul>

          <div className="perforation" />

          <dl className="space-y-2 p-6 text-sm">
            {order.discount > 0 && (
              <>
                <div className="flex justify-between">
                  <dt className="text-fg-2">Tạm tính</dt>
                  <dd className="tabular-nums">{formatPrice(order.subtotal)}</dd>
                </div>
                <div className="flex justify-between">
                  <dt className="text-fg-2">Giảm giá</dt>
                  <dd className="tabular-nums">−{formatPrice(order.discount)}</dd>
                </div>
              </>
            )}
            <div className="flex items-baseline justify-between pt-1">
              <dt className="text-fg-2">Tổng</dt>
              <dd className="text-2xl font-medium tabular-nums">{formatPrice(order.total)}</dd>
            </div>
          </dl>
        </article>

        <div className="mt-6 flex flex-wrap justify-center gap-2">
          <Link href="/menu" className={buttonPrimary}>
            Về menu
          </Link>
          {canCancel && (
            <button type="button" onClick={handleCancel} className={buttonSecondary}>
              Hủy đơn
            </button>
          )}
        </div>
      </div>
    </main>
  );
}
