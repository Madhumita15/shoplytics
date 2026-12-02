import React, { useEffect } from "react";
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
import { productCategoryInput } from "@/services/json/productCategory.input";
import DynamicInput from "../DynamicInput";
import { ProductCategoryType } from "@/typescript/type/productCategory.type";
import { yupResolver } from "@hookform/resolvers/yup";
import { useForm } from "react-hook-form";
import { productCategoryValidation } from "@/services/validations/productCategoryValidation";
import {
  useCreateCategory,
  useGetCategoryByAdmin,
  useUpdateCategory,
} from "@/hooks/useCategoryHooks";
import { Spinner } from "../ui/spinner";
import { CategoryOutputType } from "@/typescript/interface/category.interface";
import { useCreateBlogCategory, useUpdateBlogCategory } from "@/hooks/useBlogCategoryHooks";

const ProductCategoryDialog = ({ state, dispatch, type }) => {
  const { data: categoryData } = useGetCategoryByAdmin();
  const { mutateAsync, isPending, isError, error } = useCreateCategory();
  const {
    mutateAsync: updateMutateAsync,
    isPending: updateIsPending,
    isError: updateIsError,
    error: updateError,
  } = useUpdateCategory();

  const {mutateAsync: createBlogMutateAsync, isPending:blogCreateIsPending} = useCreateBlogCategory()
  const {mutateAsync: updateBlogMutateAsync, isPending: blogUpdateIsPending} = useUpdateBlogCategory()
  const {
    register,
    formState: { errors },
    reset,
    handleSubmit,
  } = useForm<ProductCategoryType>({
    resolver: yupResolver(productCategoryValidation),
    defaultValues: {
      name: "",
      description: "",
    },
  });

  const onSubmit = async (data: ProductCategoryType) => {
    console.log("data", data);
    if(type === "product"){
      if (state.isCategoryEdit) {
      await updateMutateAsync({ data: data, id: state.isCategoryEdit });
      dispatch({
        type: "SET_IS_CATEGORY_EDIT",
        payload: null,
      });
    } else {
      await mutateAsync(data);
    }

    }

    if(type === "blog"){
      if (state.isCategoryEdit) {
      await updateBlogMutateAsync({ data: data, id: state.isCategoryEdit });
      dispatch({
        type: "SET_IS_CATEGORY_EDIT",
        payload: null,
      });
    } else {
      await createBlogMutateAsync(data);
    }

    }
    
    dispatch({
      type: "TOGGLE_DIALOG",
      payload: false,
    });
    reset({
      name: "",
      description: "",
    });
  };

  useEffect(() => {
    if (!state.isCategoryEdit) {
      return;
    }
    const categoryEditData = categoryData?.data?.find(
      (category: CategoryOutputType) => category.id === state.isCategoryEdit,
    );
    reset({
      name: categoryEditData.name ?? "",
      description: categoryEditData.description ?? "",
    });
  }, [state.isCategoryEdit]);

  return (
    <>
      <Dialog
        open={state.open}
        onOpenChange={(value) => {
          dispatch({
            type: "TOGGLE_DIALOG",
            payload: value,
          });
        }}
      >
        <DialogContent className="sm:max-w-sm">
          <DialogHeader>
            <DialogTitle>
              Add {type === "blog" ? "Blog" : "Product"}
            </DialogTitle>
            <DialogDescription>
              Make changes to your profile here. Click save when you&apos;re
              done.
            </DialogDescription>
          </DialogHeader>
          <form onSubmit={handleSubmit(onSubmit)}>
            {productCategoryInput.map((input) => (
              <DynamicInput<ProductCategoryType>
                key={input.name}
                name={input.name}
                label={input.label}
                required={input.required}
                type={input.type}
                error={errors[input.name]?.message}
                Icon={input.icon}
                register={register}
                loading={isPending || updateIsPending || blogCreateIsPending || blogUpdateIsPending}
                placeholder={input.placeholder}
              />
            ))}
            {isError && (
              <p className="text-red-500 text-sm flex items-center">
                {error?.message}
              </p>
            )}

            {updateIsError && (
              <p className="text-red-500 text-sm flex items-center">
                {updateError?.message}
              </p>
            )}

            <DialogFooter>
              <DialogClose render={<Button variant="outline">Cancel</Button>} />
              <Button
                className="cursor-pointer"
                disabled={isPending || updateIsPending || blogCreateIsPending || blogUpdateIsPending}
                type="submit"
              >
                {isPending || updateIsPending || blogCreateIsPending || blogUpdateIsPending ? (
                  <Spinner />
                ) : state.isCategoryEdit ? (
                  "Update"
                ) : (
                  "Add"
                )}{" "}
              </Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>
    </>
  );
};

export default ProductCategoryDialog;
