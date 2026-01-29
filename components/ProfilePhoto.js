import {
  View,
  Text,
  Pressable,
  Image,
  StyleSheet,
  useWindowDimensions,
} from "react-native";
import { MaterialIcons } from "@expo/vector-icons"; // camera icon

export default function ProfilePhoto({ photoUri, takePhoto, setLocaleImage }) {
  const { width } = useWindowDimensions();

  return (
    <View style={styles.container}>
      {/* Profile Image */}
      <View style={styles.imageWrapper}>
        <Image
          source={
            photoUri
              ? { uri: `${photoUri}` }
              : require("../images/Eye Visible.png")
          }
          style={styles.image}
        />
      </View>

      {/* Change Photo Button */}
      <Pressable style={styles.button} onPress={takePhoto}>
        <MaterialIcons
          name="camera-alt"
          size={20}
          color="#000"
          style={styles.icon}
        />
        <Text style={[styles.buttonText, { fontSize: width >= 600 ? 16 : 14 }]}>
          تغيير صورة الحساب
        </Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: "center",
    marginTop: 20,
  },
  imageWrapper: {
    width: 120,
    height: 120,
    borderRadius: 60, // circle
    overflow: "hidden",
    borderWidth: 2,
    borderColor: "#ccc",
  },
  image: {
    width: "100%",
    height: "100%",
  },
  button: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#E0E0E0",
    paddingVertical: 12,
    paddingHorizontal: 20,
    borderRadius: 10,
    marginTop: 20,
  },
  buttonText: {
    color: "#000",
    fontWeight: "bold",
  },
  icon: {
    marginRight: 8,
  },
});
