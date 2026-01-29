import { StatusBar } from "expo-status-bar";
import { Dimensions, Image, StyleSheet, Text, View } from "react-native";
import AuthContextProvider from "./store/auth-context";
import { clearAuth } from "./utils/TokenStorage";
import RootNavigation from "./RootNavigation";
import BillsContextProvider from "./store/bills-context";
import { I18nManager } from "react-native";

export default function App() {
  const width = Dimensions.get("window").width;

  return (
    <AuthContextProvider>
      <BillsContextProvider>
        <RootNavigation />
      </BillsContextProvider>
    </AuthContextProvider>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
    alignItems: "center",
    justifyContent: "center",
  },
});
