import axiosClient from "../api/axiosClient";

const BASE_URL = "/product";

export const getProducts = async () => {
  const response = await axiosClient.get(BASE_URL);
  return response.data;
};

export const getProductById = async (id) => {
  const response = await axiosClient.get(`${BASE_URL}/${id}`);
  return response.data;
};

export const createProduct = async (data) => {
  const response = await axiosClient.post(BASE_URL, data);
  return response.data;
};

export const updateProduct = async (id, data) => {
  const response = await axiosClient.put(`${BASE_URL}/${id}`, data);
  return response.data;
};

export const deleteProduct = async (id) => {
  await axiosClient.delete(`${BASE_URL}/${id}`);
};