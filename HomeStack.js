import { createNativeStackNavigator } from "@react-navigation/native-stack";
import AddPresentScreen from "./screens/AddPresentScreen";
import PresentScreen from "./screens/PresentScreen";
import HomeScreen from "./screens/HomeScreen";
import AddCustomerScreen from "./screens/AddCustomerScreen";
import { useState } from "react";
import Details from "./screens/Details";

const Stack = createNativeStackNavigator();

export default function HomeStack() {
  return (
    <Stack.Navigator>
      <Stack.Screen
        name="HomeScreen"
        component={HomeScreen}
        options={{ headerShown: false }} // Hide header if you want
      />
      <Stack.Screen
        name="Details"
        component={Details}
        options={{
          title: "إضافة هدية",
          headerShown: false,
          headerStyle: {},
        }}
      />
    </Stack.Navigator>
  );
}
