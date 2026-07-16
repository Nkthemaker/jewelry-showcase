export interface Product {
  id: string;
  name: string;
  category: "Rings" | "Necklaces" | "Bangles" | "Earrings";
  price: number;
  metalType: string;
  weight: string;
  images: string[]; // images[0] is product shot, images[1] is model/alternate shot
  description: string;
  isFeatured: boolean;
  stockStatus: "In Stock" | "Made to Order";
  purity: string;
  productCode: string;
  certification: string;
  rating: number;
  reviewsCount: number;
}
