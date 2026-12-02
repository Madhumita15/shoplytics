import { axiosInstance } from "@/lib/axiosInstance"
import { ENDPOINT } from "../endPoint"

export const createProduct = async({data}: {data: FormData})=>{
    const response = await axiosInstance.post(`${ENDPOINT.product.create}`, data, {
        headers: {
            "Content-Type": "multipart/form-data"
        }
    })
    return response.data

}

export const getAllProducts = async()=>{
    const response = await axiosInstance.get(`${ENDPOINT.product.create}`)
    return response.data

}


export const getAllLatestProducts = async()=>{
    const response = await axiosInstance.get(`${ENDPOINT.product.latest}`)
    return response.data

}


export const getAllProductById = async(id: number)=>{
    const response = await axiosInstance.get(`${ENDPOINT.product.create}/${id}`)
    return response.data

}

export const getAllProductByAdmin = async({page, limit, signal}: {page: number, limit: number, signal: AbortSignal})=>{
    const response = await axiosInstance.get(`${ENDPOINT.product.admin.get}`, {
        params: {
            page: page,
            limit: limit
        }, signal
    })
    return response.data

}


export const getAllProductByVendor = async()=>{
    const response = await axiosInstance.get(`${ENDPOINT.product.vendor.get}`)
    return response.data

}


export const updateProduct = async({data, id}: {data: FormData, id: number})=>{
    const response = await axiosInstance.put(`${ENDPOINT.product.create}/${id}`, data, {
        headers: {
            "Content-Type": "multipart/form-data"
        }
    })
    return response.data

}


export const deleteProduct = async(id: number)=>{
    const response = await axiosInstance.delete(`${ENDPOINT.product.create}/${id}`)
    return response.data

}


export const changeProductStatus = async({id, status}:{id: number, status: string})=>{
    const response = await axiosInstance.patch(`${ENDPOINT.product.create}/${id}/status`, {status: status})
    return response.data

}


export const changeProductApprovalStatus = async({id, approvalStatus}:{id: number, approvalStatus: string})=>{
    const response = await axiosInstance.patch(`${ENDPOINT.product.create}/${id}`, {approvalStatus: approvalStatus})
    return response.data

}