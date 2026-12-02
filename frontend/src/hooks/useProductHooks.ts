import {
  changeProductApprovalStatus,
  changeProductStatus,
  createProduct,
  getAllLatestProducts,
  getAllProductByAdmin,
  getAllProductById,
  getAllProductByVendor,
  getAllProducts,
  updateProduct,
} from "@/services/helper/api-function/product.function";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";

export const useGetAllProductByAdmin = ({
  page,
  limit,
}: {
  page: number;
  limit: number;
}) => {
  return useQuery({
    queryKey: ["product/get/admin", page, limit],
    queryFn: ({ signal }) => getAllProductByAdmin({ page, limit, signal }),
  });
};

export const useGetAllProductByVendor = () => {
  return useQuery({
    queryKey: ["product/get/vendor"],
    queryFn: getAllProductByVendor,
  });
};

export const useGetAllProductsByCustomers = () => {
  return useQuery({
    queryKey: ["product/get/customer"],
    queryFn: getAllProducts,
  });
};


export const useGetAllLatestProducts = () => {
  return useQuery({
    queryKey: ["product/get/latest"],
    queryFn: getAllLatestProducts,
  });
};

export const useGetProductById = (id: number) => {
  return useQuery({
    queryKey: [`product/get/${id}`],
    queryFn: () => getAllProductById(id),
    enabled: !!id,
  });
};

export const useCreateProduct = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationKey: ["product/create"],
    mutationFn: ({ data }: { data: FormData }) => createProduct({ data }),
    onSuccess: (res) => {
      toast.success(res?.message);
      queryClient.invalidateQueries({ queryKey: ["product/get/admin"] });
      queryClient.invalidateQueries({ queryKey: ["product/get/vendor"] });
      queryClient.invalidateQueries({ queryKey: ["product/get/customer"] });
      queryClient.invalidateQueries({ queryKey: ["product/get/latest"] });
    },
    onError: (err) => {
      toast.error(err.message);
    },
  });
};

export const useUpdateProduct = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationKey: ["product/update"],
    mutationFn: ({ id, data }: { id: number; data: FormData }) =>
      updateProduct({ id, data }),
    onSuccess: (res) => {
      toast.success(res?.message);
      queryClient.invalidateQueries({ queryKey: ["product/get/admin"] });
      queryClient.invalidateQueries({ queryKey: ["product/get/vendor"] });
      queryClient.invalidateQueries({ queryKey: ["product/get/customer"] });
      queryClient.invalidateQueries({ queryKey: ["product/get/latest"] });
    },
    onError: (err) => {
      toast.error(err.message);
    },
  });
};

export const useChangeProductStatus = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationKey: ["product/status"],
    mutationFn: ({ id, status }: { id: number; status: string }) =>
      changeProductStatus({ id, status }),
    onSuccess: (res) => {
      toast.success(res?.message);
      queryClient.invalidateQueries({ queryKey: ["product/get/admin"] });
      queryClient.invalidateQueries({ queryKey: ["product/get/vendor"] });
      queryClient.invalidateQueries({ queryKey: ["product/get/customer"] });
      queryClient.invalidateQueries({ queryKey: ["product/get/latest"] });
    },
    onError: (err) => {
      toast.error(err.message);
    },
  });
};

export const useChangeProductApprovalStatus = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationKey: ["product/status"],
    mutationFn: ({
      id,
      approvalStatus,
    }: {
      id: number;
      approvalStatus: string;
    }) => changeProductApprovalStatus({ id, approvalStatus }),
    onSuccess: (res) => {
      toast.success(res?.message);
      queryClient.invalidateQueries({ queryKey: ["product/get/admin"] });
      queryClient.invalidateQueries({ queryKey: ["product/get/vendor"] });
      queryClient.invalidateQueries({ queryKey: ["product/get/customer"] });
      queryClient.invalidateQueries({ queryKey: ["product/get/latest"]});
    },
    onError: (err) => {
      toast.error(err.message);
    },
  });
};
