import Link from 'next/link';
import MenuView from '@/components/MenuView';
import { CATEGORIES, categoryOf } from '@/lib/categories';
import { formatPrice } from '@/lib/format';
import { getProducts } from '@/lib/products';
import { buttonPrimary, buttonSecondary, container } from '@/lib/ui';

export default async function MenuPage() {
  const products = await getProducts();

  if (products.length === 0) {
    return (
      <main className={`${container} py-24 text-center`}>
        <h1 className="text-xl font-medium">Menu đang trống</h1>
        <p className="mt-2 text-fg-2">Quầy chưa có món nào để đặt</p>
      </main>
    );
  }

  const groupCount = CATEGORIES.filter((category) =>
    products.some((product) => categoryOf(product.name) === category.key),
  ).length;
  const lowestPrice = Math.min(...products.map((product) => product.price));

  const steps = [
    {
      title: 'Chọn món',
      text: `${products.length} đồ uống trong ${groupCount} nhóm, giá từ ${formatPrice(lowestPrice)}`,
    },
    {
      title: 'Trả không tiền mặt',
      text: 'Ví điện tử hoặc thẻ ngân hàng, nhập mã BREW10 để giảm 10%',
    },
    {
      title: 'Nhận tại quầy',
      text: 'Đọc mã đơn ở quầy, ly được pha theo đúng size và topping bạn chọn',
    },
  ];

  return (
    <>
      <section className="border-b border-line">
        <div className={`${container} flex min-h-[calc(100svh-4rem)] flex-col`}>
          <div className="rise flex flex-1 flex-col justify-center py-16 sm:py-24">
            <h1 className="max-w-4xl text-[40px] leading-[1.05] font-medium tracking-[-0.02em] sm:text-[64px] sm:tracking-[-0.03em] lg:text-[72px]">
              Gọi món trước,
              <br />
              <span className="text-fg-2">nhận ly tại quầy</span>
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-[1.6] text-fg-2 sm:text-xl">
              Chọn đồ uống, size và topping ngay trên điện thoại, trả bằng ví điện tử hoặc thẻ
              ngân hàng. Không cần xếp hàng gọi món, bạn chỉ việc ra quầy lấy ly.
            </p>
            <div className="mt-10 flex flex-wrap gap-3">
              <a href="#menu" className={buttonPrimary}>
                Xem menu
              </a>
              <Link href="/orders" className={buttonSecondary}>
                Đơn hàng của tôi
              </Link>
            </div>
          </div>

          <ol className="grid gap-6 border-t border-line py-8 sm:grid-cols-3 sm:gap-8">
            {steps.map((step, index) => (
              <li key={step.title} className="flex gap-4">
                <span className="font-mono text-sm leading-6 text-accent">
                  {String(index + 1).padStart(2, '0')}
                </span>
                <div>
                  <p className="font-medium">{step.title}</p>
                  <p className="mt-1 text-sm leading-[1.6] text-fg-2">{step.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <MenuView products={products} />
    </>
  );
}
