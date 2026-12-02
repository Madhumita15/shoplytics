"use client";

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
import { yupResolver } from "@hookform/resolvers/yup";
import { Controller, useForm } from "react-hook-form";
import { blogInput } from "@/services/json/blog.input";
import { BlogFormType, BlogType } from "@/typescript/type/blog.type";
import { blogValidationValidation } from "@/services/validations/blog.validation";
import { Input } from "../ui/input";
import { toast } from "sonner";
import Image from "next/image";
import { useCreateBlog, useGetAllBlogByAdmin, useUpdateBlog } from "@/hooks/useBlogHooks";
import { useGetBlogCategoryByAdmin } from "@/hooks/useBlogCategoryHooks";
import { CategoryOutputType } from "@/typescript/interface/category.interface";
import { Spinner } from "../ui/spinner";
import { useEffect } from "react";

const BlogDialog = ({ state, dispatch }) => {
  const { mutateAsync: createMutateAsync, isPending: createIsPending } =
    useCreateBlog();
  const { mutateAsync: updateMutateAsync, isPending: updateIsPending } =
    useUpdateBlog();
    const {data: blogData} = useGetAllBlogByAdmin({page: 0, limit: 0})
  const { data } = useGetBlogCategoryByAdmin();
  const updatedBlogStatus = data?.data?.filter(
    (blog) => blog.status === "active",
  );

  const {
    register,
    control,
    formState: { errors },
    reset,
    setValue,
    handleSubmit,
  } = useForm<BlogFormType>({
    resolver: yupResolver(blogValidationValidation),
    defaultValues: {
      title: "",
      content: "",
      categoryId: "",
      blog_image: null,
    },
  });

  const onSubmit = async (data: BlogFormType) => {
    console.log("data", data);
    const formData = new FormData();
    formData.append("title", data.title);
    formData.append("content", data.content);
    formData.append("categoryId", data.categoryId);
    if (data.blog_image) {
      formData.append("blog_image", data.blog_image);
    }

    if(state.blogSlug){
      console.log("state blog", state.blogSlug)
      await updateMutateAsync({slug: state.blogSlug, data: formData})
      dispatch({
      type: "SET_BLOG_SLUG",
      payload: null,
    });

    }else{
       await createMutateAsync({ data: formData });

    }
   
    reset({
      title: "",
      content: "",
      categoryId: "",
      blog_image: null,
    });
    dispatch({
      type: "TOGGLE_DIALOG",
      payload: false,
    });
    dispatch({
      type: "SET_PREVIEW_IMAGE",
      payload: null,
    });
  };

   useEffect(() => {
      if (!state.blogSlug) {
        return;
      }
      const blogEditData = blogData?.data?.find(
        (blog) => blog.slug === state.blogSlug,
      );
      reset({
        title: blogEditData.title ?? "",
        content: blogEditData.content ?? "",
        categoryId: String(blogEditData.categoryId) ?? ""
      });
      if (blogEditData.blog_image) {
        dispatch({
          type: "SET_PREVIEW_IMAGE",
          payload: blogEditData.blog_image,
        });
      }
    }, [reset, blogData?.data, dispatch, state.blogSlug]);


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
            content: "",
            categoryId: "",
            blog_image: null,
          });
          dispatch({
            type: "SET_PREVIEW_IMAGE",
            payload: null,
          });
          dispatch({
            type: "SET_BLOG_SLUG",
            payload: null,
          });
        }}
      >
        <DialogContent className="sm:max-w-sm">
          <DialogHeader>
            <DialogTitle>Edit profile</DialogTitle>
            <DialogDescription>
              Make changes to your profile here. Click save when you&apos;re
              done.
            </DialogDescription>
          </DialogHeader>
          <form onSubmit={handleSubmit(onSubmit)}>
            {blogInput.map((input) => (
              <DynamicInput<BlogType>
                key={input.name}
                name={input.name}
                label={input.label}
                required={input.required}
                type={input.type}
                error={errors[input.name]?.message}
                Icon={input.icon}
                register={register}
                loading={createIsPending || updateIsPending}
                placeholder={input.placeholder}
              />
            ))}

            <div>
              <label>Category</label>
              <Controller
                name="categoryId"
                control={control}
                render={({ field }) => (
                  <Select value={field.value} onValueChange={field.onChange}>
                    <SelectTrigger className="w-full max-w-48">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectGroup>
                        <SelectLabel>Category</SelectLabel>
                        {updatedBlogStatus?.map((item: CategoryOutputType) => (
                          <SelectItem key={item.id} value={String(item.id)}>
                            {item.name}
                          </SelectItem>
                        ))}
                      </SelectGroup>
                    </SelectContent>
                  </Select>
                )}
              />
            </div>
            {errors?.categoryId && (
              <p className="text-red-700 text-xs">
                {errors?.categoryId?.message}
              </p>
            )}

            {state.previewImage && (
              <div className="flex items-center justify-center">
                <Image
                  src={state.previewImage}
                  width={100}
                  height={100}
                  className="rounded-full"
                  alt="img"
                />
              </div>
            )}

            <Input
              type="file"
              onChange={(e) => {
                const file = e.target.files?.[0] || "";
                if (file) {
                  if (file.size > 1 * 1024 * 1024) {
                    toast.error("File size should be less that 1MB");
                    return;
                  }
                  setValue("blog_image", file);
                  dispatch({
                    type: "SET_PREVIEW_IMAGE",
                    payload: URL.createObjectURL(file),
                  });
                }
              }}
            />

            <DialogFooter>
              <Button
                type="button"
                disabled={updateIsPending || createIsPending}
                variant="outline"
                onClick={() => {
                  reset({
                    title: "",
                    content: "",
                    categoryId: "",
                    blog_image: null,
                  });
                  dispatch({
                    type: "SET_PREVIEW_IMAGE",
                    payload: null,
                  });
                  dispatch({
                    type: "SET_BLOG_SLUG",
                    payload: null,
                  });
                  dispatch({ type: "TOGGLE_DIALOG", payload: false });
                }}
                className="border-white/15 bg-white/5 text-white hover:bg-white/10 hover:text-white cursor-pointer"
              >
                Cancel
              </Button>
              <Button type="submit">
                {createIsPending || updateIsPending ? (
                  <Spinner />
                ) : state.isCategoryEdit ? (
                  "Update"
                ) : (
                  "Add"
                )}{" "}
                Blog
              </Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>
    </>
  );
};

export default BlogDialog;
