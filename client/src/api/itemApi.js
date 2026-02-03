import api from "./axios";

export const getItems = async () => {
  const response = await api.get("/items");
  return response.data;
};

export const createItem = async (itemData) => {
  const response = await api.post("/items", itemData);
  return response.data;
};

// 👇 NEW: Trigger the spaced repetition logic
export const reviewItem = async (id) => {
  const response = await api.post(`/items/${id}/review`);
  return response.data;
};
