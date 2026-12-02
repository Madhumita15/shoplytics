
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

import Image from "next/image";

const DetailItem = ({ label, value }) => (
    <div className="min-w-0 space-y-1.5">
      <p className="text-xs font-medium uppercase tracking-wider text-white/40">
        {label}
      </p>
      <p className="wrap-break-word text-sm font-medium text-white">
        {value ?? "N/A"}
      </p>
    </div>
  );


   const getStatusStyle = (status: string) => {
    switch (status?.toLowerCase()) {
      case "approved":
      case "active":
        return "border-green-500/30 bg-green-500/10 text-green-400";

      case "pending":
        return "border-yellow-500/30 bg-yellow-500/10 text-yellow-400";

      case "rejected":
      case "inactive":
        return "border-red-500/30 bg-red-500/10 text-red-400";

      default:
        return "border-white/10 bg-white/5 text-white/60";
    }
  };

  

  const StatusBadge = ({ value }) => (
    <span
      className={`inline-flex rounded-full border px-3 py-1 text-xs font-semibold capitalize ${getStatusStyle(value)}`}
    >
      {value || "N/A"}
    </span>
  );

const ProductDetailsViewDialog = ({ dispatch, state }) => {
  const product = state.productDataById;

  const formatDate = (date: string) => {
    if (!date) return "N/A";

    return new Date(date).toLocaleString("en-IN", {
      day: "2-digit",
      month: "short",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  };

 

  return (
    <Dialog
      open={state.viewProduct}
      onOpenChange={(value) => {
        dispatch({
          type: "SET_VIEW_PRODUCT",
          payload: value,
        });
      }}
    >
      <DialogContent className="flex max-h-[90dvh] w-[calc(100%-2rem)] max-w-5xl flex-col gap-0 overflow-hidden border border-[#b51898]/30 bg-[#1d0f18] p-0 text-[#E27E1A]">

        {/* Header */}
        <DialogHeader className="shrink-0 border-b border-[#b51898]/25 px-6 py-5 text-left">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <DialogTitle className="text-2xl font-bold text-[#E27E1A]">
                Product Details
              </DialogTitle>

              <DialogDescription className="mt-1 text-sm text-white/50">
                Complete product information and management details.
              </DialogDescription>
            </div>

            <span className="rounded-lg border border-[#b51898]/30 bg-[#b51898]/10 px-4 py-2 text-xs font-bold tracking-widest text-[#b51898]">
              SHOPLYTICS
            </span>
          </div>
        </DialogHeader>

        {/* Scrollable Content */}
        <div className="min-h-0 flex-1 space-y-7 overflow-y-auto overscroll-contain px-6 py-6 [scrollbar-color:#b51898_#1d0f18] [scrollbar-width:thin]">

          {!product ? (
            <div className="flex min-h-48 items-center justify-center text-sm text-white/50">
              No product details available.
            </div>
          ) : (
            <>
              {/* Product Heading */}
              <section className="flex flex-wrap items-start justify-between gap-4">
                <div className="space-y-2">
                  <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#b51898]">
                    Product ID #{product.id}
                  </p>

                  <h2 className="text-2xl font-bold text-white sm:text-3xl">
                    {product.title}
                  </h2>

                  <p className="max-w-2xl text-sm leading-6 text-white/55">
                    {product.description || "No description available."}
                  </p>
                </div>

                <div className="flex flex-wrap gap-2">
                  <StatusBadge value={product.status} />
                  <StatusBadge value={product.approvalStatus} />
                </div>
              </section>

              {/* Product Images */}
              <section className="space-y-4">
                <div className="flex items-center gap-3">
                  <div className="h-6 w-1 rounded-full bg-[#E27E1A]" />
                  <h3 className="text-base font-bold text-white">
                    Product Gallery
                  </h3>

                  <span className="rounded-full bg-[#b51898]/10 px-2.5 py-1 text-xs text-[#b51898]">
                    {product.product_image?.length || 0} Images
                  </span>
                </div>

                {product.product_image?.length > 0 ? (
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3">
                    {product.product_image.map((img: string, index: number) => (
                      <div
                        key={index}
                        className="group overflow-hidden rounded-xl border border-white/10 bg-[#140a11] transition hover:border-[#b51898]/60"
                      >
                        <div className="relative aspect-[4/3] overflow-hidden">
                          <Image
                            src={img}
                            alt={`${product.title} image ${index + 1}`}
                            fill
                            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                            className="object-contain p-2 transition duration-500 group-hover:scale-105"
                          />

                          <span className="absolute bottom-3 left-3 rounded-md border border-white/10 bg-black/70 px-3 py-1 text-xs text-white">
                            Image {index + 1}
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="rounded-xl border border-dashed border-white/15 py-12 text-center text-sm text-white/40">
                    No product images available.
                  </div>
                )}
              </section>

              {/* Product Information */}
              <section className="space-y-4">
                <div className="flex items-center gap-3">
                  <div className="h-6 w-1 rounded-full bg-[#b51898]" />
                  <h3 className="text-base font-bold text-white">
                    Product Information
                  </h3>
                </div>

                <div className="grid grid-cols-1 gap-5 rounded-xl border border-white/10 bg-white/[0.035] p-5 sm:grid-cols-2 lg:grid-cols-3">
                  <DetailItem
                    label="Product ID"
                    value={`#${product.id}`}
                  />

                  <DetailItem
                    label="Product Name"
                    value={product.title}
                  />

                  <DetailItem
                    label="Category"
                    value={product.productCategory?.name}
                  />

                  <DetailItem
                    label="Category ID"
                    value={product.category}
                  />

                  <DetailItem
                    label="Total Variants"
                    value={product.productVariants?.length ?? 0}
                  />

                  <DetailItem
                    label="Total Reviews"
                    value={product.totalReviews ?? 0}
                  />

                  <DetailItem
                    label="Average Rating"
                    value={
                      product.average_ratings != null
                        ? `${product.average_ratings} / 5`
                        : "Not rated yet"
                    }
                  />

                  <DetailItem
                    label="Created At"
                    value={formatDate(product.createdAt)}
                  />

                  <DetailItem
                    label="Last Updated"
                    value={formatDate(product.updatedAt)}
                  />
                </div>

                {/* Full Description */}
                <div className="space-y-2 rounded-xl border border-white/10 bg-white/[0.035] p-5">
                  <p className="text-xs font-semibold uppercase tracking-wider text-white/40">
                    Full Description
                  </p>

                  <p className="whitespace-pre-wrap break-words text-sm leading-7 text-white/75">
                    {product.description || "No description available."}
                  </p>
                </div>
              </section>

              {/* Variants */}
              <section className="space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <div className="h-6 w-1 rounded-full bg-[#E27E1A]" />
                    <h3 className="text-base font-bold text-white">
                      Product Variants
                    </h3>
                  </div>

                  <span className="rounded-full border border-[#b51898]/30 bg-[#b51898]/10 px-3 py-1 text-xs font-semibold text-[#b51898]">
                    {product.productVariants?.length || 0} Variants
                  </span>
                </div>

                {product.productVariants?.length > 0 ? (
                  <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                    {product.productVariants.map((variant, index) => (
                      <div
                        key={variant.id}
                        className="space-y-4 rounded-xl border border-white/10 bg-white/[0.035] p-5 transition hover:border-[#b51898]/40"
                      >
                        <div className="flex items-center justify-between">
                          <h4 className="font-semibold text-[#E27E1A]">
                            Variant {index + 1}
                          </h4>

                          <span className="rounded-md border border-[#b51898]/20 bg-[#b51898]/10 px-2 py-1 text-xs text-[#b51898]">
                            ID #{variant.id}
                          </span>
                        </div>

                        <div className="grid grid-cols-2 gap-4">
                          <DetailItem
                            label="Size"
                            value={variant.size}
                          />

                          <DetailItem
                            label="Color"
                            value={variant.color}
                          />

                          <DetailItem
                            label="Price"
                            value={`₹${variant.price}`}
                          />

                          <DetailItem
                            label="Available Stock"
                            value={variant.stock}
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="rounded-xl border border-dashed border-white/15 py-10 text-center text-sm text-white/40">
                    No variants available.
                  </div>
                )}
              </section>

              {/* Category Details */}
              <section className="space-y-4">
                <div className="flex items-center gap-3">
                  <div className="h-6 w-1 rounded-full bg-[#b51898]" />
                  <h3 className="text-base font-bold text-white">
                    Category Information
                  </h3>
                </div>

                <div className="grid grid-cols-1 gap-4 rounded-xl border border-white/10 bg-white/[0.035] p-5 sm:grid-cols-2">
                  <DetailItem
                    label="Category ID"
                    value={product.productCategory?.id}
                  />

                  <DetailItem
                    label="Category Name"
                    value={product.productCategory?.name}
                  />

                  <DetailItem
                    label="Category Status"
                    value={
                      <StatusBadge value={product.productCategory?.status} />
                    }
                  />

                  <div className="sm:col-span-2">
                    <DetailItem
                      label="Category Description"
                      value={product.productCategory?.description}
                    />
                  </div>
                </div>
              </section>

              {/* Vendor / Owner Information */}
              <section className="space-y-4">
                <div className="flex items-center gap-3">
                  <div className="h-6 w-1 rounded-full bg-[#E27E1A]" />
                  <h3 className="text-base font-bold text-white">
                    Product Owner Information
                  </h3>
                </div>

                <div className="flex flex-col gap-5 rounded-xl border border-white/10 bg-white/[0.035] p-5 sm:flex-row sm:items-center">
                  <div className="relative h-16 w-16 shrink-0 overflow-hidden rounded-full border-2 border-[#b51898]/50 bg-[#140a11]">
                    {product.user?.profile_image ? (
                      <Image
                        src={product.user.profile_image}
                        alt={product.user.name || "Product owner"}
                        fill
                        sizes="64px"
                        className="object-cover"
                      />
                    ) : (
                      <div className="flex h-full w-full items-center justify-center text-xl font-bold text-[#E27E1A]">
                        {product.user?.name?.charAt(0)?.toUpperCase() || "U"}
                      </div>
                    )}
                  </div>

                  <div className="grid flex-1 grid-cols-1 gap-4 sm:grid-cols-2">
                    <DetailItem
                      label="Owner ID"
                      value={product.user?.id}
                    />

                    <DetailItem
                      label="Owner Name"
                      value={product.user?.name}
                    />

                    <DetailItem
                      label="Email Address"
                      value={product.user?.email}
                    />

                    <DetailItem
                      label="Role"
                      value={product.user?.role}
                    />

                    {product.user?.shopName && (
                      <DetailItem
                        label="Shop Name"
                        value={product.user.shopName}
                      />
                    )}

                    {product.user?.shopAddress && (
                      <DetailItem
                        label="Shop Address"
                        value={product.user.shopAddress}
                      />
                    )}

                  </div>
                </div>
              </section>

              {/* Image Public IDs */}
              <section className="space-y-3">
                <div className="flex items-center gap-3">
                  <div className="h-6 w-1 rounded-full bg-[#b51898]" />
                  <h3 className="text-base font-bold text-white">
                    Image Storage Information
                  </h3>
                </div>

                <div className="space-y-3 rounded-xl border border-white/10 bg-white/[0.035] p-5">
                  {product.product_public_id?.length > 0 ? (
                    product.product_public_id.map(
                      (publicId: string, index: number) => (
                        <div
                          key={index}
                          className="space-y-1 rounded-lg bg-[#140a11] p-3"
                        >
                          <p className="text-xs font-semibold text-[#E27E1A]">
                            Image {index + 1} Public ID
                          </p>

                          <p className="break-all text-xs leading-5 text-white/50">
                            {publicId}
                          </p>
                        </div>
                      ),
                    )
                  ) : (
                    <p className="text-sm text-white/40">
                      No public IDs available.
                    </p>
                  )}
                </div>
              </section>
            </>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default ProductDetailsViewDialog;
