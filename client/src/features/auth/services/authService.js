import apiClient from "../../../shared/api/apiClient";

export const loginWithPassword = async ({ email, password }) => {
  const { data } = await apiClient.post("/user/login", { email, password });
  return data?.result?.user ?? null;
};

export const registerWithPassword = async ({ email, password }) => {
  const { data } = await apiClient.post("/user", { email, password });
  return data?.result?.user ?? null;
};

export const exchangeAuth0Session = async ({ idToken, user }) => {
  const payload = idToken
    ? {
        idToken,
        nickname: user?.nickname ?? "",
        given_name: user?.given_name ?? user?.name ?? "",
        picture: user?.picture ?? null,
      }
    : {
        email: user?.email,
        sub: user?.sub,
        nickname: user?.nickname ?? "",
        given_name: user?.given_name ?? user?.name ?? "",
        picture: user?.picture ?? null,
      };

  const { data } = await apiClient.post("/user", payload);
  return data?.result?.user ?? null;
};

export const fetchCurrentUser = async () => {
  const { data } = await apiClient.get("/user/me", {
    skipAuthInterceptor: true,
  });
  return data?.user ?? null;
};

export const logoutSession = async () => {
  await apiClient.post("/user/logout", {}, { skipAuthInterceptor: true });
};
