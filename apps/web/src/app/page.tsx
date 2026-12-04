import Link from 'next/link';
import SiteHeader from '@/components/SiteHeader';

// Trang bìa: chỉ chữ, màu và đường kẻ; vừa một màn hình, dẫn khách sang trang Menu để đặt món
export default function LandingPage() {
  return (
    <>
      <SiteHeader right={null} />

      <main className="rise flex flex-1 flex-col items-center justify-center px-4 py-8 text-center">
        {/* Cỡ chữ theo cả chiều rộng lẫn chiều cao màn hình, để màn hình thấp vẫn không phải cuộn */}
        <h1 className="font-serif text-[min(15vw,22svh)] leading-[0.85] font-medium tracking-[0.04em] text-fg sm:text-[min(13vw,24svh)]">
          BREWLITE
        </h1>
        <p className="mt-6 font-serif text-[22px] leading-snug text-balance text-fg italic sm:mt-8 sm:text-[32px]">
          Bắt đầu ngày mới bằng một ly cà phê
        </p>
        <Link
          href="/menu"
          className="mt-10 inline-flex h-12 items-center justify-center border border-fg px-12 text-xs tracking-[0.35em] text-fg uppercase transition-[background-color,color,transform] duration-200 ease-out-soft hover:bg-fg hover:text-ink active:scale-[0.98]"
        >
          Xem menu
        </Link>
      </main>
    </>
  );
}
