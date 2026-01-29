import { StyleSheet, Text, View } from "react-native";

function ErrorText({ text }) {
  return (
    <View style={styles.errorBox}>
      <Text style={styles.errorText}>{text}</Text>
    </View>
  );
}

export default ErrorText;
const styles = StyleSheet.create({
  errorBox: {
    backgroundColor: "#FDECEC", // soft red
    borderRadius: 10,
    paddingVertical: 8,
    paddingHorizontal: 12,
    marginTop: 6,
    borderWidth: 1,
    borderColor: "#F5C2C2",
  },
  errorText: {
    color: "#C62828",
    fontSize: 14,
    fontWeight: "600",
    textAlign: "right",
  },
});
