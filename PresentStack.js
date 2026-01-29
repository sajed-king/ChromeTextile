import { createNativeStackNavigator } from "@react-navigation/native-stack";
import AddPresentScreen from "./screens/AddPresentScreen";
import PresentScreen from "./screens/PresentScreen";

const Stack = createNativeStackNavigator();

export default function PresentStack() {
  return (
    <Stack.Navigator>
      <Stack.Screen
        name="PresentScreen"
        component={PresentScreen}
        options={{ headerShown: false }} // Hide header if you want
      />
      <Stack.Screen
        name="AddPresentScreen"
        component={AddPresentScreen}
        options={{
          title: "إضافة هدية",
          headerShown: false,
          headerStyle: {},
        }}
      />
    </Stack.Navigator>
  );
}
