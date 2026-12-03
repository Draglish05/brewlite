'use client';

import Link from 'next/link';
import { useHydrated } from '@/lib/useHydrated';
import { useAuth } from '@/store/auth';
import { LogOutIcon } from './icons';

const navItem =
  'inline-flex h-9 items-center rounded-lg px-2 whitespace-nowrap text-fg-2 sm:px-3 transition-colors duration-150 hover:bg-raised hover:text-fg';

export default function AuthLink() {
  const hydrated = useHydrated();
  const email = useAuth((state) => state.email);
  const logout = useAuth((state) => state.logout);

  if (hydrated === false || email === '') {
    return (
      <Link href="/login" className={navItem}>
        Đăng nhập
      </Link>
    );
  }

  return (
    <>
      <Link href="/orders" className={navItem}>
        Đơn hàng
      </Link>
      <span className="hidden max-w-48 truncate px-2 text-fg-3 md:inline" title={email}>
        {email}
      </span>
      <button type="button" onClick={logout} aria-label="Đăng xuất" className={navItem}>
        <LogOutIcon className="sm:hidden" />
        <span className="max-sm:hidden">Đăng xuất</span>
      </button>
    </>
  );
}
