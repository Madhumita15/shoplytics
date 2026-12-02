import { Button } from '../ui/button'

const ProductPagination = ({dispatch, state, totalPages, totalRecords}) => {
  return (
    <>
    <div className='flex flex-row gap-3 absolute pt-2 right-1'>
      <div>
       <select name="limit" onChange={(e)=> {
        dispatch({
          type: "SET_LIMIT",
          payload: Number(e.target.value)
        })
       }} value={state.limit}>
        <option value={5}>5</option>
         <option value={10}>10</option>
          <option value={15}>15</option>
           <option value={20}>20</option>
            <option value={30}>30</option>
             <option value={40}>40</option>
       </select>
      </div>
      <Button onClick={()=>{
        dispatch({
          type:"SET_PAGE",
          payload: state.page - 1
        })
      }} className=' cursor-pointer' variant={"destructive"}>Prev</Button>
      <span>{state.page} of {totalPages} - data {totalRecords}</span>
      <Button className=' cursor-pointer' color='success' variant={"destructive"} onClick={()=>{
        dispatch({
          type:"SET_PAGE",
          payload: state.page + 1
        })
      }}>Next</Button>
    </div>
    </>
  )
}

export default ProductPagination