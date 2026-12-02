"use client";

import { useGetAllVendors } from "@/hooks/useVendorHooks";
import { VendorType } from "@/typescript/interface/vendor.interface";
import { MapPin, Store, BadgeCheck } from "lucide-react";
import Image from "next/image";



const MeetOurSellers = () => {
  const {
    data: vendorsData,
    isLoading: vendorIsLoading,
    isError: vendorIsError,
    error: vendorError,
  } = useGetAllVendors();

  const vendors: VendorType[] = vendorsData?.data ?? [];

  return (
    <section className="bg-[#1d0f18] px-4 py-16 sm:px-8 lg:px-16">
      <div className="mx-auto max-w-7xl">

        {/* Heading */}
        <div className="mb-10 text-center">
          <p className="mb-2 text-sm font-semibold uppercase tracking-[3px] text-[#e85acb]">
            Trusted Marketplace
          </p>

          <h2 className="text-2xl font-bold text-white sm:text-3xl lg:text-4xl">
            Meet Our <span className="text-[#e85acb]">Sellers</span>
          </h2>

          <p className="mt-2 text-sm text-[#bbaab6] sm:text-base">
            Discover the trusted sellers bringing quality products to you.
          </p>
        </div>

        {/* Loading */}
        {vendorIsLoading && (
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {Array.from({ length: 4 }).map((_, index) => (
              <div
                key={index}
                className="h-64 animate-pulse rounded-2xl bg-[#341d2d]"
              />
            ))}
          </div>
        )}

        {/* Error */}
        {vendorIsError && (
          <p className="text-center text-red-400">
            {vendorError.message}
          </p>
        )}

        {/* Empty */}
        {!vendorIsLoading && !vendorIsError && vendors.length === 0 && (
          <p className="text-center text-[#bbaab6]">
            No sellers available right now.
          </p>
        )}

        {/* Vendor Cards */}
        {!vendorIsLoading && !vendorIsError && vendors.length > 0 && (
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {vendors
              .filter((vendor) => vendor.vendorStatus === "approved")
              .slice(0, 4)
              .map((vendor) => (
                <div
                  key={vendor.id}
                  className="group rounded-2xl border border-white/10 bg-[#341d2d] p-5 transition duration-300 hover:-translate-y-1 hover:border-[#e85acb]/50 hover:shadow-[0_12px_35px_rgba(181,24,152,0.15)]"
                >
                  {/* Profile */}
                  <div className="mb-5 flex items-center gap-3">
                    {vendor.profile_image ? (
                      <Image
                      height={100}
                      width={100}
                        src={vendor.profile_image}
                        alt={vendor.name}
                        className="h-14 w-14 rounded-full border-2 border-[#e85acb]/40 object-cover"
                      />
                    ) : (
                      <div className="flex h-14 w-14 items-center justify-center rounded-full bg-[#493047] text-[#e85acb]">
                        <Store size={25} />
                      </div>
                    )}

                    <div className="min-w-0">
                      <h3 className="truncate font-bold text-white">
                        {vendor.shopName || `${vendor.name}'s Store`}
                      </h3>

                      <p className="text-xs text-[#96ACB7]">
                        {vendor.name}
                      </p>
                    </div>
                  </div>

                  {/* Approved */}
                  <div className="mb-4 flex items-center gap-2 text-xs font-medium text-[#e85acb]">
                    <BadgeCheck size={16} />
                    Verified Seller
                  </div>

                  {/* Address */}
                  <div className="flex items-start gap-2 border-t border-white/10 pt-4 text-sm text-[#bbaab6]">
                    <MapPin
                      size={16}
                      className="mt-0.5 shrink-0 text-[#e85acb]"
                    />

                    <p className="line-clamp-2">
                      {vendor.shopAddress || "Location not provided"}
                    </p>
                  </div>
                </div>
              ))}
          </div>
        )}

      </div>
    </section>
  );
};

export default MeetOurSellers;