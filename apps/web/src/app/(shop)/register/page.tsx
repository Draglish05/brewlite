'use client';

import { useRouter } from 'next/navigation';
import AuthForm from '@/components/AuthForm';
import { getErrorMessage, postJson } from '@/lib/api';
import { useAuth } from '@/store/auth';

export default function RegisterPage() {
  const router = useRouter();
  const login = useAuth((state) => state.login);

  async function handleRegister(email: string, password: string) {
    try {
      const registered = await postJson('/auth/register', { email, password });
      if (registered.ok === false) {
        return getErrorMessage(registered.data);
      }

      // Đăng ký xong thì đăng nhập luôn
      const loggedIn = await postJson('/auth/login', { email, password });
      if (loggedIn.ok === false) {
        return getErrorMessage(loggedIn.data);
      }
      login(loggedIn.data.accessToken, email);
      router.push('/menu');
      return '';
    } catch {
      return 'Không kết nối được máy chủ';
    }
  }

  return (
    <AuthForm
      title="Tạo tài khoản"
      note="Tài khoản dùng để thanh toán, xem đơn và tích điểm"
      submitLabel="Đăng ký"
      passwordHint="tối thiểu 6 ký tự"
      switchText="Đã có tài khoản?"
      switchHref="/login"
      switchLabel="Đăng nhập"
      onSubmit={handleRegister}
    />
  );
}
