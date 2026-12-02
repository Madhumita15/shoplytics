import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableFooter,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Button } from "../ui/button";
import { Edit2, Eye } from "lucide-react";
import { Spinner } from "../ui/spinner";
import { useChangeProductStatus, useGetAllProductByAdmin } from "@/hooks/useProductHooks";
import { ProductInterface } from "@/typescript/interface/product.interface";
import ProductDetailsViewDialog from "./ProductDetailsViewDialog";
import ProductPagination from "./ProductPagination";



const ProductTable = ({ dispatch, state }) => {
  const {data: productData, isLoading, isError, error} = useGetAllProductByAdmin({page: state.page, limit: state.limit})
  const {mutateAsync:changeProductStatusMutateAsync, isPending:changeProductIsPending} = useChangeProductStatus()
  const handleChangeProductStatus = async({id, status}: {id: number, status: string})=>{
    await changeProductStatusMutateAsync({id, status})

  }

  if (isError) {
    return <p>{error?.message}</p>;
  }

  return (
    <>
       <Table>
        <TableCaption>A list of your recent Products.</TableCaption>
        <TableHeader>
          <TableRow>
            <TableHead className="w-25">Title</TableHead>
            <TableHead>Category</TableHead>
            <TableHead>Total Reviews</TableHead>
            <TableHead>Status</TableHead>
            <TableHead>Approval Status</TableHead>
            <TableHead>Action</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {isLoading ? (
            <TableRow>
              <div className="flex items-center justify-center">
                <Spinner />
              </div>
            </TableRow>
          ) : (
            <>
              {productData?.data?.map((product: ProductInterface) => (
                <TableRow key={product.id}>
                  <TableCell className="font-medium">{product.title}</TableCell>
                  <TableCell>{product.productCategory?.name}</TableCell>
                  <TableCell>{product.totalReviews}</TableCell>
                   <TableCell>{product.status}</TableCell>
                    <TableCell>{product.approvalStatus}</TableCell>
                  <TableCell className="flex flex-row gap-4">
                    <Button
                      onClick={() => {
                        dispatch({
                          type: "SET_PRODUCT_DATA_BY_ID",
                          payload: product,
                        });
                        dispatch({
                          type: "SET_VIEW_PRODUCT",
                          payload: true,
                        });
                      }}
                      variant={"outline"}
                      className="cursor-pointer"
                    >
                      <Eye />
                    </Button>
                    <Button
                      onClick={() => {
                        dispatch({
                          type: "SET_IS_CATEGORY_EDIT",
                          payload: product.id,
                        });
                        dispatch({
                          type: "TOGGLE_DIALOG",
                          payload: true,
                        });
                      }}
                      variant={"outline"}
                      className="cursor-pointer"
                    >
                      <Edit2 />
                    </Button>
                    <Button disabled={product.status === "active" || changeProductIsPending} onClick={()=> handleChangeProductStatus({id: product.id, status: "active"})} variant={"outline"} className="cursor-pointer">
                      Active
                    </Button>
                    <Button disabled={product.status === "inActive" || changeProductIsPending} onClick={()=> handleChangeProductStatus({id: product.id, status: "inActive"})} variant={"outline"} className="cursor-pointer">
                      InActive
                    </Button>
                  </TableCell>
                </TableRow>
              ))}
            </>
          )}
        </TableBody>
        <TableFooter>
         <ProductPagination dispatch={dispatch} state={state} totalPages={productData?.totalPages} totalRecords={productData?.totalProducts}/>
        </TableFooter>
     </Table> 

     <ProductDetailsViewDialog dispatch={dispatch}  state={state}/>


    </>
  );
};

export default ProductTable;
