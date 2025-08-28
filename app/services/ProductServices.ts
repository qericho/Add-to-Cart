import api from "@/lib/axios";

export const getProducts = async () => {
  const { data } = await api.get("/products");
  return data;
};

export const getProductById = async (id: number) => {
  const { data } = await api.get(`/products/${id}`);
  return data;
};
