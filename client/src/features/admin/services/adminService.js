import apiClient from "../../../shared/api/apiClient";

const buildAdminFilterQuery = (filtersObj = {}, defaultSize = 18) => {
  const params = new URLSearchParams();
  params.set("page", String(filtersObj.page ?? 0));
  params.set("size", String(filtersObj.size ?? defaultSize));

  Object.entries(filtersObj).forEach(([key, value]) => {
    if (key === "page" || key === "size") return;
    if (value === "" || value === -1 || value === null || value === undefined) return;
    if (Array.isArray(value)) {
      if (value.length > 0) params.set(key, value.join(","));
      return;
    }
    params.set(key, String(value));
  });

  return `?${params.toString()}`;
};

export const fetchAdminGames = async (filtersObj = {}) => {
  const query = buildAdminFilterQuery(filtersObj, 18);
  const { data } = await apiClient.get(`/games${query}`);
  return data;
};

export const createGame = async (payload) => {
  const { data } = await apiClient.post("/games", payload);
  return data;
};

export const updateGame = async (id, payload) => {
  const { data } = await apiClient.put(`/games/${id}`, payload);
  return data;
};

export const deleteGame = async (id) => {
  const { data } = await apiClient.delete(`/games/${id}`);
  return data;
};

export const createGenre = async (payload) => {
  const { data } = await apiClient.post("/genre", payload);
  return data;
};

export const updateGenre = async (id, payload) => {
  const { data } = await apiClient.put(`/genre/${id}`, payload);
  return data;
};

export const createPlatform = async (payload) => {
  const { data } = await apiClient.post("/platform", payload);
  return data;
};

export const updatePlatform = async (id, payload) => {
  const { data } = await apiClient.put(`/platform/${id}`, payload);
  return data;
};

export const fetchAllUsers = async (page = 0, size = 50) => {
  const { data } = await apiClient.get("/user", { params: { page, size } });
  return data;
};

export const updateUserAsAdmin = async (id, payload) => {
  const { data } = await apiClient.put(`/user/${id}`, payload);
  return data;
};

export const deleteUser = async (id) => {
  const { data } = await apiClient.delete(`/user/${id}`);
  return data;
};
