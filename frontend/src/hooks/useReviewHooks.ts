import { getAllReview } from "@/services/helper/api-function/review.function";
import { useQuery } from "@tanstack/react-query";

export const useGetAllReviews = () => {
  return useQuery({
    queryKey: ["/get/reviews"],
    queryFn: getAllReview,
  });
};
