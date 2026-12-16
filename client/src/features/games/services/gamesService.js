import apiClient from "../../../shared/api/apiClient";

const buildFilterQuery = (filtersObj = {}, defaultSize = 18) => {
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

export const fetchPublicGames = async (filtersObj = {}) => {
  const query = buildFilterQuery(filtersObj, 18);
  const { data } = await apiClient.get(`/videogames${query}`);
  return data;
};

export const fetchGameDetail = async (id) => {
  const { data } = await apiClient.get(`/games/${id}`);
  return data;
};

export const fetchGamesByIds = async (ids) => {
  if (!Array.isArray(ids) || ids.length === 0) return [];
  const { data } = await apiClient.post("/videogamesByIds", { ids });
  return data;
};

export const fetchPlatforms = async () => {
  const { data } = await apiClient.get("/platforms");
  return data;
};

export const fetchGenres = async () => {
  const { data } = await apiClient.get("/genres");
  return data;
};
