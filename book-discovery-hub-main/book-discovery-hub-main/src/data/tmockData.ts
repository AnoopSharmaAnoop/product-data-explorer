// Mock data simulating World of Books structure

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

export interface ViewHistoryItem {
  id: string;
  path: string;
  title: string;
  type: 'navigation' | 'category' | 'product';
  timestamp: string;
  imageUrl?: string;
}

// Navigation headings
export const navigations: Navigation[] = [
  { id: '1', title: 'Books', slug: 'books', icon: 'BookOpen', description: 'Explore our vast collection of books across all genres' },
  { id: '2', title: 'Children\'s Books', slug: 'childrens-books', icon: 'Baby', description: 'Magical stories and educational books for young readers' },
  { id: '3', title: 'Fiction', slug: 'fiction', icon: 'Feather', description: 'Novels, short stories, and literary masterpieces' },
  { id: '4', title: 'Non-Fiction', slug: 'non-fiction', icon: 'GraduationCap', description: 'Knowledge, insights, and real-world stories' },
  { id: '5', title: 'Textbooks', slug: 'textbooks', icon: 'BookMarked', description: 'Academic resources for students and educators' },
  { id: '6', title: 'Rare & Collectible', slug: 'rare-collectible', icon: 'Gem', description: 'First editions, signed copies, and treasured finds' },
];

// Categories
export const categories: Category[] = [
  // Books categories
  { id: 'c1', navigationId: '1', parentId: null, title: 'Crime & Thriller', slug: 'crime-thriller', productCount: 1250 },
  { id: 'c2', navigationId: '1', parentId: null, title: 'Science Fiction', slug: 'science-fiction', productCount: 890 },
  { id: 'c3', navigationId: '1', parentId: null, title: 'Romance', slug: 'romance', productCount: 1100 },
  { id: 'c4', navigationId: '1', parentId: null, title: 'Biography', slug: 'biography', productCount: 650 },
  { id: 'c5', navigationId: '1', parentId: null, title: 'History', slug: 'history', productCount: 780 },
  { id: 'c6', navigationId: '1', parentId: null, title: 'Cookery', slug: 'cookery', productCount: 420 },
  
  // Children's Books categories
  { id: 'c7', navigationId: '2', parentId: null, title: 'Picture Books', slug: 'picture-books', productCount: 560 },
  { id: 'c8', navigationId: '2', parentId: null, title: 'Early Readers', slug: 'early-readers', productCount: 340 },
  { id: 'c9', navigationId: '2', parentId: null, title: 'Young Adult', slug: 'young-adult', productCount: 720 },
  { id: 'c10', navigationId: '2', parentId: null, title: 'Educational', slug: 'educational', productCount: 280 },
  
  // Fiction categories
  { id: 'c11', navigationId: '3', parentId: null, title: 'Literary Fiction', slug: 'literary-fiction', productCount: 890 },
  { id: 'c12', navigationId: '3', parentId: null, title: 'Historical Fiction', slug: 'historical-fiction', productCount: 670 },
  { id: 'c13', navigationId: '3', parentId: null, title: 'Fantasy', slug: 'fantasy', productCount: 950 },
  { id: 'c14', navigationId: '3', parentId: null, title: 'Horror', slug: 'horror', productCount: 380 },
  
  // Non-Fiction categories
  { id: 'c15', navigationId: '4', parentId: null, title: 'Science & Nature', slug: 'science-nature', productCount: 540 },
  { id: 'c16', navigationId: '4', parentId: null, title: 'Business', slug: 'business', productCount: 620 },
  { id: 'c17', navigationId: '4', parentId: null, title: 'Self-Help', slug: 'self-help', productCount: 480 },
  { id: 'c18', navigationId: '4', parentId: null, title: 'Travel', slug: 'travel', productCount: 320 },

  // Subcategories for Crime & Thriller
  { id: 'c19', navigationId: '1', parentId: 'c1', title: 'Detective Stories', slug: 'detective-stories', productCount: 450 },
  { id: 'c20', navigationId: '1', parentId: 'c1', title: 'Psychological Thrillers', slug: 'psychological-thrillers', productCount: 380 },
  { id: 'c21', navigationId: '1', parentId: 'c1', title: 'Legal Thrillers', slug: 'legal-thrillers', productCount: 220 },
];

