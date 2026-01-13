const API = import.meta.env.VITE_API_URL;

// Navigations
export const fetchNavigations = async () => {
  const res = await fetch(`${API}/navigations`);
  return res.json();
};

// Categories
export const fetchCategoriesByNavigation = async (navigationId: string) => {
  const res = await fetch(`${API}/categories?navigationId=${navigationId}`);
  return res.json();
};

export const fetchCategoryBySlug = async (slug: string) => {
  const res = await fetch(`${API}/categories/slug/${slug}`);
  return res.json();
};

// Products
export const fetchProductsByCategory = async (categoryId: string) => {
  const res = await fetch(`${API}/products?categoryId=${categoryId}`);
  return res.json();
};

// Navigations
export const fetchNavigationBySlug = async (slug: string) => {
  const res = await fetch(`${API}/navigations/slug/${slug}`);
  return res.json();
};





export const fetchProductById = async (id: string) => {
  const res = await fetch(`${API}/products/${id}`);
  return res.json();
};

export const fetchProductDetail = async (productId: string) => {
  const res = await fetch(`${API}/products/${productId}/detail`);
  return res.json();
};

// Reviews
export const fetchReviewsByProduct = async (productId: string) => {
  const res = await fetch(`${API}/products/${productId}/reviews`);
  return res.json();
};



// Related products
export const fetchRelatedProducts = async (productId: string, limit = 4) => {
  const res = await fetch(
    `${API}/products/${productId}/related?limit=${limit}`
  );
  return res.json();
};
