"use client"

import BlogCategoryTable from '@/components/blogCategory/blogTable'
import ProductCategoryDialog from '@/components/productCategory/ProductCategoryDialog'
import { useManagementReducer } from '@/hooks/useManagementHooks'
import React from 'react'

const BlogCategoryManagement = () => {
  const {state, dispatch} = useManagementReducer()
  return (
    <>
    <div className="bg-[#1d0f18] text-[#96ACB7] h-screen">
        <div className="flex flex-row justify-between p-10">
          <h1>Blog Category Management</h1>
          <button className="bg-[#b51898] text-[#c4cacd] p-2 rounded-md cursor-pointer" onClick={()=> {
            dispatch({
              type: "TOGGLE_DIALOG",
              payload: true
            })
          }}>+ Add Category</button>
        </div>
        <ProductCategoryDialog state={state} dispatch={dispatch} type="blog"/>
        <div className='mt-4 p-10'>
          <BlogCategoryTable dispatch={dispatch} />
        </div>
      </div>
    </>
  )
}

export default BlogCategoryManagement