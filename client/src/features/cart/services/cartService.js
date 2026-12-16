import apiClient from "../../../shared/api/apiClient";

export const fetchUserCart = async (userId) => {
  const { data } = await apiClient.get(`/getUserShoppingCart/${userId}`);
  return Array.isArray(data) ? data : [];
};

export const saveUserCart = async (userId, cartItems) => {
  const { data } = await apiClient.post("/createShoppingCart", {
    userID: userId,
    cartItems,
  });
  return data;
};
