
"use client";

import Image from "next/image";
import Link from "next/link";

import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination, Navigation } from "swiper/modules";

import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/navigation";

const slides = [
  {
    id: 1,
    title: "Discover Your Perfect Style",
    subtitle: "NEW COLLECTION",
    description:
      "Explore the latest trends and find products that match your style.",
    image: "/banners/banner1.png",
    button: "Explore Products",
    path: "/products",
  },
  {
    id: 2,
    title: "Upgrade Your Everyday Life",
    subtitle: "EXCLUSIVE COLLECTION",
    description:
      "Discover quality products at prices you'll love.",
    image: "/banners/banner2.png",
    button: "Shop Now",
    path: "/products",
  },
  {
    id: 3,
    title: "Shopping Made Smarter",
    subtitle: "SPECIAL OFFERS",
    description:
      "Find your favourites and enjoy a seamless shopping experience.",
    image: "/banners/banner3.png",
    button: "Discover More",
    path: "/products",
  },
];

const HeroSlider = () => {
  return (
    <section className="w-full overflow-hidden">

      <Swiper
        modules={[Autoplay, Pagination, Navigation]}
        spaceBetween={0}
        slidesPerView={1}
        loop={true}
        autoplay={{
          delay: 4000,
          disableOnInteraction: false,
        }}
        pagination={{
          clickable: true,
        }}
        navigation={true}
        className="heroSwiper"
      >
        {slides.map((slide) => (
          <SwiperSlide key={slide.id}>
            <div className="relative h-[420px] w-full sm:h-[500px] lg:h-[600px]">

              {/* Background Image */}
              <Image
                src={slide.image}
                alt={slide.title}
                fill
                priority={slide.id === 1}
                sizes="100vw"
                className="object-cover"
              />

              {/* Dark Overlay */}
              <div className="absolute inset-0 bg-gradient-to-r from-[#1d0f18]/95 via-[#1d0f18]/70 to-transparent" />

              {/* Content */}
              <div className="relative z-10 mx-auto flex h-full max-w-7xl items-center px-6 sm:px-10">

                <div className="max-w-xl">

                  <p className="mb-4 text-sm font-bold tracking-[3px] text-[#e85acb] sm:text-base">
                    {slide.subtitle}
                  </p>

                  <h1 className="text-3xl font-bold leading-tight text-white sm:text-5xl lg:text-6xl">
                    {slide.title}
                  </h1>

                  <p className="mt-5 max-w-lg text-sm leading-7 text-[#d0d8dc] sm:text-base">
                    {slide.description}
                  </p>

                  <Link
                    href={slide.path}
                    className="mt-8 inline-flex cursor-pointer items-center rounded-lg bg-[#b51898] px-7 py-3.5 font-semibold text-white transition-all hover:bg-[#96127d]"
                  >
                    {slide.button}
                  </Link>

                </div>
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>

      <style jsx global>{`
        .heroSwiper .swiper-pagination-bullet {
          background: #ffffff;
          opacity: 0.6;
        }

        .heroSwiper .swiper-pagination-bullet-active {
          background: #b51898;
          opacity: 1;
        }

        .heroSwiper .swiper-button-next,
        .heroSwiper .swiper-button-prev {
          color: #ffffff;
        }

        .heroSwiper .swiper-button-next:hover,
        .heroSwiper .swiper-button-prev:hover {
          color: #e85acb;
        }
      `}</style>

    </section>
  );
};

export default HeroSlider;
