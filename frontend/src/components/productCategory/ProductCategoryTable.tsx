import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { useChangeCategoryStatus, useGetCategoryByAdmin } from "@/hooks/useCategoryHooks";
import { Button } from "../ui/button";
import { Edit2 } from "lucide-react";
import { Spinner } from "../ui/spinner";
import { CategoryOutputType } from "@/typescript/interface/category.interface";




const ProductCategoryTable = ({ dispatch }) => {
  const { error, isLoading, isError, data: categoryData } = useGetCategoryByAdmin();
  const {mutateAsync:changeCategoryStatusMutate} = useChangeCategoryStatus()


  const handleChangeCategoryStatus = async({id, status}: {id: number, status: string})=>{
    await changeCategoryStatusMutate({id, status})

  }

  if (isError) {
    return <p>{error?.message}</p>;
  }

  return (
    <>
      <Table>
        <TableCaption>A list of your recent categories.</TableCaption>
        <TableHeader>
          <TableRow>
            <TableHead className="w-25">Name</TableHead>
            <TableHead>Description</TableHead>
            <TableHead>Status</TableHead>
            <TableHead>Action</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {isLoading ? (
            <div className="flex items-center justify-center">
              <Spinner />
            </div>
          ) : (
            <>
              {categoryData?.data?.map((category: CategoryOutputType) => (
                <TableRow key={category.id}>
                  <TableCell className="font-medium">{category.name}</TableCell>
                  <TableCell>{category.description}</TableCell>
                  <TableCell>{category.status}</TableCell>
                  <TableCell className="flex flex-row gap-4">
                    <Button
                      onClick={() => {
                        dispatch({
                          type: "SET_IS_CATEGORY_EDIT",
                          payload: category.id,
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
                    <Button disabled={category.status === "active"} onClick={()=> handleChangeCategoryStatus({id: category.id, status: "active"})} variant={"outline"} className="cursor-pointer">
                      Active
                    </Button>
                    <Button disabled={category.status === "inActive"} onClick={()=> handleChangeCategoryStatus({id: category.id, status: "inActive"})} variant={"outline"} className="cursor-pointer">
                      InActive
                    </Button>
                  </TableCell>
                </TableRow>
              ))}
            </>
          )}
        </TableBody>
       
      </Table>
    </>
  );
};

export default ProductCategoryTable;
