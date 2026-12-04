import { InertButton } from './SiteHeader';

const SOCIAL = ['Instagram', 'Facebook', 'TikTok'];

// Thanh đen cuối khung, như ảnh mẫu: Liên hệ bên trái, mạng xã hội ở giữa, bản quyền bên phải.
// Các liên kết chỉ để trình bày
export default function SiteFooter() {
  return (
    <footer className="mx-auto mb-3 w-[calc(100%-24px)] rounded-b-2xl border border-t-0 border-white/8 bg-[#0e0f0d] px-6 py-5 sm:mb-[2vw] sm:w-[95%] sm:px-10">
      <div className="flex flex-wrap items-center justify-between gap-x-10 gap-y-3 text-[15px] text-fg sm:text-[17px]">
        <p>Liên hệ</p>
        <ul className="flex flex-wrap gap-x-10 gap-y-2">
          {SOCIAL.map((label) => (
            <li key={label}>
              <InertButton>
                <span className="text-[15px] tracking-normal normal-case sm:text-[17px]">
                  {label} <span aria-hidden="true">↗</span>
                </span>
              </InertButton>
            </li>
          ))}
        </ul>
        <p>© BrewLite 2026</p>
      </div>
    </footer>
  );
}
