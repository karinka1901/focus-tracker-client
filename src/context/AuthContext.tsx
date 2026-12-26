import { createContext, useContext, useState, type ReactNode } from "react";
import { jwtDecode } from "jwt-decode";

export type AuthContextType = {
  token: string | null;
  login: (token: string) => void;
  logout: () => void;
  isAdmin: boolean;
};

export type AuthProviderProps = {
  children: ReactNode;
};

export const AuthContext = createContext<AuthContextType>({
  token: null,
  login: () => {},
  logout: () => {},
  isAdmin: false,
});

export const AuthProvider = ({ children }: AuthProviderProps) => {
  const [token, setToken] = useState<string | null>(() => {
    return localStorage.getItem("token");
  });

  const decoded = token
    ? jwtDecode<{
        "http://schemas.microsoft.com/ws/2008/06/identity/claims/role"?: string;
      }>(token)
    : null;

  const isAdmin =
    decoded?.[
      "http://schemas.microsoft.com/ws/2008/06/identity/claims/role"
    ] === "Admin";
  console.log("admin: ", isAdmin);

  return (
    <AuthContext.Provider
      value={{
        token,
        isAdmin,
        login: (newToken) => {
          localStorage.setItem("token", newToken);
          setToken(newToken);
        },
        logout: () => {
          localStorage.removeItem("token");
          setToken(null);
        },
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  return useContext(AuthContext);
};
