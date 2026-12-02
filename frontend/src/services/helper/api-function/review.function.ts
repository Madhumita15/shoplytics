import { axiosInstance } from "@/lib/axiosInstance"
import { ENDPOINT } from "../endPoint"

export const getAllReview = async()=>{
    const response = await axiosInstance.get(`${ENDPOINT.review.get}`)
    return response.data
}