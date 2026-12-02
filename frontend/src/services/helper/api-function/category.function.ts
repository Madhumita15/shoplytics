import { axiosInstance } from "@/lib/axiosInstance";
import { ENDPOINT } from "../endPoint";
import { ProductCategoryType } from "@/typescript/type/productCategory.type";

export const getAllCategory = async()=>{
      const response = await axiosInstance.get(`${ENDPOINT.category.user.get}`);
  return response.data;
    

}


export const getAllCategoryById = async(id: number)=>{
  const response = await axiosInstance.get(`${ENDPOINT.category.user.get}/${id}`);
  return response.data;
    

}


export const getAllCategoryByAdmin = async () => {
  const response = await axiosInstance.get(`${ENDPOINT.category.admin.get}`);
  return response.data;
};

export const createCategoryByAdmin = async (data: ProductCategoryType) => {
  const response = await axiosInstance.post(
    `${ENDPOINT.category.admin.get}`,
    data,
  );
  return response.data;
};


export const updateCategoryByAdmin = async ({id, data}: {id: number, data: ProductCategoryType}) => {
  const response = await axiosInstance.put(
    `${ENDPOINT.category.admin.get}/${id}`,
    data,
  );
  return response.data;
};


export const changeCategoryStatusByAdmin = async ({id, status}: {id: number, status: string}) => {
  const response = await axiosInstance.patch(
    `${ENDPOINT.category.admin.get}/${id}`, {status: status}
  );
  return response.data;
};


