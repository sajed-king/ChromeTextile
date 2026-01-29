import { StyleSheet, Text, View } from "react-native";

export default function AboutScreen() {
  return (
    <View>
      <Text style={styles.Title}>ChromeTextTile</Text>
      <Text style={styles.paraghraph}>
        Lorem Ipsum is simply dummy text of the printing and typesetting
        industry. Lorem Ipsum has been the industry's standard dummy text ever
        since the 1500s, when an unknown printer took a galley of type and
        scrambled it to make a type specimen book. It has survived not only five
        centuries, but also the leap into electronic typesetting, remaining
        essentially unchanged. It was popularised in the 1960s with the release
        of Letraset sheets containing Lorem Ipsum passages, and more recently
        with desktop publishing software like Aldus PageMaker including versions
        of Lorem Ipsum.
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  Title: {
    fontSize: 30,
    textAlign: "center",
  },
  paraghraph: {
    fontSize: 15,
    textAlign: "center",
    padding: 10,
  },
});
