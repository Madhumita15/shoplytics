"use client"

import BlogDialog from '@/components/blog/BlogDialog'
import BlogTable from '@/components/blog/BlogTable'
import { useManagementReducer } from '@/hooks/useManagementHooks'
import React from 'react'

const BlogManagement = () => {
  const {state, dispatch} = useManagementReducer()
  return (
    <>
    <div className="bg-[#1d0f18] text-[#96ACB7] h-screen">
        <div className="flex flex-row justify-between p-10">
          <h1>Blog Management</h1>
          <button className="bg-[#b51898] text-[#c4cacd] p-2 rounded-md cursor-pointer" onClick={()=> {
            dispatch({
            type: "TOGGLE_DIALOG",
            payload: true
          })}}>+ Add Blog</button>
        </div>
        <BlogDialog state={state} dispatch={dispatch} />
        <BlogTable state={state} dispatch={dispatch} />
      </div>
    </>
  )
}

export default BlogManagement