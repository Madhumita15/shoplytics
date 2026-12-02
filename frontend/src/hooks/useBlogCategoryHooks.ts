import {
  changeBlogCategoryStatusByAdmin,
  createBlogCategoryByAdmin,
  getAllBlogCategory,
  getAllBlogCategoryByAdmin,
  getBlogCategoryById,
  updateBlogCategoryByAdmin,
} from "@/services/helper/api-function/blog.category.function";
import { ProductCategoryType } from "@/typescript/type/productCategory.type";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";

export const useGetBlogCategoryByAdmin = () => {
  return useQuery({
    queryKey: ["/blog/category/get/admin"],
    queryFn: getAllBlogCategoryByAdmin,
  });
};

export const useGetAllBlogCategory = () => {
  return useQuery({
    queryKey: ["/blog/category/getall"],
    queryFn: getAllBlogCategory,
  });
};

export const useGetBlogCategoryById = (id: number) => {
  return useQuery({
    queryKey: [`/blog/category/get/${id}`],
    queryFn: () => getBlogCategoryById(id),
    enabled: !!id,
  });
};

export const useCreateBlogCategory = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationKey: ["/blog/category/create"],
    mutationFn: (data: ProductCategoryType) => createBlogCategoryByAdmin(data),
    onSuccess: (res) => {
      queryClient.invalidateQueries({ queryKey: ["/blog/category/get/admin"] });
      queryClient.invalidateQueries({ queryKey: ["/blog/category/getall"] });
      toast.success(res?.message);
    },
    onError: (error) => {
      toast.error(error.message);
    },
  });
};

export const useUpdateBlogCategory = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationKey: ["/blog/category/update"],
    mutationFn: ({ id, data }: { id: number; data: ProductCategoryType }) =>
      updateBlogCategoryByAdmin({ id, data }),
    onSuccess: (res) => {
      queryClient.invalidateQueries({ queryKey: ["/blog/category/get/admin"] });
      queryClient.invalidateQueries({ queryKey: ["/blog/category/getall"] });

      toast.success(res?.message);
    },
    onError: (error) => {
      toast.error(error.message);
    },
  });
};

export const useChangeBlogCategoryStatus = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationKey: ["/blog/category/delete"],
    mutationFn: ({ id, status }: { id: number; status: string }) =>
      changeBlogCategoryStatusByAdmin({ id, status }),
    onSuccess: (res) => {
      queryClient.invalidateQueries({ queryKey: ["/blog/category/get/admin"] });
      queryClient.invalidateQueries({ queryKey: ["/blog/category/getall"] });
      toast.success(res?.message);
    },
    onError: (error) => {
      toast.error(error.message);
    },
  });
};
