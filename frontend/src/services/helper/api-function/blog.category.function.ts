import { axiosInstance } from "@/lib/axiosInstance";
import { ENDPOINT } from "../endPoint";
import { ProductCategoryType } from "@/typescript/type/productCategory.type";

export const getAllBlogCategory = async()=>{
      const response = await axiosInstance.get(`${ENDPOINT.blogCategory.user.get}`);
  return response.data;
    

}


export const getBlogCategoryById = async(id: number)=>{
  const response = await axiosInstance.get(`${ENDPOINT.blogCategory.user.get}/${id}`);
  return response.data;
    

}


export const getAllBlogCategoryByAdmin = async () => {
  const response = await axiosInstance.get(`${ENDPOINT.blogCategory.admin.get}`);
  return response.data;
};

export const createBlogCategoryByAdmin = async (data: ProductCategoryType) => {
  const response = await axiosInstance.post(
    `${ENDPOINT.blogCategory.admin.get}`,
    data,
  );
  return response.data;
};


export const updateBlogCategoryByAdmin = async ({id, data}: {id: number, data: ProductCategoryType}) => {
  const response = await axiosInstance.put(
    `${ENDPOINT.blogCategory.admin.get}/${id}`,
    data,
  );
  return response.data;
};


export const changeBlogCategoryStatusByAdmin = async ({id, status}: {id: number, status: string}) => {
  const response = await axiosInstance.patch(
    `${ENDPOINT.blogCategory.admin.get}/${id}`, {status: status}
  );
  return response.data;
};


