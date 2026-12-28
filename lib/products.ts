const API_URL = "https://dummyjson.com";

export type Product = {
  id: number;
  title: string;
  description: string;
  price: number;
  discountPercentage: number;
  rating: number;
  stock: number;
  brand: string;
  category: string;
  thumbnail: string;
  images: string[];
};

type ProductResponse = {
  products: Product[];
  total: number;
  skip: number;
  limit: number;
};


export async function getProducts(
  limit: number,
  skip: number,
  search: string,
  category: string
): Promise<ProductResponse> {
  let endpoint = `${API_URL}/products`;

  if (search.trim()) {
    endpoint = `${API_URL}/products/search`;
  } else if (category !== "all") {
    endpoint = `${API_URL}/products/category/${encodeURIComponent(category)}`;
  }

  const url = new URL(endpoint);

  if (search.trim()) {
    url.searchParams.set("q", search.trim());
  }

  url.searchParams.set("limit", String(limit));
  url.searchParams.set("skip", String(skip));

  const response = await fetch(url.toString());

  if (!response.ok) {
    throw new Error("Failed to fetch products.");
  }

  return response.json();
}


export async function getCategories(): Promise<string[]> {
  const response = await fetch(`${API_URL}/products/category-list`);

  if (!response.ok) {
    throw new Error("Failed to fetch categories.");
  }

  return response.json();
}