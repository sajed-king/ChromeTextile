import { NavigationContainer } from "@react-navigation/native";
import MainStack from "./MainStack";
import AuthStack from "./AuthStack";
import { clearAuth } from "./utils/TokenStorage";
import { AuthContext } from "./store/auth-context";
import { useContext, useEffect, useState } from "react";
import { SafeAreaProvider } from "react-native-safe-area-context";

export default function RootNavigation() {
  const { removeToken, isAuthenticated, isLoading, getToken } =
    useContext(AuthContext);
  useEffect(() => {
    async function expire() {
      const token = await getToken();

      if (!token || isTokenExpired(token)) {
        await clearAuth();
        removeToken();
      }
    }
    expire();
  }, []);

  if (isLoading) {
    return;
  }

  return (
    <SafeAreaProvider>
      <NavigationContainer>
        {isAuthenticated() ? <MainStack /> : <AuthStack />}
      </NavigationContainer>
    </SafeAreaProvider>
  );
}
