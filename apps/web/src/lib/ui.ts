// Kiểu dùng chung cho nút, ô nhập và khung, để mọi trang giống nhau
export const container = 'mx-auto w-full max-w-6xl px-4 sm:px-6';

const buttonBase =
  'inline-flex h-11 items-center justify-center gap-2 rounded-lg px-5 text-[15px] font-medium transition-[background-color,border-color,transform] duration-150 ease-out-soft active:scale-[0.98] disabled:pointer-events-none disabled:opacity-50';

export const buttonPrimary = `${buttonBase} bg-accent text-accent-ink hover:bg-accent-hover`;

export const buttonSecondary = `${buttonBase} border border-line bg-raised text-fg hover:bg-raised-hover`;

export const input =
  'h-11 w-full rounded-lg border border-line bg-raised px-3 text-[15px] text-fg transition-colors duration-150 placeholder:text-fg-3 focus:border-accent focus:outline-none disabled:opacity-60';

export const card = 'rounded-2xl border border-line bg-surface';

export const pageTitle = 'text-[28px] leading-tight font-medium sm:text-[32px]';
