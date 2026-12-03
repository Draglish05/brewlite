'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useEffect, useState } from 'react';
import { CATEGORIES, categoryOf } from '@/lib/categories';
import { formatPrice } from '@/lib/format';
import type { Product } from '@/lib/products';
import { container } from '@/lib/ui';
import CartBar from './CartBar';
import { PlusIcon } from './icons';

// Menu chia theo nhóm, cuộn liên tục; thanh danh mục dính trên cùng và tự đánh dấu nhóm đang xem
export default function MenuView({ products }: { products: Product[] }) {
  const groups = [
    ...CATEGORIES.map((category) => ({
      key: category.key,
      label: category.label,
      items: products.filter((product) => categoryOf(product.name) === category.key),
    })),
    {
      key: 'other',
      label: 'Món khác',
      items: products.filter((product) => categoryOf(product.name) === 'other'),
    },
  ].filter((group) => group.items.length > 0);

  const [active, setActive] = useState(groups[0].key);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActive(entry.target.id.replace('nhom-', ''));
          }
        }
      },
      // Nhóm nằm ngay dưới thanh danh mục được coi là đang xem
      { rootMargin: '-128px 0px -60% 0px' },
    );
    for (const section of document.querySelectorAll('[data-menu-group]')) {
      observer.observe(section);
    }
    return () => observer.disconnect();
  }, []);

  return (
    <section id="menu" className="scroll-mt-16 pb-32">
      <div className="sticky top-16 z-20 border-b border-line bg-bg">
        <nav aria-label="Danh mục" className={`${container} flex gap-1 overflow-x-auto`}>
          {groups.map((group) => (
            <a
              key={group.key}
              href={`#nhom-${group.key}`}
              aria-current={active === group.key ? 'true' : undefined}
              className={`flex h-12 shrink-0 items-center gap-2 border-b-2 px-3 text-[15px] transition-colors duration-150 ${
                active === group.key
                  ? 'border-accent text-fg'
                  : 'border-transparent text-fg-2 hover:text-fg'
              }`}
            >
              {group.label}
              <span className="text-xs text-fg-3 tabular-nums">{group.items.length}</span>
            </a>
          ))}
        </nav>
      </div>

      <div className={container}>
        {groups.map((group) => (
          <section
            key={group.key}
            id={`nhom-${group.key}`}
            data-menu-group
            className="scroll-mt-32 pt-12"
          >
            <div className="mb-4 flex items-baseline gap-3">
              <h2 className="text-xl font-medium">{group.label}</h2>
              <span className="text-sm text-fg-3 tabular-nums">{group.items.length} món</span>
            </div>
            <ul className="grid gap-3 md:grid-cols-2 lg:grid-cols-3">
              {group.items.map((product) => (
                <li key={product.id}>
                  <ProductCard product={product} />
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>
      <CartBar />
    </section>
  );
}

function ProductCard({ product }: { product: Product }) {
  const soldOut = product.stock <= 0;

  return (
    <Link
      href={`/products/${product.id}`}
      className="group flex items-center gap-4 rounded-2xl border border-line bg-surface p-3 transition-colors duration-150 hover:border-line-strong hover:bg-raised"
    >
      <Image
        src={product.imageUrl}
        alt=""
        width={80}
        height={80}
        className={`size-20 shrink-0 rounded-xl object-cover ${soldOut ? 'opacity-40' : ''}`}
      />
      <div className="min-w-0 flex-1">
        <p className="truncate text-[15px] font-medium">{product.name}</p>
        <p className="mt-1 text-sm text-fg-2 tabular-nums">
          {soldOut ? 'Hết hàng' : formatPrice(product.price)}
        </p>
      </div>
      {!soldOut && (
        <span
          aria-hidden="true"
          className="flex size-8 shrink-0 items-center justify-center rounded-lg border border-line bg-raised text-fg-2 transition-colors duration-150 group-hover:border-accent group-hover:bg-accent group-hover:text-accent-ink"
        >
          <PlusIcon />
        </span>
      )}
    </Link>
  );
}
