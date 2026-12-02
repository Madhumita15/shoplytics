import { axiosInstance } from "@/lib/axiosInstance"
import { ENDPOINT } from "../endPoint"

export const createBlog = async({data}: {data: FormData})=>{
    console.log("formdata from blog", data)
    const response = await axiosInstance.post(`${ENDPOINT.blog.create}`, data, {
        headers: {
            "Content-Type": "multipart/form-data"
        }
    })
    return response.data

}

export const getAllBlogs = async()=>{
    const response = await axiosInstance.get(`${ENDPOINT.blog.create}`)
    return response.data

}


export const getAllBlogBySlug = async(slug: string)=>{
    const response = await axiosInstance.get(`${ENDPOINT.blog.create}/${slug}`)
    return response.data

}

export const getAllBlogByAdmin = async({page, limit, signal}: {page: number, limit: number, signal: AbortSignal})=>{
    const response = await axiosInstance.get(`${ENDPOINT.blog.admin.get}`, {
        params: {
            page: page,
            limit: limit
        }, signal
    })
    return response.data

}


export const updateBlog = async({data, slug}: {data: FormData, slug: string})=>{
    const response = await axiosInstance.put(`${ENDPOINT.blog.create}/${slug}`, data, {
        headers: {
            "Content-Type": "multipart/form-data"
        }
    })
    return response.data

}


export const deleteBlog = async(slug: string)=>{
    const response = await axiosInstance.delete(`${ENDPOINT.blog.create}/${slug}`)
    return response.data

}


export const changeBlogStatus = async({slug, status}:{slug: string, status: string})=>{
    const response = await axiosInstance.patch(`${ENDPOINT.blog.create}/${slug}/status`, {status: status})
    return response.data

}