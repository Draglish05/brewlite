'use client';

import { buttonPrimary, container } from '@/lib/ui';

export default function ErrorPage({ retry }: { retry: () => void }) {
  return (
    <main className={`${container} py-24 text-center`}>
      <h1 className="font-serif text-3xl font-medium">Không tải được trang</h1>
      <p className="mt-2 text-fg-2">Máy chủ có thể đang khởi động, thử lại sau vài giây</p>
      <button type="button" onClick={retry} className={`${buttonPrimary} mt-6`}>
        Thử lại
      </button>
    </main>
  );
}
