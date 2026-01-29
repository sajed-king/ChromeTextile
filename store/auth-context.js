import { createContext, useEffect, useState } from "react";
import { clearAuth, getAuth, saveAuth } from "../utils/TokenStorage";
export const AuthContext = createContext({
  token: "",
  expiration_date: null,
  email: "",
  name: "",
  addExpiration_date: (exp) => {},
  addToken: (token) => {},
  removeToken: () => {},
  isAuthenticated: () => {},
  isLoading: false,
  url: "",
});

function AuthContextProvider({ children }) {
  const [authToken, setAuthToken] = useState();
  const [expirationDate, setExpirationDate] = useState(null);
  const [email, setEmail] = useState("");
  const [isLoading, setIsLoading] = useState(true);
  const [name, setName] = useState("");
  const [url, setImageurl] = useState("");
  const [isCustomer, setIsCustomer] = useState();
  function addToken(token, expDate, isCustomer) {
    setAuthToken(token);
    setExpirationDate(expDate);
    saveAuth(token, expDate);
    setIsCustomer(isCustomer);
  }
  function removeToken() {
    setAuthToken(null);
    setExpirationDate(null);
    clearAuth();
  }
  function isAuthenticated() {
    const a = authToken && Date.now() < new Date(expirationDate).getTime();

    return a;
  }
  const value = {
    token: authToken,
    addToken: addToken,
    removeToken: removeToken,
    isAuthenticated: isAuthenticated,
    isCustomer: isCustomer,
  };
  useEffect(() => {
    async function loadToken() {
      if (authToken) return; // 🔒 don't override runtime state

      const { token, expirationDate } = await getAuth();

      console.log(name, url);
      if (token) {
        setAuthToken(token);
        setExpirationDate(expirationDate);
      }
      setIsLoading(false);
    }

    loadToken();
  }, []);

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}
export default AuthContextProvider;
