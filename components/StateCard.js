import { View, Text, StyleSheet } from "react-native";
import { MaterialCommunityIcons } from "@expo/vector-icons";

function StatCard({ icon, iconColor, bgColor, label, value }) {
  return (
    <View style={styles.card}>
      <View style={[styles.iconContainer, { backgroundColor: bgColor }]}>
        <MaterialCommunityIcons name={icon} size={28} color={iconColor} />
      </View>

      <View style={styles.textContainer}>
        <Text style={styles.label}>{label}</Text>
        <Text style={styles.value}>{value}</Text>
      </View>
    </View>
  );
}

export default StatCard;
const styles = StyleSheet.create({
  card: {
    width: "48%", // 🔥 two cards per row
    backgroundColor: "white",
    borderRadius: 14,
    padding: 12,
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 12,
    elevation: 4,
  },

  iconContainer: {
    width: 45,
    height: 45,
    borderRadius: 24,
    justifyContent: "center",
    alignItems: "center",
    marginLeft: 10, // RTL spacing
  },

  textContainer: {
    flex: 1,
    alignItems: "flex-end", // RTL
  },

  label: {
    fontSize: 15,
    color: "#555",
    textAlign: "center",
  },

  value: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#111",
    marginTop: 2,
  },
});
