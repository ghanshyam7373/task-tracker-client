import { createContext, useContext, useEffect, useState } from "react";
import { login, register } from "../api/authApi";

const noop = (_) => _;

const AuthContext = createContext({
  token: null,
  loginUser: noop,
  logout: noop,
});

export function AuthProvider({ children }) {
  const [token, setToken] = useState(localStorage.getItem("jwt"));

  useEffect(() => {
    const jwtToken = localStorage.getItem("jwt");
    if (jwtToken) {
      setToken(jwtToken);
    }
  }, []);

  // const login = async (email, password) => {
  //   const jwt = await loginRequest(email, password);
  //   localStorage.setItem("jwt", jwt);
  //   setToken(jwt);
  // };

  // const logout = () => {
  //   localStorage.removeItem("jwt");
  //   setToken(null);
  // };
  const loginUser = async (credentials) => {
    const jwt = await login(credentials);
    setToken(jwt);
  };

  const registerUser = async (credentials) => {
    const jwt = await register(credentials);
    setToken(jwt);
  };

  const logout = () => {
    localStorage.removeItem("jwt");
    setToken(null);
  };

  return (
    <AuthContext.Provider value={{ token, loginUser, registerUser, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);
