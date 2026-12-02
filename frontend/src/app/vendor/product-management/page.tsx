"use client"

import ProductDialog from '@/components/product/ProductDialog';
import VendorProduct from '@/components/product/VendorProduct';
import { useManagementReducer } from '@/hooks/useManagementHooks';
import React from 'react'

const VendorProductManagement = () => {
  const {dispatch, state} = useManagementReducer()
  return (
    <>
     <div className="bg-[#1d0f18] text-[#96ACB7] h-screen">
        <div className="flex flex-row justify-between p-10">
          <h1>Product Management</h1>
          <button
            className="bg-[#b51898] text-[#c4cacd] p-2 rounded-md cursor-pointer"
            onClick={() => {
              dispatch({
                type: "TOGGLE_DIALOG",
                payload: true,
              });
            }}
          >
            + Add Product
          </button>
        </div>
        <ProductDialog state={state} dispatch={dispatch} type={"vendor"}/>
        <div className="mt-4 p-10">
          <VendorProduct dispatch={dispatch}  state={state}/>
        </div>
      </div>
    </>
    
  )
}

export default VendorProductManagement