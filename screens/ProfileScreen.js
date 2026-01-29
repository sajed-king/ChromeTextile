import {
  Image,
  ImageBackground,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  useWindowDimensions,
  View,
} from "react-native";
import { COLORS } from "../colors/Colors";
import { useNavigation } from "@react-navigation/native";
import { useContext } from "react";
import { BillsContext } from "../store/bills-context";
import { AuthContext } from "../store/auth-context";

export default function ProfileScreen() {
  const { removeToken, name, url } = useContext(AuthContext);
  const { width, height, scale, fontScale } = useWindowDimensions();

  const styles = creatStyles(width, height);

  const navigation = useNavigation();
  function handlelogout() {
    removeToken();
    navigation.navigate("Login");
  }

  return (
    <View style={styles.container}>
      <ImageBackground
        source={require("../images/background1.png")}
        style={styles.image}
      >
        {/* <View style={styles.info}>
          <Image
            source={{ uri: `https://chrometextile.com/${url}` }}
            style={styles.profileImage}
          ></Image>
          <View style={styles.namenumber}>
            <Text style={styles.text}>{name}</Text>
          </View>
        </View> */}
      </ImageBackground>

      <View style={styles.grayArea}>
        <ScrollView style={styles.whiteArea}>
          <View style={styles.paragraph}>
            <Text
              style={{
                textAlign: "right",
                color: "gray",
                paddingRight: 25,
                justifyContent: "center",
              }}
            >
              الرئيسية
            </Text>
            <Pressable
              style={styles.button}
              onPress={() => navigation.navigate("AccountInfoScreen")}
            >
              <Image source={require("../icons/arrow.png")}></Image>
              <Text style={styles.textbuttons}>معلومات الحساب</Text>
            </Pressable>
            <Pressable
              style={styles.button}
              onPress={() => navigation.navigate("PrivacyScreen")}
            >
              <Image source={require("../icons/arrow.png")}></Image>
              <Text style={styles.textbuttons}>الامان والخصوصية</Text>
            </Pressable>
          </View>
          <View style={styles.paragraph}>
            <Text
              style={{ textAlign: "right", color: "gray", paddingRight: 25 }}
            >
              الدعم
            </Text>
            <Pressable
              style={styles.button}
              onPress={() => navigation.navigate("AboutScreen")}
            >
              <Image source={require("../icons/arrow.png")}></Image>
              <Text style={styles.textbuttons}>حول شركتنا</Text>
            </Pressable>
            <View style={styles.button}>
              <Image source={require("../icons/arrow.png")}></Image>
              <Text style={styles.textbuttons}>المساعدة والدعم</Text>
            </View>
          </View>
          <Pressable onPress={handlelogout}>
            <Text
              style={{
                marginRight: 25,
                margin: 10,
                color: "red",
                textAlign: "right",
                fontWeight: "bold",
                fontSize: width >= 600 ? 25 : 14,
                paddingBottom: 40,
              }}
            >
              تسجيل الخروج
            </Text>
          </Pressable>
        </ScrollView>
      </View>
    </View>
  );
}

const creatStyles = (width, height) =>
  StyleSheet.create({
    image: {
      width: width,
      height: height * 0.3,
      justifyContent: "center",
    },
    container: { flex: 1 },
    grayArea: {
      width: "100%",
      flex: 1,
      backgroundColor: "#f4f4f4ff",
      borderRadius: 20,
      marginTop: -80,
    },
    whiteArea: {
      width: "100%",
      flex: 1,
      backgroundColor: "white",
      borderRadius: 20,
      //position: "absolute",
      //bottom: 0,
    },
    profileImage: {
      margin: 5,
      width: width >= 600 ? 100 : width <= 360 ? 50 : 70,
      height: width >= 600 ? 100 : width <= 360 ? 50 : 70,
      borderRadius: width >= 600 ? 50 : width <= 360 ? 25 : 35,
    },
    info: {
      width: "100%",
      height: 70,
      flexDirection: "row-reverse",
    },

    text: {
      textAlign: "right",
      fontSize: width <= 600 ? 30 : 20,
      fontWeight: "bold",
      color: "white",
    },
    namenumber: {
      margin: 10,
    },
    profileinfo: {
      backgroundColor: "white",
      width: "90%",
      height: width <= 360 ? 60 : 90,
      alignSelf: "center",
      margin: 10,
      borderRadius: 20,
      flexDirection: "row",
      justifyContent: "space-evenly",
      alignItems: "center",
    },
    bar: {
      width: 2,
      height: width <= 360 ? 40 : 60,
      tintColor: "gray",
    },
    imageicon: {
      width: width >= 600 ? 40 : width <= 360 ? 25 : 30,
      height: width >= 600 ? 40 : width <= 360 ? 25 : 30,
      margin: 5,
    },
    button: {
      width: "100%",
      flexDirection: "row",
      justifyContent: "space-between",
      padding: 15,
    },
    paragraph: {
      borderBottomWidth: 3,
      borderColor: "#dadadaff",
      padding: 10,
    },
    textbuttons: {
      fontSize: width >= 600 ? 25 : width <= 360 ? 16 : 14,
    },
  });
