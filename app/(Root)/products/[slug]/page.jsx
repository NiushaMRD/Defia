import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight } from "lucide-react";

import { products } from "@/data/products";

export const dynamicParams = false;

export function generateStaticParams() {
  return products.map((product) => ({
    slug: product.slug,
  }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const product = products.find((item) => item.slug === slug);

  if (!product) {
    return {
      title: "محصول پیدا نشد | دافولی",
    };
  }

  return {
    title: `${product.name} | دافولی`,
    description: product.description,
  };
}

export default async function ProductPage({ params }) {
  const { slug } = await params;
  const product = products.find((item) => item.slug === slug);

  if (!product) {
    notFound();
  }

  return (
    <main dir="rtl" className="min-h-screen bg-[#FCFAFB] py-10 md:py-16">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 lg:grid-cols-2 lg:items-center">
        <div className="relative aspect-square overflow-hidden rounded-3xl bg-white">
          <Image
            src={product.image}
            alt={product.name}
            fill
            priority
            sizes="(max-width: 1024px) 100vw, 50vw"
            className="object-contain p-8"
          />
        </div>

        <div>
          <Link
            href="/products"
            className="mb-6 inline-flex items-center gap-2 text-sm font-bold text-[#D96C8A] transition hover:text-[#111111]"
          >
            <ArrowRight size={18} />
            بازگشت به فروشگاه
          </Link>

          <p className="text-sm font-medium text-gray-700">{product.brand}</p>

          <h1 className="mt-3 text-3xl font-black text-[#111111] md:text-4xl">
            {product.name}
          </h1>

          <p className="mt-4 text-sm text-[#D96C8A]">{product.category}</p>

          <p className="mt-6 text-base leading-8 text-[#444444]">
            {product.description}
          </p>

          <div className="mt-8">
            {product.oldPrice ? (
              <p className="text-sm text-gray-400 line-through">
                {product.oldPrice.toLocaleString("fa-IR")} تومان
              </p>
            ) : null}

            <p className="mt-1 text-3xl font-extrabold text-[#111111]">
              {product.price.toLocaleString("fa-IR")} تومان
            </p>
          </div>

          <Link
            href="/products"
            className="mt-8 inline-flex h-12 items-center rounded-full bg-[#D96C8A] px-8 font-semibold text-white transition hover:bg-[#C45A78]"
          >
            مشاهده همه محصولات
          </Link>
        </div>
      </div>
    </main>
  );
}
