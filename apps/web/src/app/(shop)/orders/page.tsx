'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import { getErrorMessage, getJson } from '@/lib/api';
import { formatPrice } from '@/lib/format';
import { STATUS_DOT, STATUS_LABEL } from '@/lib/orders';
import type { Order } from '@/lib/orders';
import { buttonPrimary, buttonSecondary, card, container, pageTitle } from '@/lib/ui';
import { useHydrated } from '@/lib/useHydrated';
import { useAuth } from '@/store/auth';

export default function OrderHistoryPage() {
  const hydrated = useHydrated();
  const router = useRouter();
  const token = useAuth((state) => state.token);
  const email = useAuth((state) => state.email);
  const logout = useAuth((state) => state.logout);
  const [orders, setOrders] = useState<Order[] | null>(null);
  const [points, setPoints] = useState<number | null>(null);
  const [error, setError] = useState('');

  useEffect(() => {
    if (token === '') {
      return;
    }
    getJson('/auth/me', { token })
      .then(({ ok, data }) => {
        if (ok) {
          setPoints(data.loyaltyPoints);
        }
      })
      .catch(() => {});
    getJson('/orders/me', { token })
      .then(({ ok, data }) => {
        if (ok) {
          setOrders(data);
        } else {
          setError(getErrorMessage(data));
        }
      })
      .catch(() => setError('Không kết nối được máy chủ'));
  }, [token]);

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
        <h1 className="font-serif text-3xl font-medium">Không tải được đơn hàng</h1>
        <p className="mt-2 text-fg-2">{error}</p>
      </main>
    );
  }
  if (orders === null) {
    return <p className="py-24 text-center text-fg-2">Đang tải đơn hàng</p>;
  }

  return (
    <main className={`${container} py-10`}>
      <div className="rise mx-auto max-w-3xl">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <h1 className={pageTitle}>Đơn hàng của bạn</h1>
          {points !== null && (
            <p className="text-sm text-fg-2">
              Điểm tích lũy{' '}
              <span className="ml-1 text-xl font-medium text-accent tabular-nums">{points}</span>
            </p>
          )}
        </div>
        <div className="mt-3 flex flex-wrap items-center justify-between gap-3 text-sm text-fg-3">
          <span className="truncate">{email}</span>
          <button
            type="button"
            onClick={() => {
              logout();
              router.push('/');
            }}
            className={`${buttonSecondary} h-9 px-4 text-sm`}
          >
            Đăng xuất
          </button>
        </div>

        {orders.length === 0 ? (
          <div className={`${card} mt-8 p-10 text-center`}>
            <p className="font-medium">Bạn chưa có đơn hàng nào</p>
            <p className="mt-1 text-sm text-fg-2">Đơn đã đặt sẽ hiện ở đây</p>
            <Link href="/menu" className={`${buttonPrimary} mt-6`}>
              Xem menu
            </Link>
          </div>
        ) : (
          <ul className={`${card} mt-8 divide-y divide-line`}>
            {orders.map((order) => {
              let cups = 0;
              for (const item of order.items) {
                cups += item.qty;
              }
              return (
                <li key={order.id}>
                  <Link
                    href={`/orders/${order.id}`}
                    className="flex items-center gap-4 px-5 py-4 transition-colors duration-150 hover:bg-raised"
                  >
                    <span className="w-14 shrink-0 font-serif text-xl text-accent tabular-nums">
                      #{order.id}
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="flex items-center gap-2 text-[15px]">
                        <span
                          className={`size-2 shrink-0 rounded-full ${STATUS_DOT[order.status] ?? 'bg-fg-3'}`}
                        />
                        {STATUS_LABEL[order.status] ?? order.status}
                      </span>
                      <span className="mt-1 block text-sm text-fg-3 tabular-nums">
                        {new Date(order.createdAt).toLocaleString('vi-VN')} · {cups} ly
                      </span>
                    </span>
                    <span className="shrink-0 font-medium tabular-nums">
                      {formatPrice(order.total)}
                    </span>
                  </Link>
                </li>
              );
            })}
          </ul>
        )}
      </div>
    </main>
  );
}
