'use client';

import { useRouter } from 'next/navigation';
import AuthForm from '@/components/AuthForm';
import { getErrorMessage, postJson } from '@/lib/api';
import { useAuth } from '@/store/auth';

export default function LoginPage() {
  const router = useRouter();
  const login = useAuth((state) => state.login);

  async function handleLogin(email: string, password: string) {
    try {
      const { ok, data } = await postJson('/auth/login', { email, password });
      if (ok === false) {
        return getErrorMessage(data);
      }
      login(data.accessToken, email);
      router.push('/menu');
      return '';
    } catch {
      return 'Không kết nối được máy chủ';
    }
  }

  return (
    <AuthForm
      title="Đăng nhập"
      note="Đăng nhập để thanh toán và xem đơn hàng của bạn"
      submitLabel="Đăng nhập"
      switchText="Chưa có tài khoản?"
      switchHref="/register"
      switchLabel="Đăng ký"
      onSubmit={handleLogin}
    />
  );
}
