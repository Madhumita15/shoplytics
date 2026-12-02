"use client"

import ProductCategoryDialog from '@/components/productCategory/ProductCategoryDialog'
import ProductCategoryTable from '@/components/productCategory/ProductCategoryTable'
import { useManagementReducer } from '@/hooks/useManagementHooks'

const CategoryManagement = () => {
  const {state, dispatch} = useManagementReducer()
  return (
    <>
    <div className="bg-[#1d0f18] text-[#96ACB7] h-screen">
        <div className="flex flex-row justify-between p-10">
          <h1>Product Category Management</h1>
          <button className="bg-[#b51898] text-[#c4cacd] p-2 rounded-md cursor-pointer" onClick={()=> {
            dispatch({
              type: "TOGGLE_DIALOG",
              payload: true
            })
          }}>+ Add Category</button>
        </div>
        <ProductCategoryDialog state={state} dispatch={dispatch} type="product"/>
        <div className='mt-4 p-10'>
          <ProductCategoryTable dispatch={dispatch}/>
        </div>
      </div>
    </>
  )
}

export default CategoryManagement