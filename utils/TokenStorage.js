import AsyncStorage from "@react-native-async-storage/async-storage";

const TOKEN_KEY = "auth_token";

export async function saveAuth(token, expirationDate) {
  await AsyncStorage.multiSet([
    ["token", token],
    ["expirationDate", expirationDate],
  ]);
}
export async function getAuth() {
  const [[, token], [, expirationDate]] = await AsyncStorage.multiGet([
    "token",
    "expirationDate",
  ]);

  return { token, expirationDate };
}

export const clearAuth = async () => {
  await AsyncStorage.multiRemove(["token", "expirationDate"]);
};
