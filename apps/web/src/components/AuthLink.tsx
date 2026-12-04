'use client';

import Link from 'next/link';
import { useHydrated } from '@/lib/useHydrated';
import { useAuth } from '@/store/auth';
import { UserIcon } from './icons';

// Icon người: chưa đăng nhập thì tới trang đăng nhập, đã đăng nhập thì tới đơn hàng (có nút đăng xuất ở đó)
export default function AuthLink() {
  const hydrated = useHydrated();
  const email = useAuth((state) => state.email);
  const loggedIn = hydrated && email !== '';

  return (
    <Link
      href={loggedIn ? '/orders' : '/login'}
      aria-label={loggedIn ? `Đơn hàng của ${email}` : 'Đăng nhập'}
      title={loggedIn ? email : 'Đăng nhập'}
      className="flex size-10 items-center justify-center text-fg-2 transition-colors duration-200 hover:text-fg"
    >
      <UserIcon width={22} height={22} />
    </Link>
  );
}
