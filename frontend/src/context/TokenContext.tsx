import { createContext, useContext } from "react";
import { ActiveProject } from "../types/Sidebar";
import { Subscription, Token } from "../types/Token";

interface TokenContextProps {
  token: string | null;
  setToken: (token: string | null) => void;
  setActiveProject: (activeProject: ActiveProject | null) => void;
  activeProject: ActiveProject | null;
  decodedToken: Token;
  subscription: Subscription | null;
  isExpired: boolean;
  isTrial: boolean;
  isActive: boolean;
}

export const TokenContext = createContext<TokenContextProps | undefined>(
  undefined,
);

export const useToken = (): TokenContextProps => {
  const context = useContext(TokenContext);
  if (!context) throw new Error("useToken must be used within TokenProvider");
  return context;
};
