export interface ProductInterface {
  approvalStatus: string;
  average_ratings: number;
  category: number;
  createdAt: string;
  description: string;
  id: number;
  productCategory: {
    id: number;
    name: string;
    description: string;
    status: string;
  };
  productVariants: {
    color: string;
    price: number;
    stock: number;
    size: string;
  }[];
  product_image: string[];
  product_public_id: string[];
  status: string;
  title: string;
  totalReviews: number;
  updatedAt: string;
  user: {
    id: number;
    name: string;
    email: string;
    profile_image: string;
    role: string;
  };
  userId: number;
}