// Products
export const products: Product[] = [
  {
    id: 'p1',
    sourceId: 'WOB-001',
    categoryId: 'c1',
    title: 'The Girl with the Dragon Tattoo',
    author: 'Stieg Larsson',
    price: 4.99,
    originalPrice: 8.99,
    currency: 'GBP',
    imageUrl: 'https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=300&h=400&fit=crop',
    sourceUrl: '/products/p1',
    condition: 'Very Good',
    inStock: true,
  },
  {
    id: 'p2',
    sourceId: 'WOB-002',
    categoryId: 'c1',
    title: 'Gone Girl',
    author: 'Gillian Flynn',
    price: 3.99,
    originalPrice: 7.99,
    currency: 'GBP',
    imageUrl: 'https://images.unsplash.com/photo-1543002588-bfa74002ed7e?w=300&h=400&fit=crop',
    sourceUrl: '/products/p2',
    condition: 'Good',
    inStock: true,
  },
  {
    id: 'p3',
    sourceId: 'WOB-003',
    categoryId: 'c1',
    title: 'The Silent Patient',
    author: 'Alex Michaelides',
    price: 5.49,
    originalPrice: 12.99,
    currency: 'GBP',
    imageUrl: 'https://images.unsplash.com/photo-1512820790803-83ca734da794?w=300&h=400&fit=crop',
    sourceUrl: '/products/p3',
    condition: 'Like New',
    inStock: true,
  },
  {
    id: 'p4',
    sourceId: 'WOB-004',
    categoryId: 'c2',
    title: 'Dune',
    author: 'Frank Herbert',
    price: 6.99,
    originalPrice: 9.99,
    currency: 'GBP',
    imageUrl: 'https://images.unsplash.com/photo-1589998059171-988d887df646?w=300&h=400&fit=crop',
    sourceUrl: '/products/p4',
    condition: 'Very Good',
    inStock: true,
  },
  {
    id: 'p5',
    sourceId: 'WOB-005',
    categoryId: 'c2',
    title: 'Foundation',
    author: 'Isaac Asimov',
    price: 4.49,
    originalPrice: 8.99,
    currency: 'GBP',
    imageUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=300&h=400&fit=crop',
    sourceUrl: '/products/p5',
    condition: 'Good',
    inStock: true,
  },
  {
    id: 'p6',
    sourceId: 'WOB-006',
    categoryId: 'c3',
    title: 'Pride and Prejudice',
    author: 'Jane Austen',
    price: 2.99,
    originalPrice: 6.99,
    currency: 'GBP',
    imageUrl: 'https://images.unsplash.com/photo-1481627834876-b7833e8f5570?w=300&h=400&fit=crop',
    sourceUrl: '/products/p6',
    condition: 'Good',
    inStock: true,
  },
  {
    id: 'p7',
    sourceId: 'WOB-007',
    categoryId: 'c4',
    title: 'Becoming',
    author: 'Michelle Obama',
    price: 7.99,
    originalPrice: 14.99,
    currency: 'GBP',
    imageUrl: 'https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?w=300&h=400&fit=crop',
    sourceUrl: '/products/p7',
    condition: 'Like New',
    inStock: true,
  },
  {
    id: 'p8',
    sourceId: 'WOB-008',
    categoryId: 'c5',
    title: 'Sapiens: A Brief History of Humankind',
    author: 'Yuval Noah Harari',
    price: 5.99,
    originalPrice: 10.99,
    currency: 'GBP',
    imageUrl: 'https://images.unsplash.com/photo-1535905557558-afc4877a26fc?w=300&h=400&fit=crop',
    sourceUrl: '/products/p8',
    condition: 'Very Good',
    inStock: true,
  },
  {
    id: 'p9',
    sourceId: 'WOB-009',
    categoryId: 'c13',
    title: 'The Name of the Wind',
    author: 'Patrick Rothfuss',
    price: 5.49,
    currency: 'GBP',
    imageUrl: 'https://images.unsplash.com/photo-1495446815901-a7297e633e8d?w=300&h=400&fit=crop',
    sourceUrl: '/products/p9',
    condition: 'Very Good',
    inStock: true,
  },
  {
    id: 'p10',
    sourceId: 'WOB-010',
    categoryId: 'c13',
    title: 'The Way of Kings',
    author: 'Brandon Sanderson',
    price: 8.99,
    originalPrice: 16.99,
    currency: 'GBP',
    imageUrl: 'https://images.unsplash.com/photo-1476275466078-4007374efbbe?w=300&h=400&fit=crop',
    sourceUrl: '/products/p10',
    condition: 'Like New',
    inStock: true,
  },
  {
    id: 'p11',
    sourceId: 'WOB-011',
    categoryId: 'c7',
    title: 'The Very Hungry Caterpillar',
    author: 'Eric Carle',
    price: 3.49,
    currency: 'GBP',
    imageUrl: 'https://images.unsplash.com/photo-1629992101753-56d196c8aabb?w=300&h=400&fit=crop',
    sourceUrl: '/products/p11',
    condition: 'Good',
    inStock: true,
  },
  {
    id: 'p12',
    sourceId: 'WOB-012',
    categoryId: 'c16',
    title: 'Atomic Habits',
    author: 'James Clear',
    price: 6.49,
    originalPrice: 12.99,
    currency: 'GBP',
    imageUrl: 'https://images.unsplash.com/photo-1456513080510-7bf3a84b82f8?w=300&h=400&fit=crop',
    sourceUrl: '/products/p12',
    condition: 'Like New',
    inStock: true,
  },
];

