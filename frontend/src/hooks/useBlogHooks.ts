import { changeBlogStatus, createBlog, getAllBlogByAdmin, getAllBlogBySlug, getAllBlogs, updateBlog } from "@/services/helper/api-function/blog.function"
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query"
import { toast } from "sonner"



export const useGetAllBlogByAdmin = ({page, limit}: {page: number, limit: number})=>{
    return useQuery({
        queryKey: ["blog/get/admin", page, limit],
        queryFn: ({signal})=> getAllBlogByAdmin({page, limit, signal})
       
    })
}


export const useGetAllBlog = ()=>{
    return useQuery({
        queryKey: ["blog/get/user"],
        queryFn: getAllBlogs
       
    })
}



export const useGetBlogBySlug = (slug: string)=>{
    return useQuery({
        queryKey: [`blog/get/${slug}`],
        queryFn: ()=> getAllBlogBySlug(slug),
        enabled: !!slug
       
    })
}



export const useCreateBlog = ()=>{
    const queryClient = useQueryClient()
    return useMutation({
        mutationKey: ["blog/create"],
        mutationFn: ({data}: {data: FormData})=> createBlog({data}),
        onSuccess: (res)=>{
            toast.success(res?.message)
            queryClient.invalidateQueries({queryKey: ["blog/get/admin"]})
            queryClient.invalidateQueries({queryKey: ["blog/get/user"]})

        },
        onError: (err)=>{
            toast.error(err.message)
        }
    })
}


export const useUpdateBlog = ()=>{
    const queryClient = useQueryClient()
    return useMutation({
        mutationKey: ["blog/update"],
        mutationFn: ({slug,data}:{slug: string, data: FormData})=> updateBlog({slug, data}),
        onSuccess: (res)=>{
            toast.success(res?.message)
            queryClient.invalidateQueries({queryKey: ["blog/get/admin"]})
            queryClient.invalidateQueries({queryKey: ["blog/get/user"]})

        },
        onError: (err)=>{
            toast.error(err.message)
        }
    })
}



export const useChangeBlogStatus = ()=>{
    const queryClient = useQueryClient()
    return useMutation({
        mutationKey: ["blog/change/status"],
        mutationFn: ({slug,status}:{slug: string, status: string})=> changeBlogStatus({slug, status}),
        onSuccess: (res)=>{
            toast.success(res?.message)
            queryClient.invalidateQueries({queryKey: ["blog/get/admin"]})
            queryClient.invalidateQueries({queryKey: ["blog/get/user"]})

        },
        onError: (err)=>{
            toast.error(err.message)
        }
    })
}







