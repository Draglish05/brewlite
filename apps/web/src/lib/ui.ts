// Kiểu dùng chung cho nút, ô nhập và khung, để mọi trang giống nhau
export const container = 'mx-auto w-full max-w-6xl px-4 sm:px-8';

const buttonBase =
  'inline-flex h-12 items-center justify-center gap-2 px-6 text-xs font-medium tracking-[0.2em] uppercase transition-[background-color,border-color,color,transform] duration-200 ease-out-soft active:scale-[0.98] disabled:pointer-events-none disabled:opacity-50';

// Nút chính: nền kem, chữ đen
export const buttonPrimary = `${buttonBase} bg-accent text-accent-ink hover:bg-accent-hover`;

// Nút phụ: viền kem, nền trong suốt, rê chuột thì lấp kem
export const buttonSecondary = `${buttonBase} border border-fg text-fg hover:bg-fg hover:text-ink`;

export const input =
  'h-11 w-full border border-line bg-raised px-3 text-[15px] text-fg transition-colors duration-150 placeholder:text-fg-2 focus:border-fg focus:outline-none disabled:opacity-60';

export const card = 'border border-line bg-surface';

export const pageTitle = 'font-serif text-[40px] leading-none font-medium sm:text-[52px]';
