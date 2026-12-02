
"use client";

import React from "react";
import Link from "next/link";
import { useGetAllLatestProducts } from "@/hooks/useProductHooks";
import {
  ArrowRight,
  ShoppingBag,
  Star,
  PackageSearch,
  Clock3,
} from "lucide-react";
import Image from "next/image";
import { ProductInterface } from "@/typescript/interface/product.interface";



const NewArrivals = () => {
  const {
    data: latestData,
    isLoading: latestIsLoading,
    isError: latestIsError,
    error: latestError,
  } = useGetAllLatestProducts();

  const latestProducts: ProductInterface[] = latestData?.data ?? [];
  console.log("latestProduct", latestProducts)

  return (
    <section className="bg-[#1d0f18] px-4 py-16 sm:px-8 lg:px-14">
      <div className="mx-auto max-w-[1440px]">

        {/* Section Heading */}
        <div className="mb-9 flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="mb-2 flex items-center gap-2 text-sm font-semibold uppercase tracking-[3px] text-[#e85acb]">
              <Clock3 size={16} />
              Just Arrived
            </p>

            <h2 className="text-2xl font-bold sm:text-3xl lg:text-4xl">
              New <span className="text-[#e85acb]">Arrivals</span>
            </h2>

            <p className="mt-2 text-sm text-[#bbaab6] sm:text-base">
              Discover the latest products added to ShopLytics.
            </p>
          </div>

          <Link
            href="/products"
            className="group flex items-center gap-2 text-sm font-semibold text-[#e85acb] transition hover:text-white"
          >
            View All Products
            <ArrowRight
              size={18}
              className="transition-transform group-hover:translate-x-1"
            />
          </Link>
        </div>

        {/* Loading State */}
        {latestIsLoading && (
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
            {Array.from({ length: 8 }).map((_, index) => (
              <div
                key={index}
                className="overflow-hidden rounded-2xl bg-[#341d2d]"
              >
                <div className="h-44 animate-pulse bg-[#493047] sm:h-56" />

                <div className="space-y-3 p-4">
                  <div className="h-3 w-1/3 animate-pulse rounded bg-[#493047]" />
                  <div className="h-4 w-3/4 animate-pulse rounded bg-[#493047]" />
                  <div className="h-4 w-1/2 animate-pulse rounded bg-[#493047]" />
                  <div className="h-8 w-full animate-pulse rounded bg-[#493047]" />
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Error State */}
        {latestIsError && (
          <div className="rounded-2xl border border-red-400/20 bg-[#341d2d] p-8 text-center">
            <PackageSearch
              size={35}
              className="mx-auto mb-3 text-red-400"
            />

            <h3 className="font-semibold text-white">
              Failed to load new arrivals
            </h3>

            <p className="mt-2 text-sm text-red-300">
              {latestError.message}
            </p>
          </div>
        )}

        {/* Empty State */}
        {!latestIsLoading &&
          !latestIsError &&
          latestProducts.length === 0 && (
            <div className="rounded-2xl border border-white/10 bg-[#341d2d] p-10 text-center">
              <ShoppingBag
                size={38}
                className="mx-auto mb-3 text-[#e85acb]"
              />

              <h3 className="font-semibold text-white">
                No new arrivals yet
              </h3>

              <p className="mt-2 text-sm text-[#bbaab6]">
                New products will appear here when they are added.
              </p>
            </div>
          )}

        {/* Product Cards */}
       
{/* New Arrivals Product Cards */}
{!latestIsLoading &&
  !latestIsError &&
  latestProducts.length > 0 && (
    <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
      {latestProducts.slice(0, 8).map((product, index) => {
        const firstImage = product.product_image?.[0];
        const firstVariant = product.productVariants?.[0];

        return (
          <Link
            key={product.id}
            href={`/products/${product.id}`}
            className="group relative flex min-h-[190px] overflow-hidden rounded-2xl border border-white/10 bg-[#341d2d] transition duration-300 hover:-translate-y-1 hover:border-[#e85acb]/60 hover:shadow-[0_12px_35px_rgba(181,24,152,0.2)]"
          >
            {/* Product Image */}
            <div className="relative min-h-[190px] w-[40%] shrink-0 overflow-hidden bg-[#493047] sm:w-[38%]">
              {/* Image Fallback */}
              <div className="absolute inset-0 flex flex-col items-center justify-center gap-2 text-[#bbaab6]">
                <ShoppingBag size={36} strokeWidth={1.2} />
                <span className="text-[10px]">No image</span>
              </div>

              {firstImage && (
                <Image
                height={100}
                width={100}
                  src={firstImage}
                  alt={product.title}
                  loading="lazy"
                  onError={(event) => {
                    event.currentTarget.style.display = "none";
                  }}
                  className="relative z-10 h-full w-full object-cover transition duration-500 group-hover:scale-110"
                />
              )}

              {/* New Badge */}
              <span className="absolute left-2 top-2 z-20 rounded-full bg-[#e85acb] px-3 py-1 text-[9px] font-extrabold uppercase tracking-wider text-white shadow-lg sm:left-3 sm:top-3">
                New
              </span>
            </div>

            {/* Product Details */}
            <div className="relative flex flex-1 flex-col justify-between p-3 sm:p-5">
              {/* Decorative Circle */}
              <div className="absolute -right-10 -top-10 h-28 w-28 rounded-full bg-[#b51898]/10 blur-2xl transition group-hover:bg-[#b51898]/30" />

              <div className="relative z-10">
                {/* Product Number */}
                <p className="mb-2 text-[10px] font-semibold uppercase tracking-[2px] text-[#e85acb]">
                  Latest Collection / {String(index + 1).padStart(2, "0")}
                </p>

                {/* Category */}
                <p className="mb-1 text-[11px] text-[#96ACB7]">
                  {product.productCategory?.name}
                </p>

                {/* Title */}
                <h3 className="line-clamp-2 text-sm font-bold text-white transition group-hover:text-[#e85acb] sm:text-lg">
                  {product.title}
                </h3>

                {/* Description */}
                <p className="mt-2 line-clamp-2 text-[11px] leading-5 text-[#bbaab6] sm:text-xs">
                  {product.description}
                </p>
              </div>

              {/* Price and Action */}
              <div className="relative z-10 mt-4 flex flex-wrap items-end justify-between gap-2 border-t border-white/10 pt-3">
                <div>
                  <p className="text-[10px] text-[#bbaab6]">
                    Starting from
                  </p>

                  <p className="mt-1 text-base font-extrabold text-[#e85acb] sm:text-xl">
                    {firstVariant?.price !== undefined
                      ? `₹${Number(firstVariant.price).toLocaleString("en-IN")}`
                      : "Price unavailable"}
                  </p>
                </div>

                <div className="flex items-center gap-1 text-xs text-[#bbaab6]">
                  <Star
                    size={13}
                    className="fill-[#e85acb] text-[#e85acb]"
                  />

                  {product.average_ratings !== null
                    ? Number(product.average_ratings).toFixed(1)
                    : "New"}
                </div>
              </div>

              {/* Hover Action */}
              <div className="absolute bottom-3 right-3 flex h-8 w-8 translate-x-2 items-center justify-center rounded-full bg-[#b51898] text-white opacity-0 transition duration-300 group-hover:translate-x-0 group-hover:opacity-100 sm:bottom-5 sm:right-5">
                <ArrowRight size={16} />
              </div>
            </div>
          </Link>
        );
      })}
    </div>
  )}

      </div>
    </section>
  );
};

export default NewArrivals;