// Product details
export const productDetails: Record<string, ProductDetail> = {
  p1: {
    productId: 'p1',
    description: 'Harriet Vanger, a scion of one of Sweden\'s wealthiest families disappeared over forty years ago. All these years later, her aged uncle continues to seek the truth. He hires Mikael Blomkvist, a crusading journalist recently trapped by a libel conviction, to investigate. He is aided by the pierced and tattooed punk prodigy Lisbeth Salander. Together they tap into a vein of unfathomable iniquity and astonishing corruption.',
    specs: {
      isbn: '978-0857054036',
      publisher: 'Quercus',
      publicationDate: '2015-03-26',
      pages: 544,
      language: 'English',
      format: 'Paperback',
      dimensions: '19.8 x 13 x 3.2 cm',
      weight: '380g',
    },
    ratingsAvg: 4.3,
    reviewsCount: 2847,
  },
  p2: {
    productId: 'p2',
    description: 'On a warm summer morning in North Carthage, Missouri, it is Nick and Amy Dunne\'s fifth wedding anniversary. Presents are being wrapped and reservations are being made when Nick\'s clever and beautiful wife disappears from their rented McMansion on the Mississippi River. Husband-of-the-Year Nick isn\'t doing himself any favors with cringe-worthy daydreams about the slope and shape of his wife\'s head.',
    specs: {
      isbn: '978-0753827666',
      publisher: 'Orion',
      publicationDate: '2013-05-23',
      pages: 432,
      language: 'English',
      format: 'Paperback',
      dimensions: '19.6 x 12.9 x 2.8 cm',
      weight: '320g',
    },
    ratingsAvg: 4.1,
    reviewsCount: 3521,
  },
  p3: {
    productId: 'p3',
    description: 'Alicia Berenson\'s life is seemingly perfect. A famous painter married to an in-demand fashion photographer, she lives in a grand house with big windows overlooking a park in one of London\'s most desirable areas. One evening her husband Gabriel returns home late from a fashion shoot, and Alicia shoots him five times in the face, and then never speaks another word.',
    specs: {
      isbn: '978-1409181637',
      publisher: 'Orion',
      publicationDate: '2019-02-05',
      pages: 352,
      language: 'English',
      format: 'Paperback',
      dimensions: '19.7 x 12.8 x 2.4 cm',
      weight: '275g',
    },
    ratingsAvg: 4.5,
    reviewsCount: 5102,
  },
};

// Reviews
export const reviews: Review[] = [
  {
    id: 'r1',
    productId: 'p1',
    author: 'Sarah M.',
    rating: 5,
    text: 'An absolutely gripping thriller that kept me turning pages late into the night. Larsson\'s intricate plotting and complex characters make this a must-read for any crime fiction fan.',
    createdAt: '2024-01-15',
    helpful: 42,
  },
  {
    id: 'r2',
    productId: 'p1',
    author: 'James K.',
    rating: 4,
    text: 'Excellent mystery with unforgettable characters. The pacing is deliberate but rewards patient readers with an incredibly satisfying conclusion.',
    createdAt: '2024-01-10',
    helpful: 28,
  },
  {
    id: 'r3',
    productId: 'p1',
    author: 'Emma L.',
    rating: 4,
    text: 'Lisbeth Salander is one of the most compelling characters I\'ve encountered in fiction. While the book starts slowly, it builds to an incredible crescendo.',
    createdAt: '2024-01-05',
    helpful: 35,
  },
  {
    id: 'r4',
    productId: 'p2',
    author: 'Michael R.',
    rating: 5,
    text: 'Flynn has crafted a masterpiece of psychological suspense. The twists are genuinely shocking and the writing is razor-sharp.',
    createdAt: '2024-01-12',
    helpful: 56,
  },
  {
    id: 'r5',
    productId: 'p3',
    author: 'Anna T.',
    rating: 5,
    text: 'I couldn\'t put this down! The ending caught me completely off guard. A psychological thriller at its finest.',
    createdAt: '2024-01-20',
    helpful: 89,
  },
];

// Helper functions
export const getNavigationBySlug = (slug: string): Navigation | undefined => {
  return navigations.find(n => n.slug === slug);
};

export const getCategoriesByNavigation = (navigationId: string): Category[] => {
  return categories.filter(c => c.navigationId === navigationId && c.parentId === null);
};

export const getCategoryBySlug = (slug: string): Category | undefined => {
  return categories.find(c => c.slug === slug);
};

export const getSubcategories = (parentId: string): Category[] => {
  return categories.filter(c => c.parentId === parentId);
};

export const getProductsByCategory = (categoryId: string): Product[] => {
  return products.filter(p => p.categoryId === categoryId);
};

export const getProductById = (id: string): Product | undefined => {
  return products.find(p => p.id === id);
};

export const getProductDetail = (productId: string): ProductDetail | undefined => {
  return productDetails[productId];
};

export const getReviewsByProduct = (productId: string): Review[] => {
  return reviews.filter(r => r.productId === productId);
};

export const getRelatedProducts = (productId: string, limit: number = 4): Product[] => {
  const product = getProductById(productId);
  if (!product) return [];
  return products.filter(p => p.id !== productId && p.categoryId === product.categoryId).slice(0, limit);
};
