import api from "./axios";

export const loginApi = (data) =>
  api.post("/api/auth/login", data);

export const registerApi = (data) =>
  api.post("/api/auth/register", data);

export const verifyOtpApi = (data) =>
  api.post("/api/auth/verify", data);

export const logoutApi = () =>
  api.post("/api/auth/logout");
