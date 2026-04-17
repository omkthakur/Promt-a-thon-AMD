export interface Review {
  user: string;
  rating: number;
  comment: string;
}

export interface Product {
  id: string;
  name: string;
  price: number;
  category: string;
  smartTag: string;
  inStock: boolean;
  location: string;
  fitScore: number;
  description: string;
  features: string[];
  reviews: Review[];
  imageUrl?: string;
}
