import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Suspense } from 'react';
import { ArrowLeftIcon } from '@/components/icons';
import ProductOptions from '@/components/ProductOptions';
import { CATEGORIES, categoryOf } from '@/lib/categories';
import { formatPrice } from '@/lib/format';
import { getProduct } from '@/lib/products';
import { card, container } from '@/lib/ui';

type Params = Promise<{ id: string }>;

async function ProductDetail({ params }: { params: Params }) {
  const { id } = await params;
  const product = await getProduct(id);

  if (product === null) {
    notFound();
  }

  const group = CATEGORIES.find((category) => category.key === categoryOf(product.name));

  return (
    <div className="grid gap-6 md:grid-cols-2 md:gap-10">
      <div className={`${card} rise p-4 sm:p-6`}>
        <Image
          src={product.imageUrl}
          alt={product.name}
          width={640}
          height={640}
          priority
          className="aspect-square w-full rounded-xl object-cover"
        />
      </div>

      <div className="flex flex-col">
        {group && <p className="text-sm text-fg-3">{group.label}</p>}
        <h1 className="mt-1 font-serif text-[40px] leading-none font-medium sm:text-[48px]">
          {product.name}
        </h1>
        <p className="mt-3 font-serif text-[28px] font-bold tabular-nums">{formatPrice(product.price)}</p>
        <ProductOptions product={product} />
      </div>
    </div>
  );
}

export default function ProductPage({ params }: { params: Params }) {
  return (
    <main className={`${container} pt-6 pb-32 md:pb-16`}>
      <Link
        href="/menu"
        className="mb-6 inline-flex h-9 items-center gap-2 rounded-lg pr-3 text-sm text-fg-2 transition-colors duration-150 hover:text-fg"
      >
        <ArrowLeftIcon />
        Menu
      </Link>
      <Suspense fallback={<p className="py-24 text-center text-fg-2">Đang tải món</p>}>
        <ProductDetail params={params} />
      </Suspense>
    </main>
  );
}
