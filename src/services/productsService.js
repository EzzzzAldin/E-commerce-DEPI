import api from "./api";

export const getProducts = async (category, signal) => {
  const endpoint = category
    ? `/products/category/${category}?limit=0`
    : "/products?limit=0";
  const response = await api.get(endpoint, { signal });
  return response.data.products;
};
