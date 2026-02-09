import { createContext, useContext, useState } from "react";
import {
  loginApi,
  registerApi,
  verifyOtpApi,
  logoutApi
} from "../api/authApi";

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);

  const login = async (data) => {
    const res = await loginApi(data);

    sessionStorage.setItem("accessToken", res.data.accessToken);
    setUser({
      username: res.data.username,
      roles: res.data.roles
    });
  };

  const register = async (data) => {
    await registerApi(data);
  };

  const verifyOtp = async (data) => {
    const res = await verifyOtpApi(data);

    sessionStorage.setItem("accessToken", res.data.accessToken);
    setUser({
      username: res.data.username,
      roles: res.data.roles
    });
  };

  const logout = async () => {
    await logoutApi();
    sessionStorage.clear();
    setUser(null);
    window.location.href = "/login";
  };

  return (
    <AuthContext.Provider
      value={{ user, login, register, verifyOtp, logout }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
