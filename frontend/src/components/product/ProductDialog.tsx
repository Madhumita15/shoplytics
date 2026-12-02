import { productValidation } from "@/services/validations/product.validation";
import { ProductFormType, ProductType } from "@/typescript/type/product.type";
import { yupResolver } from "@hookform/resolvers/yup";
import { Controller, useFieldArray, useForm } from "react-hook-form";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "../ui/button";
import { productInput } from "@/services/json/product.input";
import DynamicInput from "../DynamicInput";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectTrigger,
  SelectValue,
} from "../ui/select";
import Image from "next/image";
import { Input } from "../ui/input";
import { toast } from "sonner";
import {
  useCreateProduct,
  useGetAllProductByAdmin,
  useGetAllProductByVendor,
  useUpdateProduct,
} from "@/hooks/useProductHooks";
import { Spinner } from "../ui/spinner";
import { useGetAllCategory } from "@/hooks/useCategoryHooks";
import { CategoryOutputType } from "@/typescript/interface/category.interface";
import { useEffect } from "react";
import { ProductInterface } from "@/typescript/interface/product.interface";

const ProductDialog = ({ state, dispatch, type }) => {
  const { mutateAsync: createMutateAsync, isPending: createIsPending } =
    useCreateProduct();
  const { mutateAsync: updateMutateAsync, isPending: updateIsPending } =
    useUpdateProduct();
  const { data: categoryData } = useGetAllCategory();
  const { data: productData } = useGetAllProductByAdmin({ page: 0, limit: 0 });
  const { data: vendorData } = useGetAllProductByVendor();
  console.log("vendorData", vendorData)
  const updatedCategoryData = categoryData?.data?.filter(
    (category: CategoryOutputType) => category.status === "active",
  );
  const {
    register,
    formState: { errors },
    reset,
    setValue,
    control,
    handleSubmit,
  } = useForm<ProductFormType>({
    resolver: yupResolver(productValidation),
    defaultValues: {
      title: "",
      description: "",
      category: "",
      variants: [{ size: "", color: "", stock: 0, price: 0 }],
      product_image: [],
    },
  });

  //   fields → contains the currently rendered variant rows.
  // append → adds a new variant.
  // remove → removes a variant by index.

  const { append, remove, fields } = useFieldArray({
    control,
    name: "variants",
  });

  const onSubmit = async (data: ProductFormType) => {
    console.log("data", data);

    const formData = new FormData();
    formData.append("title", data.title);
    formData.append("description", data.description);
    formData.append("category", data.category);
    if (data.variants) {
      formData.append("variants", JSON.stringify(data.variants));
    }

    if (data.product_image?.length) {
      data.product_image.forEach((img) =>
        formData.append("product_image", img),
      );
    }
    if (state.isCategoryEdit) {
      await updateMutateAsync({ data: formData, id: state.isCategoryEdit });
    } else {
      await createMutateAsync({ data: formData });
    }
    reset({
      title: "",
      description: "",
      category: "",
      variants: [{ size: "", color: "", stock: 0, price: 0 }],
      product_image: [],
    });
    dispatch({
      type: "TOGGLE_DIALOG",
      payload: false,
    });
    dispatch({
      type: "SET_IS_PREVIEW_PRODUCTS_IMAGE",
      payload: null,
    });
    dispatch({
      type: "SET_IS_CATEGORY_EDIT",
      payload: null,
    });
  };

  useEffect(() => {
    if (!state.isCategoryEdit) {
      return;
    }
    console.log(state.isCategoryEdit);
    let productEditData;
    if (type === "vendor") {
      
      productEditData = vendorData?.data?.find(
        (product: ProductInterface) => product.id === state.isCategoryEdit,
      );

      console.log("productEditData", productEditData)
    }

    if (type === "admin") {
      productEditData = productData?.data?.find(
        (product: ProductInterface) => product.id === state.isCategoryEdit,
      );
    }

    console.log("product", productEditData);
    reset({
      title: productEditData.title ?? "",
      description: productEditData.description ?? "",
      category: String(productEditData.category) ?? "",
      variants: productEditData?.productVariants?.length
        ? productEditData?.productVariants?.map((variant) => ({
            id: variant.id,
            size: variant.size,
            color: variant.color,
            stock: variant.stock,
            price: variant.price,
          }))
        : [{ size: "", color: "", stock: 0, price: 0 }],
    });
    if (
      productEditData.product_image &&
      productEditData.product_image.length > 0
    ) {
      dispatch({
        type: "SET_IS_PREVIEW_PRODUCTS_IMAGE",
        payload: productEditData.product_image,
      });
    }
  }, [state.isCategoryEdit, reset, productData?.data, dispatch]);

  return (
    <>
      <Dialog
        open={state.open}
        onOpenChange={(value) => {
          dispatch({
            type: "TOGGLE_DIALOG",
            payload: value,
          });
          reset({
            title: "",
            description: "",
            category: "",
            variants: [{ size: "", color: "", stock: 0, price: 0 }],
            product_image: [],
          });
          dispatch({
            type: "SET_IS_PREVIEW_PRODUCTS_IMAGE",
            payload: null,
          });
          dispatch({
            type: "SET_IS_CATEGORY_EDIT",
            payload: null,
          });
        }}
      >
        <DialogContent className="flex max-h-[90dvh] w-[calc(100%-2rem)] max-w-3xl flex-col gap-0 overflow-hidden border border-[#b51898]/30 bg-[#1d0f18] p-0 text-[#E27E1A] shadow-[0_20px_80px_rgba(0,0,0,0.6)]">
          {/* Header */}
          <DialogHeader className="shrink-0 border-b border-[#b51898]/25 bg-[#1d0f18] px-6 py-5 text-left">
            <div className="flex items-center justify-between">
              <div>
                <DialogTitle className="text-2xl font-bold tracking-wide text-[#E27E1A]">
                  {state.isCategoryEdit ? "Edit Product" : "Add New Product"}
                </DialogTitle>

                <DialogDescription className="mt-1 text-sm text-white/50">
                  {state.isCategoryEdit
                    ? "Update your product information, variants and images."
                    : "Fill in the details to add a new product to Shoplytics."}
                </DialogDescription>
              </div>

              <div className="hidden rounded-xl border border-[#b51898]/30 bg-[#b51898]/10 px-4 py-2 sm:block">
                <span className="text-xs font-semibold tracking-widest text-[#b51898]">
                  SHOPLYTICS
                </span>
              </div>
            </div>
          </DialogHeader>

          {/* Form */}
          <form
            onSubmit={handleSubmit(onSubmit)}
            className="flex min-h-0 flex-1 flex-col overflow-hidden"
          >
            {/* Scrollable Form Content */}
            <div className="min-h-0 flex-1 space-y-7 overflow-y-auto overscroll-contain px-6 py-6 [scrollbar-color:#b51898_#1d0f18] [scrollbar-width:thin]">
              {/* Basic Information */}
              <section className="space-y-4">
                <div className="flex items-center gap-3">
                  <div className="h-6 w-1 rounded-full bg-[#E27E1A]" />
                  <h3 className="text-base font-bold tracking-wide text-white">
                    Basic Information
                  </h3>
                </div>

                <div className="space-y-4">
                  {productInput.map((input) => (
                    <DynamicInput<ProductType>
                      key={input.name}
                      name={input.name}
                      label={input.label}
                      required={input.required}
                      type={input.type}
                      error={errors[input.name]?.message}
                      Icon={input.icon}
                      register={register}
                      loading={updateIsPending || createIsPending}
                      placeholder={input.placeholder}
                    />
                  ))}
                </div>
              </section>

              {/* Category */}
              <section className="space-y-3">
                <div className="flex items-center gap-3">
                  <div className="h-6 w-1 rounded-full bg-[#b51898]" />
                  <h3 className="text-base font-bold text-white">
                    Product Category
                  </h3>
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-medium text-white/80">
                    Select Category <span className="text-[#b51898]">*</span>
                  </label>

                  <Controller
                    name="category"
                    control={control}
                    render={({ field }) => (
                      <Select
                        disabled={updateIsPending || createIsPending}
                        value={field.value}
                        onValueChange={field.onChange}
                      >
                        <SelectTrigger className="h-11 w-full border border-white/15 bg-white/[0.04] text-white shadow-none transition hover:border-[#b51898]/60 focus:ring-2 focus:ring-[#b51898]/30 data-[placeholder]:text-white/40">
                          <SelectValue placeholder="Choose a product category" />
                        </SelectTrigger>

                        <SelectContent className="border border-[#b51898]/30 bg-[#26131f] text-white">
                          <SelectGroup>
                            <SelectLabel className="text-[#E27E1A]">
                              Available Categories
                            </SelectLabel>

                            {updatedCategoryData?.map(
                              (item: CategoryOutputType) => (
                                <SelectItem
                                  key={item.id}
                                  value={String(item.id)}
                                  className="cursor-pointer focus:bg-[#b51898]/20 focus:text-[#E27E1A]"
                                >
                                  {item.name}
                                </SelectItem>
                              ),
                            )}
                          </SelectGroup>
                        </SelectContent>
                      </Select>
                    )}
                  />

                  {errors?.category && (
                    <p className="text-xs text-red-400">
                      {errors.category.message}
                    </p>
                  )}
                </div>
              </section>

              {/* Product Variants */}
              <section className="space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <div className="h-6 w-1 rounded-full bg-[#E27E1A]" />
                    <div>
                      <h3 className="text-base font-bold text-white">
                        Product Variants
                      </h3>
                      <p className="text-xs text-white/40">
                        Manage size, color, price and stock.
                      </p>
                    </div>
                  </div>

                  <span className="rounded-full border border-[#b51898]/30 bg-[#b51898]/10 px-3 py-1 text-xs font-semibold text-[#b51898]">
                    {fields.length} Variants
                  </span>
                </div>

                <div className="space-y-4">
                  {fields.map((field, index) => (
                    <div
                      key={field.id}
                      className="group relative space-y-4 rounded-xl border border-white/10 bg-white/[0.035] p-4 transition hover:border-[#b51898]/40 sm:p-5"
                    >
                      <div className="flex items-center justify-between">
                        <h4 className="text-sm font-semibold text-[#E27E1A]">
                          Variant {index + 1}
                        </h4>

                        <button
                          disabled={updateIsPending || createIsPending}
                          type="button"
                          onClick={() => remove(index)}
                          className="rounded-lg border border-red-500/20 bg-red-500/5 px-3 py-1.5 text-xs font-medium text-red-400 transition hover:border-red-500/50 hover:bg-red-500/15 disabled:cursor-not-allowed disabled:opacity-40"
                        >
                          Remove
                        </button>
                      </div>

                      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                        {/* Size */}
                        <div className="space-y-2">
                          <label className="text-xs font-medium text-white/70">
                            Product Size
                          </label>

                          <input
                            disabled={updateIsPending || createIsPending}
                            placeholder="e.g. M, L, XL"
                            type="text"
                            {...register(`variants.${index}.size`)}
                            className="h-11 w-full rounded-lg border border-white/10 bg-[#140a11] px-3 text-sm text-white outline-none transition placeholder:text-white/25 focus:border-[#b51898] focus:ring-2 focus:ring-[#b51898]/20 disabled:opacity-50"
                          />

                          {errors?.variants?.[index]?.size && (
                            <p className="text-xs text-red-400">
                              {errors.variants[index].size.message}
                            </p>
                          )}
                        </div>

                        {/* Color */}
                        <div className="space-y-2">
                          <label className="text-xs font-medium text-white/70">
                            Product Color
                          </label>

                          <input
                            disabled={updateIsPending || createIsPending}
                            placeholder="e.g. Black, White"
                            type="text"
                            {...register(`variants.${index}.color`)}
                            className="h-11 w-full rounded-lg border border-white/10 bg-[#140a11] px-3 text-sm text-white outline-none transition placeholder:text-white/25 focus:border-[#b51898] focus:ring-2 focus:ring-[#b51898]/20 disabled:opacity-50"
                          />

                          {errors?.variants?.[index]?.color && (
                            <p className="text-xs text-red-400">
                              {errors.variants[index].color.message}
                            </p>
                          )}
                        </div>

                        {/* Stock */}
                        <div className="space-y-2">
                          <label className="text-xs font-medium text-white/70">
                            Available Stock
                          </label>

                          <input
                            disabled={updateIsPending || createIsPending}
                            placeholder="Enter stock quantity"
                            type="number"
                            {...register(`variants.${index}.stock`)}
                            className="h-11 w-full rounded-lg border border-white/10 bg-[#140a11] px-3 text-sm text-white outline-none transition placeholder:text-white/25 focus:border-[#b51898] focus:ring-2 focus:ring-[#b51898]/20 disabled:opacity-50"
                          />

                          {errors?.variants?.[index]?.stock && (
                            <p className="text-xs text-red-400">
                              {errors.variants[index].stock.message}
                            </p>
                          )}
                        </div>

                        {/* Price */}
                        <div className="space-y-2">
                          <label className="text-xs font-medium text-white/70">
                            Product Price (₹)
                          </label>

                          <input
                            disabled={updateIsPending || createIsPending}
                            placeholder="Enter product price"
                            type="number"
                            {...register(`variants.${index}.price`)}
                            className="h-11 w-full rounded-lg border border-white/10 bg-[#140a11] px-3 text-sm text-white outline-none transition placeholder:text-white/25 focus:border-[#b51898] focus:ring-2 focus:ring-[#b51898]/20 disabled:opacity-50"
                          />

                          {errors?.variants?.[index]?.price && (
                            <p className="text-xs text-red-400">
                              {errors.variants[index].price.message}
                            </p>
                          )}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

                {errors?.variants && (
                  <p className="text-xs text-red-400">
                    {errors.variants.message}
                  </p>
                )}

                <button
                  disabled={updateIsPending || createIsPending}
                  type="button"
                  onClick={() =>
                    append({
                      stock: 0,
                      price: 0,
                      size: "",
                      color: "",
                    })
                  }
                  className="flex w-full items-center justify-center gap-2 rounded-xl border border-dashed border-[#b51898]/50 bg-[#b51898]/5 py-3 text-sm font-semibold text-[#b51898] transition hover:border-[#b51898] hover:bg-[#b51898]/15 disabled:cursor-not-allowed disabled:opacity-40"
                >
                  <span className="text-lg">+</span>
                  Add Another Variant
                </button>
              </section>

              {/* Product Images */}
              <section className="space-y-4">
                <div className="flex items-center gap-3">
                  <div className="h-6 w-1 rounded-full bg-[#b51898]" />
                  <div>
                    <h3 className="text-base font-bold text-white">
                      Product Images
                    </h3>
                    <p className="text-xs text-white/40">
                      Upload up to 5 images. Maximum 1 MB per image.
                    </p>
                  </div>
                </div>

                {/* Image Preview */}
                {state.isProductsPreviewImage && (
                  <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-5">
                    {state.isProductsPreviewImage?.map(
                      (img: string, index: number) => (
                        <div
                          key={index}
                          className="group relative overflow-hidden rounded-xl border border-white/10 bg-[#140a11] p-1 transition hover:border-[#b51898]/60"
                        >
                          <Image
                            src={img}
                            width={150}
                            height={150}
                            className="h-28 w-full rounded-lg object-cover"
                            alt={`Product image ${index + 1}`}
                          />

                          <span className="absolute bottom-2 left-2 rounded-md bg-black/70 px-2 py-1 text-[10px] text-white">
                            Image {index + 1}
                          </span>
                        </div>
                      ),
                    )}
                  </div>
                )}

                {/* File Upload */}
                <div className="rounded-xl border border-dashed border-[#b51898]/40 bg-[#b51898]/5 p-5 transition hover:border-[#b51898]/80">
                  <div className="mb-3 text-center">
                    <div className="mx-auto mb-2 flex h-11 w-11 items-center justify-center rounded-full bg-[#b51898]/15 text-xl text-[#E27E1A]">
                      ↑
                    </div>

                    <p className="text-sm font-semibold text-white">
                      Choose product images
                    </p>

                    <p className="mt-1 text-xs text-white/40">
                      PNG, JPG or GIF
                    </p>
                  </div>

                  <Input
                    disabled={updateIsPending || createIsPending}
                    type="file"
                    accept="image/*"
                    multiple={true}
                    onChange={(e) => {
                      const files = Array.from(e.target.files || []);

                      if (files.length > 5) {
                        toast.error("You can upload a maximum 5 images");
                        e.target.value = "";
                        return;
                      }

                      const invalidateFiles = files.find(
                        (file) => file.size > 1 * 1024 * 1024,
                      );

                      if (invalidateFiles) {
                        toast.error("Each file size must be less than 1 MB");
                        e.target.value = "";
                        return;
                      }

                      setValue("product_image", files);

                      dispatch({
                        type: "SET_IS_PREVIEW_PRODUCTS_IMAGE",
                        payload: files?.map((file) =>
                          URL.createObjectURL(file),
                        ),
                      });
                    }}
                    className="h-auto cursor-pointer border-white/10 bg-[#140a11] text-xs text-white file:mr-3 file:cursor-pointer file:rounded-lg file:border-0 file:bg-[#b51898]/20 file:px-3 file:py-2 file:font-semibold file:text-[#E27E1A] hover:file:bg-[#b51898]/30"
                  />
                </div>
              </section>
            </div>

            {/* Fixed Footer */}
            <DialogFooter className="shrink-0 flex-row justify-end gap-3 border-t border-[#b51898]/25 bg-[#1d0f18] px-6 py-4">
              <Button
                type="button"
                disabled={updateIsPending || createIsPending}
                variant="outline"
                onClick={() => {
                  reset({
                    title: "",
                    description: "",
                    category: "",
                    variants: [{ size: "", color: "", stock: 0, price: 0 }],
                    product_image: [],
                  });
                  dispatch({
                    type: "SET_IS_PREVIEW_PRODUCTS_IMAGE",
                    payload: null,
                  });
                  dispatch({
                    type: "SET_IS_CATEGORY_EDIT",
                    payload: null,
                  });
                  dispatch({ type: "TOGGLE_DIALOG", payload: false });
                }}
                className="border-white/15 bg-white/5 text-white hover:bg-white/10 hover:text-white cursor-pointer"
              >
                Cancel
              </Button>

              <Button
                disabled={updateIsPending || createIsPending}
                type="submit"
                className="min-w-32 bg-[#E27E1A] cursor-pointer font-semibold text-[#1d0f18] shadow-lg shadow-[#E27E1A]/10 transition hover:bg-[#f39836] disabled:opacity-50"
              >
                {updateIsPending || createIsPending ? (
                  <Spinner />
                ) : state.isCategoryEdit ? (
                  "Update Product"
                ) : (
                  "Add Product"
                )}
              </Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>
    </>
  );
};

export default ProductDialog;
