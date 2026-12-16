import apiClient from "../../../shared/api/apiClient";

export const updateProfile = async (userId, payload) => {
  const { data } = await apiClient.put(`/user/${userId}`, payload);
  return data;
};

export const fetchUserOrders = async (userId, page = 0, size = 100) => {
  const { data } = await apiClient.get("/getOrdersByUserId", {
    params: { userID: userId, page, size },
  });
  return data;
};

export const fetchPendingRatings = async (userId, page = 0, size = 100) => {
  const { data } = await apiClient.get("/getRatedPendingItemsByUserId", {
    params: { userID: userId, page, size },
  });
  return data;
};

export const submitUserRating = async ({ userID, itemID, comment, score }) => {
  const { data } = await apiClient.post("/postUserRated", {
    userID,
    itemID,
    comment,
    score,
  });
  return data;
};
