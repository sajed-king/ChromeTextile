import { Image, StyleSheet, Text, View } from "react-native";

export default function Background({ children }) {
  return (
    <View style={styles.container}>
      <Image
        source={require("../images/background1.png")}
        style={styles.backgroundimage}
      ></Image>
      {children}
    </View>
  );
}
const styles = StyleSheet.create({
  backgroundimage: {
    width: wp(100),
    height: hp(25),
  },
});
