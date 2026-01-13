// src/types/models.ts

export interface Navigation {
  id: string;
  title: string;
  slug: string;
  icon: string;
  description: string;
}

export interface Category {
  id: string;
  navigationId: string;
  parentId: string | null;
  title: string;
  slug: string;
  productCount: number;
  image?: string;
}

export interface Product {
  id: string;
  sourceId: string;
  categoryId: string;
  title: string;
  author: string;
  price: number;
  originalPrice?: number;
  currency: string;
  imageUrl: string;
  sourceUrl: string;
  condition: 'New' | 'Like New' | 'Very Good' | 'Good' | 'Acceptable';
  inStock: boolean;
}

export interface ProductDetail {
  productId: string;
  description: string;
  specs: {
    isbn?: string;
    publisher?: string;
    publicationDate?: string;
    pages?: number;
    language?: string;
    format?: string;
    dimensions?: string;
    weight?: string;
  };
  ratingsAvg: number;
  reviewsCount: number;
}

export interface Review {
  id: string;
  productId: string;
  author: string;
  rating: number;
  text: string;
  createdAt: string;
  helpful: number;
}
