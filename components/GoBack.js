import { Pressable, StyleSheet, Text, View } from "react-native";
import { useNavigation } from "@react-navigation/native";
import { MaterialIcons } from "@expo/vector-icons";

export default function GoBackButton({ label = "رجوع" }) {
  const navigation = useNavigation();

  return (
    <Pressable
      onPress={() => navigation.goBack()}
      style={({ pressed }) => [styles.button, pressed && { opacity: 0.7 }]}
    >
      <MaterialIcons name="arrow-back" size={24} color="#fff" />
      <Text style={styles.text}>{label}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: {
    flexDirection: "row",
    alignItems: "center",
    alignSelf: "flex-start",
    backgroundColor: "#350f95",
    paddingVertical: 8,
    paddingHorizontal: 14,
    borderRadius: 12,
    margin: 12,
    elevation: 4,
  },
  text: {
    color: "#fff",
    fontSize: 16,
    marginLeft: 6, // RTL spacing
    fontWeight: "600",
  },
});
