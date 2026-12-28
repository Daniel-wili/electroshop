export type categorieProduit = "Smartphones" | "Ordinateurs" | "Tablettes" | "Audio" | "Accessoires" | "Gaming";

export interface Product {
  id: string;
  name: string;
  slug: string;
  description: string;
  price: number;
  oldPrice?: number;
  coverImage: string;
  images: string[];
  category: categorieProduit;
  brand: string;
  stock: number;
  featured: boolean;
  createdAt: string;
}
