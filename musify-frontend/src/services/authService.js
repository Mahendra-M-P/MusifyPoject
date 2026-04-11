import api from "./api";

export const loginUser = async (data) => {
  const response = await api.post("/auth/login", data);
  return response.data;
};

export const registerUser = async (data) => {
  const response = await api.post("/auth/register", data);
  return response.data;
};

export const logoutUser = () => {
  localStorage.removeItem("musify_token");
  localStorage.removeItem("musify_user");
  localStorage.removeItem("musify_premium");
};