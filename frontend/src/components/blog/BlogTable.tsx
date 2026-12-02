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
import {
  useChangeBlogStatus,
  useGetAllBlogByAdmin,
} from "@/hooks/useBlogHooks";
import Image from "next/image";
import { Button } from "../ui/button";
import ProductPagination from "../product/ProductPagination";
import { Spinner } from "../ui/spinner";
import { Edit2 } from "lucide-react";

const BlogTable = ({ dispatch, state }) => {
  const {
    data: blogData,
    isLoading,
    isError,
    error,
  } = useGetAllBlogByAdmin({ page: state.page, limit: state.limit });
  const {
    mutateAsync: blogChangeStatusMutate,
    isPending: blogStatusIsPending,
  } = useChangeBlogStatus();

  const handleChangeBlogStatus = async ({ slug, status }) => {
    console.log(slug, status);
    await blogChangeStatusMutate({ slug, status });
  };

  if (isError) {
    return <p className="text-red-500 text-sm">{error.message}</p>;
  }

  return (
    <>
      <Table>
        <TableCaption>A list of your recent blogs.</TableCaption>
        <TableHeader>
          <TableRow>
            <TableHead className="w-[100px]">#</TableHead>
            <TableHead>Title</TableHead>
            <TableHead>Status</TableHead>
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
              {blogData?.data?.map((blog) => (
                <TableRow key={blog.id}>
                  <TableCell>
                    {blog.blog_image && (
                      <Image
                        src={blog.blog_image}
                        alt="blog"
                        height={100}
                        width={100}
                      />
                    )}
                  </TableCell>
                  <TableCell>{blog.title}</TableCell>
                  <TableCell>{blog.status}</TableCell>
                  <TableCell>
                    <Button
                      onClick={() => {
                        dispatch({
                          type: "SET_BLOG_SLUG",
                          payload: blog.slug,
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
                    <Button
                      disabled={
                        blog.status === "published" || blogStatusIsPending
                      }
                      onClick={() =>
                        handleChangeBlogStatus({
                          slug: blog.slug,
                          status: "published",
                        })
                      }
                      variant={"outline"}
                      className="cursor-pointer"
                    >
                      published
                    </Button>
                    <Button
                      disabled={
                        blog.status === "unpublished" || blogStatusIsPending
                      }
                      onClick={() =>
                        handleChangeBlogStatus({
                          slug: blog.slug,
                          status: "unpublished",
                        })
                      }
                      variant={"outline"}
                      className="cursor-pointer"
                    >
                      unpublished
                    </Button>
                  </TableCell>
                </TableRow>
              ))}
            </>
          )}
        </TableBody>
        <TableFooter>
          <TableRow>
            <ProductPagination
              state={state}
              dispatch={dispatch}
              totalPages={blogData?.totalPages}
              totalRecords={blogData?.totalBlogs}
            />
          </TableRow>
        </TableFooter>
      </Table>
    </>
  );
};

export default BlogTable;
