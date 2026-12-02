"use client";

import HeroSlider from "@/components/home/HeroSlider";
import { useGetAllCategory } from "@/hooks/useCategoryHooks";
import { useGetAllProductsByCustomers } from "@/hooks/useProductHooks";
import { CategoryOutputType } from "@/typescript/interface/category.interface";
import Link from "next/link";
import { ArrowRight, ShoppingBag, Star, PackageSearch } from "lucide-react";
import Image from "next/image";
import SpecialOffers from "@/components/home/SpecialOffers";
import { ProductInterface } from "@/typescript/interface/product.interface";
import NewArriavals from "@/components/home/NewArriavals";
import MeetOurSellers from "@/components/home/MeetOurSaller";
import { useGetAllReviews } from "@/hooks/useReviewHooks";

const categoryGradients = [
  "from-[#b51898] to-[#e85acb]",
  "from-[#341d2d] to-[#b51898]",
  "from-[#493047] to-[#96ACB7]",
  "from-[#8c2678] to-[#341d2d]",
  "from-[#e85acb] to-[#8c2678]",
  "from-[#96ACB7] to-[#493047]",
];

const Home = () => {
  const { data: categoryData, isLoading, isError, error } = useGetAllCategory();
  const {data:reviewData} = useGetAllReviews()
  console.log("reviewData", reviewData)


  const {
    data: productData,
    isLoading: productIsLoading,
    isError: productIsError,
    error: productError,
  } = useGetAllProductsByCustomers();

  const categories: CategoryOutputType[] = categoryData?.data ?? [];
  const products: ProductInterface[] = productData?.data ?? [];

 
  return (
    <main className="min-h-screen bg-[#1d0f18] text-white">
      {/* Hero Slider */}
      <HeroSlider />

      {/* Categories Section */}
      <section className="px-4 py-16 sm:px-8 lg:px-14">
        <div className="mx-auto max-w-[1440px]">
          <div className="mb-9 flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="mb-2 text-sm font-semibold uppercase tracking-[3px] text-[#e85acb]">
                Explore Collections
              </p>

              <h2 className="text-2xl font-bold sm:text-3xl lg:text-4xl">
                Shop by <span className="text-[#e85acb]">Category</span>
              </h2>

              <p className="mt-2 text-sm text-[#bbaab6] sm:text-base">
                Explore our collections and find your favourites.
              </p>
            </div>

            <Link
              href="/categories"
              className="flex items-center gap-2 text-sm font-semibold text-[#e85acb] transition hover:text-white"
            >
              View All Categories
              <ArrowRight size={18} />
            </Link>
          </div>

          {/* Category Loading */}
          {isLoading && (
            <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6">
              {Array.from({ length: 6 }).map((_, index) => (
                <div
                  key={index}
                  className="h-40 animate-pulse rounded-2xl bg-[#341d2d]"
                />
              ))}
            </div>
          )}

          {/* Category Error */}
          {isError && (
            <div className="rounded-2xl border border-red-400/20 bg-[#341d2d] p-8 text-center">
              <PackageSearch size={35} className="mx-auto mb-3 text-red-400" />
              <h3 className="font-semibold">Failed to load categories</h3>
              <p className="mt-2 text-sm text-red-300">{error.message}</p>
            </div>
          )}

          {/* Category Empty State */}
          {!isLoading && !isError && categories.length === 0 && (
            <div className="rounded-2xl bg-[#341d2d] p-10 text-center">
              <ShoppingBag size={35} className="mx-auto mb-3 text-[#e85acb]" />
              <h3 className="font-semibold">No categories available</h3>
              <p className="mt-2 text-sm text-[#bbaab6]">
                New categories will appear here soon.
              </p>
            </div>
          )}

          {/* Category Cards */}
          {!isLoading && !isError && categories.length > 0 && (
            <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6">
              {categories.map((category: CategoryOutputType, index: number) => (
                <div
                  key={category.id}
                  className="group relative overflow-hidden rounded-2xl border border-white/10 bg-[#341d2d] p-5 transition duration-300 hover:-translate-y-2 hover:border-[#e85acb]/60 hover:shadow-[0_12px_35px_rgba(181,24,152,0.2)]"
                >
                  {/* Decorative Gradient */}
                  <div
                    className={`absolute -right-10 -top-10 h-28 w-28 rounded-full bg-gradient-to-br ${
                      categoryGradients[index % categoryGradients.length]
                    } opacity-20 blur-2xl transition group-hover:opacity-60`}
                  />

                  <div className="relative z-10">
                    <p className="mb-6 text-xs font-semibold uppercase tracking-widest text-[#e85acb]">
                      Collection {String(index + 1).padStart(2, "0")}
                    </p>

                    <h3 className="min-h-12 text-lg font-bold text-white transition group-hover:text-[#e85acb]">
                      {category.name}
                    </h3>

                    <Link
                      href={`/products?category=${category.id}`}
                      className="mt-5 inline-flex items-center gap-2 rounded-full bg-[#b51898] px-4 py-2 text-xs font-semibold text-white transition hover:bg-[#e85acb]"
                    >
                      View More
                      <ArrowRight size={14} />
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Products Section */}
      <section className="bg-[#281521] px-4 py-16 sm:px-8 lg:px-14">
        <div className="mx-auto max-w-[1440px]">
          <div className="mb-9 flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="mb-2 text-sm font-semibold uppercase tracking-[3px] text-[#e85acb]">
                Handpicked for you
              </p>

              <h2 className="text-2xl font-bold sm:text-3xl lg:text-4xl">
                Featured <span className="text-[#e85acb]">Products</span>
              </h2>

              <p className="mt-2 text-sm text-[#bbaab6] sm:text-base">
                Explore our handpicked collection of products, selected just for
                you.
              </p>
            </div>

            <Link
              href="/products"
              className="flex items-center gap-2 text-sm font-semibold text-[#e85acb] transition hover:text-white"
            >
              View All Products
              <ArrowRight size={18} />
            </Link>
          </div>

          {/* Product Loading */}
          {productIsLoading && (
            <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
              {Array.from({ length: 5 }).map((_, index) => (
                <div
                  key={index}
                  className="overflow-hidden rounded-2xl bg-[#341d2d]"
                >
                  <div className="h-44 animate-pulse bg-[#493047] sm:h-56" />

                  <div className="space-y-3 p-4">
                    <div className="h-4 w-3/4 animate-pulse rounded bg-[#493047]" />
                    <div className="h-4 w-1/2 animate-pulse rounded bg-[#493047]" />
                    <div className="h-8 w-full animate-pulse rounded bg-[#493047]" />
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Product Error */}
          {productIsError && (
            <div className="rounded-2xl border border-red-400/20 bg-[#341d2d] p-8 text-center">
              <PackageSearch size={35} className="mx-auto mb-3 text-red-400" />
              <h3 className="font-semibold">Failed to load products</h3>
              <p className="mt-2 text-sm text-red-300">
                {productError.message}
              </p>
            </div>
          )}

          {/* Product Empty State */}
          {!productIsLoading && !productIsError && products.length === 0 && (
            <div className="rounded-2xl bg-[#341d2d] p-10 text-center">
              <ShoppingBag size={35} className="mx-auto mb-3 text-[#e85acb]" />
              <h3 className="font-semibold">No products available</h3>
              <p className="mt-2 text-sm text-[#bbaab6]">
                We are preparing something special. Please check back soon!
              </p>
            </div>
          )}

          {/* Product Cards */}
          {!productIsLoading && !productIsError && products.length > 0 && (
            <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
              {products.map((product) => {
                const firstImage = product.product_image?.[0];
                const firstVariant = product.productVariants?.[0];

                return (
                  <Link
                    key={product.id}
                    href={`/products/${product.id}`}
                    className="group overflow-hidden rounded-2xl border border-white/10 bg-[#341d2d] transition duration-300 hover:-translate-y-1 hover:border-[#e85acb]/60 hover:shadow-[0_12px_35px_rgba(181,24,152,0.2)]"
                  >
                    {/* Product Image */}
                    <div className="relative flex h-44 items-center justify-center overflow-hidden bg-[#493047] sm:h-56">
                      {/* Fallback background */}
                      <div className="absolute inset-0 flex flex-col items-center justify-center gap-2 text-[#bbaab6]">
                        <ShoppingBag size={40} strokeWidth={1.2} />
                        <span className="text-xs">No image available</span>
                      </div>

                      {firstImage && (
                        <Image
                          src={firstImage}
                          alt={product.title}
                          loading="lazy"
                          height={100}
                          width={100}
                          onError={(event) => {
                            event.currentTarget.style.display = "none";
                          }}
                          className="relative z-10 h-full w-full object-cover transition duration-500 group-hover:scale-110"
                        />
                      )}
                    </div>

                    {/* Product Details */}
                    <div className="p-4">
                      {/* Category Name */}
                      <p className="mb-2 text-xs font-medium text-[#e85acb]">
                        {product.productCategory?.name}
                      </p>

                      {/* Product Title */}
                      <h3 className="line-clamp-2 min-h-12 font-semibold text-white transition group-hover:text-[#e85acb]">
                        {product.title}
                      </h3>

                      {/* Description */}
                      <p className="mt-2 line-clamp-2 text-xs leading-5 text-[#bbaab6]">
                        {product.description}
                      </p>

                      {/* Price and Rating */}
                      <div className="mt-4 flex flex-wrap items-center justify-between gap-2">
                        <p className="text-lg font-bold text-[#e85acb]">
                          {firstVariant?.price !== undefined
                            ? `₹${Number(firstVariant.price).toLocaleString("en-IN")}`
                            : "Price unavailable"}
                        </p>

                        <div className="flex items-center gap-1 text-xs text-[#bbaab6]">
                          <Star
                            size={14}
                            className="fill-[#e85acb] text-[#e85acb]"
                          />

                          {product.average_ratings !== null
                            ? Number(product.average_ratings).toFixed(1)
                            : "No ratings"}
                        </div>
                      </div>

                      {/* View Product */}
                      <div className="mt-4 flex items-center justify-between border-t border-white/10 pt-3">
                        <span className="text-xs text-[#bbaab6]">
                          View Details
                        </span>

                        <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#b51898] text-white transition group-hover:bg-[#e85acb]">
                          <ArrowRight size={16} />
                        </span>
                      </div>
                    </div>
                  </Link>
                );
              })}
            </div>
          )}
        </div>
      </section>

      <SpecialOffers />
      <NewArriavals />
      <MeetOurSellers />
    </main>
  );
};

export default Home;
