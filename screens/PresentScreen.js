import {
  ActivityIndicator,
  FlatList,
  Pressable,
  ScrollView,
  TextInput,
} from "react-native";
import {
  Image,
  ImageBackground,
  StatusBar,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { Animated } from "react-native";
import { useCallback, useRef } from "react";

import { useWindowDimensions } from "react-native";

import { COLORS } from "../colors/Colors";
import { useFocusEffect, useNavigation } from "@react-navigation/native";
import { useContext, useEffect, useState } from "react";
import { AuthContext } from "../store/auth-context";
import axios from "axios";
import { BillsContext } from "../store/bills-context";
import NetworkError from "../components/NetworkError";

export default function PresentScreen() {
  const navigation = useNavigation();
  const { token } = useContext(AuthContext);

  const { bills } = useContext(BillsContext);

  const { width, height, scale, fontScale } = useWindowDimensions();
  const [present, setPresent] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const styles = createStyles(width, height);
  const [total_bills, setTotal_bills] = useState(0);
  const [customer_points, setCustomer_points] = useState(0);
  const [search, setSearch] = useState("");
  const [error, setError] = useState("");
  const fadeAnim = useRef(new Animated.Value(0)).current;
  useFocusEffect(
    useCallback(() => {
      // 🔁 reset animation every time screen is focused
      fadeAnim.setValue(0);

      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 800,
        useNativeDriver: true,
      }).start();
    }, []),
  );
  async function fetchGifts(query = "") {
    try {
      setIsLoading(true);
      const res = await axios.get(
        `https://api.chrometextile.com/Gifts?pageNumber=1&pageSize=5&gift_name=${query ? query : ""}`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        },
      );
      setPresent(res.data.gifts);
      setTotal_bills(res.data.total_bills_amount);
      setCustomer_points(res.data.customer_points);
      setIsLoading(false);
    } catch (e) {
      setError(e);
    }finally{
    setIsLoading(false)  
    }
  }

  useEffect(
    function () {
      fetchGifts();
    },

    [],
  );

  useEffect(
    function () {
      if (!search.trim) {
        fetchGifts();
      }

      const timeout = setTimeout(() => {
        fetchGifts(search);
      }, 1000);
      return () => clearTimeout(timeout);
    },
    [search],
  );

  if (isLoading) {
  }

  return (
    <>
      <View style={styles.container}>
        <ImageBackground
          source={require("../images/background1.png")}
          style={styles.image}
        >
          <View style={styles.welcomeicon}></View>
          <View style={styles.transparentlayer}>
            <Image
              style={{ width: 2, height: width >= 600 ? 45 : 35 }}
              source={require("../icons/Bar.png")}
            ></Image>
          </View>
        </ImageBackground>

        <View style={styles.main}>
          <View style={styles.searchContainer}>
            <View style={styles.searchWrapper}>
              <TextInput
                style={styles.searchInput}
                placeholder="بحث"
                placeholderTextColor="#999"
                returnKeyType="search"
                onChangeText={setSearch}
                value={search}
              />
              <Image
                source={require("../images/Search.png")}
                style={styles.searchIcon}
                resizeMode="contain"
              />
            </View>
          </View>
          {isLoading && (
            <View style={styles.loading}>
              <ActivityIndicator size="large" color="#4F46E5" />
            </View>
          )}

          <View
            style={{
              width: "100%",
              alignItems: "flex-end",
            }}
          >
            {/* <Pressable
              style={styles.plusiconWrapper}
              onPress={() => {
                navigation.navigate("AddPresentScreen");
              }}
            >
              <Image
                source={require("../images/plus-sign.png")}
                style={styles.plusicon}
              ></Image>
              <Text style={styles.plusbuttontext}>إضافة</Text>
            </Pressable> */}
          </View>

          <FlatList
            data={present}
            numColumns={2}
            keyExtractor={(item) => item.id}
            columnWrapperStyle={styles.row}
            renderItem={({ item }) => (
              <>
                <Animated.View
                  style={[styles.cardchild, { opacity: fadeAnim }]}
                >
                  {/* <View style={styles.cardchild}> */}
                  <View style={styles.beigebackground}>
                    <Image
                      source={{ uri: `https://chrometextile.com${item.image}` }}
                      style={styles.imagecard}
                      resizeMode="contain"
                    ></Image>
                    <Text
                      style={{
                        fontWeight: "bold",
                        textAlign: "right",
                      }}
                    >
                      {item.name}
                    </Text>
                    <View style={styles.stars}>
                      <Text style={{ color: "gold" }}>{item.points}</Text>
                      <Image
                        source={require("../images/noto_star.png")}
                      ></Image>
                    </View>
                    <View style={styles.bar}>
                      <View style={styles.progress}></View>
                    </View>
                  </View>
                  <Text
                    style={{
                      textAlign: "right",
                      marginHorizontal: 10,
                      fontSize: 10,
                      color: "gray",
                    }}
                  ></Text>
                </Animated.View>
                {/* </View> */}
              </>
            )}
            ListEmptyComponent={
              <Text style={{ textAlign: "center", marginTop: 20 }}>
                لا يوجد نتيجة مطابقة
              </Text>
            }
          ></FlatList>
        </View>
        {error && present.length === 0 && (
          <NetworkError onRetry={fetchGifts}></NetworkError>
        )}
      </View>
    </>
  );
}
export const createStyles = (width, height) =>
  StyleSheet.create({
    container: {
      flex: 1,
    },
    loading: {
      flex: 1,
      justifyContent: "center",
      alignItems: "center",
      marginTop: 30,
    },
    image: {
      width: "100%",
      height: width >= 600 ? 280 : 250,
      justifyContent: "space-between",
    },

    Bars: {
      width: width >= 600 ? 70 : 50,
      height: width >= 600 ? 70 : 50,
    },
    welcomeicon: {
      flexDirection: "row",
      justifyContent: "flex-end",
      alignItems: "center",
      marginVertical: width >= 600 ? 10 : 70,
      marginVertical: 70,
      marginHorizontal: 20,
    },

    transparentlayer: {
      width: "100%",
      height: width >= 600 && 100,
      height: width < 600 && 70,
      backgroundColor: "rgba(224, 221, 221, 0.3)",
      borderTopRightRadius: 20,
      borderTopLeftRadius: 20,
      flexDirection: "row",
      alignItems: "center",
      justifyContent: "center",
    },
    dollarnum: {
      flexDirection: "row",
      marginHorizontal: 60,
      padding: 10,
    },
    searchContainer: {
      width: "95%",
      justifyContent: "center",
      alignSelf: "center",
      alignItems: "center",
      height: width < 380 ? 40 : 50,
      backgroundColor: "white",
      borderRadius: 25,
      paddingHorizontal: 20,
      backgroundColor: "white",
      elevation: 10,
      shadowColor: "#000", // shadow color
      shadowOffset: { width: 0, height: 10 }, // vertical offset like elevation
      shadowOpacity: 0.3, // opacity
      shadowRadius: 10, // blur radius
    },

    searchWrapper: {
      flexDirection: "row",
      alignItems: "center",
      width: "95%",
      // make sure the row has a width
      height: "90%",

      borderRadius: 25,
    },

    searchInput: {
      width: "90%",
      flex: 1, // takes remaining space
      fontSize: 16,
      textAlign: "right", // Arabic text
      height: "90%",
      padding: 5,
    },

    searchIcon: {
      width: 20,
      height: 20,
      marginLeft: 10, // spacing from TextInput
    },
    main: {
      flex: 1,
      backgroundColor: "white",
      borderRadius: 30,
      marginTop: width >= 600 ? 30 : -20,
      paddingVertical: 20,
      width: "100%",
    },

    cards: {
      flex: 1,

      flexDirection: "row",
      justifyContent: "space-evenly",
      width: "100%",
    },
    cardchild: {
      width: width <= 360 ? "40%" : width >= 412 ? "40%" : "45%",

      height: 230,
      backgroundColor: "white",
      marginTop: 10,

      borderRadius: 20,
      backgroundColor: "#f1f5f9ff",
      elevation: 2,
      borderWidth: 0.1,
    },
    beigebackground: {
      padding: 10,
      borderWidth: 0.1,
      borderRadius: 20,
      backgroundColor: COLORS.beige,
      width: "100%",
      height: "90%",
    },
    stars: {
      flexDirection: "row",
      justifyContent: "flex-end",
      paddingHorizontal: 5,
      height: "10%",
    },
    bar: {
      width: "100%",
      height: "7%",
      borderRadius: 20,
      backgroundColor: "#bbbbbbff",
      marginTop: 8,
    },
    progress: {
      height: "100%",
      width: "25%",
      backgroundColor: "green",
      borderRadius: 20,
      borderBottomRightRadius: 0,
      borderTopEndRadius: 0,
    },
    imagecard: {
      marginHorizontal: 5,
      width: "95%",
      height: "60%",
    },
    scrollContainer: {
      flex: 1,
    },
    plusicon: {
      marginTop: 10,
      width: 20,
      height: 20,
      tintColor: COLORS.Blue,
    },
    plusiconWrapper: {
      justifyContent: "center",
      paddingTop: 10,
      width: "25%",

      flexDirection: "row",

      paddingHorizontal: 20,
    },
    plusbuttontext: {
      fontSize: 20,
      fontWeight: "bold",
      color: COLORS.Blue,
    },
    row: {
      justifyContent: "space-evenly",
      flexWrap: "wrap",
      width: "100%",
    },
  });
