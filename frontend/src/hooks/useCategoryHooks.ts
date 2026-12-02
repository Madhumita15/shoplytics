import { changeCategoryStatusByAdmin, createCategoryByAdmin, getAllCategory, getAllCategoryByAdmin, getAllCategoryById, updateCategoryByAdmin } from "@/services/helper/api-function/category.function"
import { ProductCategoryType } from "@/typescript/type/productCategory.type"
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query"
import { toast } from "sonner"

export const useGetCategoryByAdmin = ()=>{
    return useQuery({
        queryKey: ["category/get/admin"],
        queryFn:  getAllCategoryByAdmin
    })
}


export const useGetAllCategory = ()=>{
    return useQuery({
        queryKey: ["category/getall"],
        queryFn: getAllCategory
    })
}


export const useGetCategoryById = (id: number)=>{
    return useQuery({
        queryKey: [`category/get/${id}`],
        queryFn: ()=> getAllCategoryById(id),
        enabled: !!id
    })
}




export const useCreateCategory = ()=>{
    const queryClient = useQueryClient()
    return useMutation({
        mutationKey: ["category/create"],
        mutationFn: (data: ProductCategoryType)=> createCategoryByAdmin(data),
        onSuccess: (res)=>{
            queryClient.invalidateQueries({queryKey: ["category/get/admin"]})
             queryClient.invalidateQueries({queryKey: ["category/getall"]})
            toast.success(res?.message)

        },
        onError: (error)=>{
            toast.error(error.message)
        }
    })
}


export const useUpdateCategory = ()=>{
    const queryClient = useQueryClient()
    return useMutation({
        mutationKey: ["category/update"],
        mutationFn: ({id, data}: {id: number, data: ProductCategoryType})=> updateCategoryByAdmin({id, data}),
        onSuccess: (res)=>{
            queryClient.invalidateQueries({queryKey: ["category/get/admin"]})
             queryClient.invalidateQueries({queryKey: ["category/getall"]})
           
            toast.success(res?.message)
        },
        onError: (error)=>{
            toast.error(error.message)
        }
    })
}


export const useChangeCategoryStatus = ()=>{
    const queryClient = useQueryClient()
    return useMutation({
        mutationKey: ["category/delete"],
        mutationFn: ({id, status}: {id: number, status: string})=> changeCategoryStatusByAdmin({id, status}),
         onSuccess: (res)=>{
            queryClient.invalidateQueries({queryKey: ["category/get/admin"]})
             queryClient.invalidateQueries({queryKey: ["category/getall"]})
            toast.success(res?.message)
        },
        onError: (error)=>{
            toast.error(error.message)
        }
    })
}