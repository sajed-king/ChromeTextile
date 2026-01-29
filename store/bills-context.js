import axios from "axios";
import { createContext, useContext, useEffect, useState } from "react";
import { AuthContext } from "./auth-context";

export const BillsContext = createContext({
  bills: [],
});

function BillsContextProvider({ children }) {
  const { token } = useContext(AuthContext);

  const value = {};

  return (
    <BillsContext.Provider value={value}>{children}</BillsContext.Provider>
  );
}
export default BillsContextProvider;
