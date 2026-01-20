import api from "./customAxios";

export const login = async ({ email, password }) => {
  const res = await api.post("/auth/login", { email, password });
  console.log({ res });
  localStorage.setItem("jwt", res.data.token);
  localStorage.setItem("userId", res.data.userId);
  localStorage.setItem("email", res.data.email);
  return res.data;
};

export const register = async ({ email, password }) => {
  const res = await api.post("/auth/register", { email, password });
  localStorage.setItem("jwt", res.data.token);
  localStorage.setItem("userId", res.data.userId);
  localStorage.setItem("email", res.data.email);
  return res.data;
};

export const logout = () => {
  localStorage.removeItem("jwt");
  localStorage.removeItem("userId");
  localStorage.removeItem("email");
};
