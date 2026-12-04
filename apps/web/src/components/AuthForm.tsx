'use client';

import Link from 'next/link';
import { useState } from 'react';
import type { FormEvent } from 'react';
import { buttonPrimary, card, container, input } from '@/lib/ui';

type Props = {
  title: string;
  note: string;
  submitLabel: string;
  passwordHint?: string;
  switchText: string;
  switchHref: string;
  switchLabel: string;
  // Trả về câu báo lỗi, hoặc chuỗi rỗng khi thành công
  onSubmit: (email: string, password: string) => Promise<string>;
};

// Khung chung cho trang đăng nhập và đăng ký
export default function AuthForm(props: Props) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  async function handleSubmit(event: FormEvent) {
    event.preventDefault();
    setError('');
    setLoading(true);
    setError(await props.onSubmit(email, password));
    setLoading(false);
  }

  return (
    <main className={`${container} py-16`}>
      <div className={`${card} rise mx-auto max-w-sm p-6 sm:p-8`}>
        <h1 className="font-serif text-4xl font-medium">{props.title}</h1>
        <p className="mt-1 text-sm text-fg-2">{props.note}</p>

        <form onSubmit={handleSubmit} className="mt-6 flex flex-col gap-4">
          <label className="block">
            <span className="text-sm text-fg-2">Email</span>
            <input
              type="email"
              autoComplete="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className={`${input} mt-2`}
              required
            />
          </label>
          <label className="block">
            <span className="text-sm text-fg-2">Mật khẩu</span>
            {props.passwordHint && (
              <span className="ml-2 text-[13px] text-fg-3">{props.passwordHint}</span>
            )}
            <input
              type="password"
              autoComplete={props.passwordHint ? 'new-password' : 'current-password'}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className={`${input} mt-2`}
              required
            />
          </label>
          {error !== '' && (
            <p
              role="alert"
              className="rounded-lg border border-negative/30 bg-negative/10 px-3 py-2 text-sm"
            >
              {error}
            </p>
          )}
          <button type="submit" disabled={loading} className={`${buttonPrimary} mt-2 w-full`}>
            {loading ? 'Đang gửi' : props.submitLabel}
          </button>
        </form>

        <p className="mt-6 border-t border-line pt-6 text-sm text-fg-2">
          {props.switchText}{' '}
          <Link href={props.switchHref} className="text-accent underline-offset-4 hover:underline">
            {props.switchLabel}
          </Link>
        </p>
      </div>
    </main>
  );
}
