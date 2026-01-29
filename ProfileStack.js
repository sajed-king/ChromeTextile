import { createNativeStackNavigator } from "@react-navigation/native-stack";
import ProfileScreen from "./screens/ProfileScreen";
import AccountInfoScreen from "./screens/AccountInfoScreen";
import PrivacyScreen from "./screens/PrivacyScreen";
import SupportScreen from "./screens/SupportScreen";
import AboutScreen from "./screens/AboutScreen";

const Stack = createNativeStackNavigator();

export default function ProfileStack() {
  return (
    <Stack.Navigator>
      <Stack.Screen
        name="ProfileScreen"
        component={ProfileScreen}
        options={{ headerShown: false }}
      />

      <Stack.Screen
        name="AccountInfoScreen"
        component={AccountInfoScreen}
        options={{
          title: "معلومات الحساب",
          headerTitleAlign: "center",
        }}
      />

      <Stack.Screen
        name="PrivacyScreen"
        component={PrivacyScreen}
        options={{ title: "الأمان والخصوصية", headerTitleAlign: "center" }}
      />

      <Stack.Screen
        name="AboutScreen"
        component={AboutScreen}
        options={{ title: "حول شركتنا" }}
      />

      <Stack.Screen
        name="SupportScreen"
        component={SupportScreen}
        options={{ title: "المساعدة والدعم" }}
      />
    </Stack.Navigator>
  );
}
