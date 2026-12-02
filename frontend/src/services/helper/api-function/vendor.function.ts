import { axiosInstance } from "@/lib/axiosInstance"
import { ENDPOINT } from "../endPoint"


export const getAllPendingVendors = async()=>{
    const response = await axiosInstance.get(`${ENDPOINT.vendor.admin.get}`)
    return response.data
}


export const getAllVendors = async()=>{
    const response = await axiosInstance.get(`${ENDPOINT.vendor.customerVendors}`)
    return response.data
}


export const updatePendingVendors = async({userId, status}: {userId: number, status: string})=>{
    const response = await axiosInstance.patch(`${ENDPOINT.vendor.admin.get}/${userId}`, {status: status})
    return response.data
}


