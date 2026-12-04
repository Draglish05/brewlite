import Link from 'next/link';
import CartPanel from '@/components/CartPanel';
import { PlusIcon } from '@/components/icons';
import { CATEGORIES, categoryOf } from '@/lib/categories';
import { formatPrice } from '@/lib/format';
import { getProducts } from '@/lib/products';

type SearchParams = Promise<{ nhom?: string }>;

// Trang menu theo ảnh mẫu: chữ MENU lớn, nút chọn nhóm, thẻ món và khung giỏ hàng bên phải
export default async function MenuPage({ searchParams }: { searchParams: SearchParams }) {
  const { nhom } = await searchParams;
  const products = await getProducts();

  // Nhóm đang xem; không có hoặc sai thì lấy nhóm đầu tiên còn món
  const groups = CATEGORIES.filter((category) =>
    products.some((product) => categoryOf(product.name) === category.key),
  );
  const group = groups.find((category) => category.key === nhom) ?? groups[0];
  const items = group ? products.filter((product) => categoryOf(product.name) === group.key) : [];

  return (
    <main className="relative flex flex-1 flex-col overflow-hidden">
      {/* Cung màu đồng phía trên khung giỏ hàng và chữ B mờ góc dưới, chỉ để trang trí */}
      <svg
        aria-hidden="true"
        className="pointer-events-none absolute top-0 right-0 hidden h-[260px] w-[300px] lg:block"
        viewBox="0 0 300 260"
        fill="none"
      >
        <path d="M60 260 C 72 150, 160 40, 300 6" stroke="#c4704a" strokeWidth="1.5" opacity="0.85" />
      </svg>
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -right-2 -bottom-24 hidden font-serif text-[260px] leading-none font-bold text-fg/8 italic select-none lg:block"
      >
        B)
      </span>

      <div className="relative mx-auto flex w-full max-w-[1440px] flex-1 flex-col px-4 py-8 sm:px-10">
        <h1 className="font-serif text-[64px] leading-none font-bold tracking-[0.01em] text-peach sm:text-[clamp(72px,7.2vw,120px)]">
          MENU
        </h1>

        <div className="mt-6 grid items-start gap-8 lg:grid-cols-[minmax(0,1fr)_20.5rem]">
          <div>
            <nav aria-label="Nhóm món" className="-mx-1 flex gap-3 overflow-x-auto px-1 pb-1 sm:gap-4">
              {groups.map((category) => (
                <Link
                  key={category.key}
                  href={`/menu?nhom=${category.key}`}
                  aria-current={category.key === group?.key ? 'page' : undefined}
                  className={`flex h-12 shrink-0 items-center rounded-full border px-8 text-[17px] whitespace-nowrap transition-colors duration-200 ${
                    category.key === group?.key
                      ? 'border-accent bg-accent text-accent-ink'
                      : 'border-fg text-fg hover:bg-fg/10'
                  }`}
                >
                  {category.label}
                </Link>
              ))}
            </nav>

            {items.length === 0 ? (
              <p className="py-24 text-center text-fg-2">Menu đang trống</p>
            ) : (
              <ul className="mt-6 grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
                {items.map((product) => {
                  const soldOut = product.stock <= 0;
                  return (
                    <li key={product.id} className="rise">
                      {/* Cả thẻ và dấu + đều mở trang chọn size, topping và ghi chú */}
                      <Link
                        href={`/products/${product.id}`}
                        aria-label={`${product.name}, ${soldOut ? 'tạm hết hàng' : formatPrice(product.price)}, chọn size và topping`}
                        className="group flex h-full min-h-[148px] flex-col rounded-[10px] border border-line bg-white/[0.025] px-6 pt-6 pb-5 transition-colors duration-200 hover:border-line-strong hover:bg-white/[0.05]"
                      >
                        <span className="font-serif text-[30px] leading-tight font-semibold">
                          {product.name}
                        </span>
                        <span className="mt-auto flex items-center justify-between gap-4 border-t border-line-strong pt-4">
                          <span className="font-serif text-[26px] font-bold tabular-nums">
                            {soldOut ? 'Hết hàng' : formatPrice(product.price)}
                          </span>
                          {!soldOut && (
                            <span
                              aria-hidden="true"
                              className="flex size-10 shrink-0 items-center justify-center rounded-full border border-fg text-fg transition-colors duration-200 group-hover:border-accent group-hover:bg-accent group-hover:text-accent-ink"
                            >
                              <PlusIcon width={18} height={18} />
                            </span>
                          )}
                        </span>
                      </Link>
                    </li>
                  );
                })}
              </ul>
            )}
          </div>

          <CartPanel />
        </div>
      </div>
    </main>
  );
}
