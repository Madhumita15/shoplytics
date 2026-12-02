import { getAllPendingVendors, getAllVendors, updatePendingVendors } from "@/services/helper/api-function/vendor.function";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";


export const useGetAllPendingVendors = () => {
  return useQuery({
    queryKey: ["/get/pending/vendor"],
    queryFn: getAllPendingVendors,
  });
};


export const useGetAllVendors = () => {
  return useQuery({
    queryKey: ["/get/vendors"],
    queryFn: getAllVendors,
  });
};


export const useUpdateVendorStatus = ()=>{
    const queryClient = useQueryClient()
    return useMutation({
        mutationKey: ["/get/pending/vendor/status"],
        mutationFn: ({userId,status}:{userId: number, status: string})=> updatePendingVendors({userId, status}),
        onSuccess: (res)=>{
            toast.success(res?.message)
            queryClient.invalidateQueries({queryKey: ["/get/pending/vendor"]})
            queryClient.invalidateQueries({queryKey: ["/get/vendors"]})
        },
        onError: (err)=>{
            toast.error(err.message)
        }
    })
}