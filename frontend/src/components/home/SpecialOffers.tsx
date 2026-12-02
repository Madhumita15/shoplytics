
import Link from "next/link";
import {
  ArrowRight,
  Sparkles,
  Tag,
  ShoppingBag,
} from "lucide-react";

const SpecialOffers = () => {
  return (
    <section className="bg-[#1d0f18] px-4 py-14 sm:px-8 lg:px-14">
      <div className="mx-auto max-w-[1440px]">
        <div className="relative overflow-hidden rounded-3xl border border-[#e85acb]/20 bg-gradient-to-r from-[#341d2d] via-[#512044] to-[#8c2678] px-6 py-12 sm:px-12 sm:py-16 lg:px-16">
          
          {/* Decorative Background Elements */}
          <div className="absolute -right-20 -top-28 h-80 w-80 rounded-full bg-[#e85acb]/20 blur-3xl" />
          <div className="absolute -bottom-32 right-1/3 h-72 w-72 rounded-full bg-[#b51898]/30 blur-3xl" />

          {/* Decorative Circle */}
          <div className="absolute -right-10 top-1/2 hidden h-72 w-72 -translate-y-1/2 items-center justify-center rounded-full border border-white/10 bg-white/5 lg:flex">
            <div className="flex h-52 w-52 items-center justify-center rounded-full border border-white/10 bg-white/5">
              <div className="flex h-36 w-36 items-center justify-center rounded-full bg-gradient-to-br from-[#e85acb] to-[#b51898] shadow-2xl shadow-pink-900/40">
                <ShoppingBag
                  size={65}
                  strokeWidth={1.2}
                  className="text-white"
                />
              </div>
            </div>
          </div>

          {/* Content */}
          <div className="relative z-10 max-w-2xl">
            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-[#e85acb]/40 bg-[#1d0f18]/30 px-4 py-2 text-xs font-semibold uppercase tracking-[2px] text-[#ffb5ec]">
              <Sparkles size={15} />
              Special Shopping Experience
            </div>

            <h2 className="max-w-xl text-3xl font-extrabold leading-tight text-white sm:text-4xl lg:text-5xl">
              Discover More.
              <span className="block text-[#ff9be8]">
                Shop Better.
              </span>
            </h2>

            <p className="mt-5 max-w-lg text-sm leading-7 text-white/75 sm:text-base">
              Your favourite collections are waiting for you.
              Explore amazing products, discover new styles, and
              find something special at ShopLytics.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <Link
                href="/productlist"
                className="group inline-flex items-center gap-3 rounded-full bg-[#e85acb] px-7 py-3.5 text-sm font-bold text-white shadow-lg shadow-black/20 transition duration-300 hover:-translate-y-1 hover:bg-[#b51898]"
              >
                Shop Now
                <ArrowRight
                  size={18}
                  className="transition-transform group-hover:translate-x-1"
                />
              </Link>

              <Link
                href="/categories"
                className="inline-flex items-center gap-2 rounded-full border border-white/30 px-7 py-3.5 text-sm font-semibold text-white transition hover:border-[#ff9be8] hover:bg-white/10"
              >
                <Tag size={17} />
                Explore Collections
              </Link>
            </div>
          </div>

          {/* Bottom Decorative Text */}
          <div className="relative z-10 mt-12 border-t border-white/15 pt-5">
            <p className="text-xs font-medium tracking-widest text-white/50">
              YOUR STYLE · YOUR CHOICE · YOUR SHOPLYTICS
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default SpecialOffers;
