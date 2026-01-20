import React, { createContext, useContext, useEffect, useState } from "react";
import * as SecureStore from "expo-secure-store";

type AuthContextType = {
  token: string | null;
  loading: boolean;
  signIn: (email: string, password: string) => Promise<void>;
  signOut: () => Promise<void>;
};

const AuthContext = createContext<AuthContextType>({
  token: null,
  loading: true,
  signIn: async () => {},
  signOut: async () => {},
});

export const AuthProvider: React.FC<React.PropsWithChildren> = ({
  children,
}) => {
  const [token, setToken] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    (async () => {
      const saved = await SecureStore.getItemAsync("auth_token");
      if (saved) setToken(saved);
      setLoading(false);
    })();
  }, []);

  const signIn = async (email: string, password: string) => {
    // TODO: chame sua API real; aqui é mock
    if (!email || !password) throw new Error("Preencha e-mail e senha");
    const fakeToken = "jwt.mock.token";
    await SecureStore.setItemAsync("auth_token", fakeToken);
    setToken(fakeToken);
  };

  const signOut = async () => {
    await SecureStore.deleteItemAsync("auth_token");
    setToken(null);
  };

  return (
    <AuthContext.Provider value={{ token, loading, signIn, signOut }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
