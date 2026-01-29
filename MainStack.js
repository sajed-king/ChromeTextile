import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import HomeStack from "./HomeStack";
import ProfileStack from "./ProfileStack";
import PresentStack from "./PresentStack";
import { useWindowDimensions } from "react-native";
import { Image } from "react-native";
import { MaterialIcons } from "@expo/vector-icons";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import CutomerScreen from "./screens/CutomerScreen";
import { useContext } from "react";
import { AuthContext } from "./store/auth-context";

function MainStack() {
  const { isCustomer } = useContext(AuthContext);
  const { width } = useWindowDimensions();
  const Tab = createBottomTabNavigator();
  const insets = useSafeAreaInsets();
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,

        tabBarStyle: {
          height: 60 + insets.bottom, // smaller height

          paddingBottom: insets.bottom,

          elevation: 5, // Android shadow
          shadowColor: "#000", // iOS shadow
          shadowOffset: { width: 0, height: -3 },
          shadowOpacity: 0.1,
          shadowRadius: 3,
          paddingRight: 0,
        },

        tabBarIcon: ({ focused }) => {
          let iconSource;

          if (route.name === "الرئيسية") {
            return (
              <MaterialIcons
                name="home"
                size={33}
                color={focused ? "#1E2268" : "gray"}
              />
            );
          } else if (route.name === "الملف الشخصي") {
            return (
              <MaterialIcons
                name={focused ? "person" : "person-outline"}
                size={33}
                color={focused ? "#1E2268" : "gray"}
              />
            );
          } else if (route.name === "الزبائن") {
            return (
              <MaterialIcons
                name={focused ? "people" : "people-outline"}
                size={33}
                color={focused ? "#1E2268" : "gray"}
              />
            );
          } else if (route.name === "الهدايا") {
            return (
              <MaterialIcons
                name="card-giftcard"
                size={33}
                color={focused ? "#1E2268" : "gray"}
              />
            );
          }
        },
        // optional: hide labels if you want only icons
      })}
    >
      <Tab.Screen name="الرئيسية" component={HomeStack} />
      {!isCustomer && (
        <Tab.Screen name="الزبائن" component={CutomerScreen}></Tab.Screen>
      )}
      <Tab.Screen name="الهدايا" component={PresentStack} />
      <Tab.Screen name="الملف الشخصي" component={ProfileStack} />
    </Tab.Navigator>
  );
}

export default MainStack;
