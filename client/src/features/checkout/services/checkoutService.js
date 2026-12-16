import apiClient from "../../../shared/api/apiClient";

export const createPurchaseOrder = async ({ userID, userEmail, items }) => {
  const { data } = await apiClient.post("/createParchuseOrder", {
    userID,
    userEmail,
    items,
  });
  return data;
};

export const fetchPurchaseOrder = async ({ paymentId, externalReference }) => {
  const { data } = await apiClient.get("/getParchuseOrder", {
    params: {
      payment_id: paymentId,
      external_reference: externalReference,
    },
  });
  return data;
};
