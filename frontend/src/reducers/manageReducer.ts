import { ProductInterface } from "@/typescript/interface/product.interface";


export interface InitialStateType {
  page: number;
  limit: number;
  open: boolean;
  previewImage: string | null,
  isCategoryEdit: number | null,
  isProductsPreviewImage: string[],
  productDataById: ProductInterface | null,
  viewProduct: boolean
  blogSlug: string | null
}

export const manageInitialState: InitialStateType = {
  page: 1,
  limit: 5,
  open: false,
  previewImage: null,
  isCategoryEdit: null,
  isProductsPreviewImage: [],
  productDataById: null,
  viewProduct: false,
  blogSlug: null
};

export type ManagementAction =
  | { type: "TOGGLE_DIALOG"; payload: boolean }
  | { type: "SET_PAGE"; payload: number }
  | { type: "SET_LIMIT"; payload: number }
  | { type: "SET_PREVIEW_IMAGE"; payload: string }
  | { type: "SET_IS_CATEGORY_EDIT"; payload: number }
  | { type: "SET_IS_PREVIEW_PRODUCTS_IMAGE"; payload: string[] }
  | { type: "SET_PRODUCT_DATA_BY_ID"; payload: ProductInterface }
  | { type: "SET_VIEW_PRODUCT"; payload: boolean }
  | { type: "SET_BLOG_SLUG"; payload: string }
  | { type: "RESET" };

export const manageReducer = (state: InitialStateType, action:ManagementAction) => {
    switch(action.type){
        case "TOGGLE_DIALOG":
            return {...state, open:action.payload}
        case "SET_PAGE": 
            return {...state, page: action.payload}
        case "SET_LIMIT": 
            return {...state, limit: action.payload}
        case "SET_PREVIEW_IMAGE": 
            return {...state, previewImage: action.payload}
        case "SET_IS_CATEGORY_EDIT": 
            return {...state, isCategoryEdit: action.payload}  
        case "SET_IS_PREVIEW_PRODUCTS_IMAGE": 
            return {...state, isProductsPreviewImage: action.payload}
        case "SET_PRODUCT_DATA_BY_ID": 
            return {...state, productDataById: action.payload}
        case "SET_VIEW_PRODUCT": 
            return {...state, viewProduct: action.payload}
         case "SET_BLOG_SLUG": 
            return {...state, blogSlug: action.payload}                                
        case "RESET":
            return manageInitialState             
        default:
            return state;
    }

};
