import {
  ActivityIndicator,
  FlatList,
  KeyboardAvoidingView,
  Modal,
  Pressable,
  TextInput,
} from "react-native";
import { Animated } from "react-native";
import { useCallback, useRef, useState } from "react";
import {
  Image,
  ImageBackground,
  StatusBar,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { useNavigation, useFocusEffect } from "@react-navigation/native";

import { useWindowDimensions } from "react-native";

import { COLORS } from "../colors/Colors";
import { useContext, useEffect } from "react";
import { BillsContext } from "../store/bills-context";
import { AuthContext } from "../store/auth-context";
import axios from "axios";
import { MaterialCommunityIcons, MaterialIcons } from "@expo/vector-icons";
import DateComponent1 from "../components/DateComponent1";
import NetworkError from "../components/NetworkError";
import { Platform } from "react-native";
export default function CutomerScreen() {
  const navigation = useNavigation();
  const [isLoading, setIsLoading] = useState(false);
  const [customers, setCustomers] = useState([]);
  const { token, name, url } = useContext(AuthContext);
  const { width, height, scale, fontScale } = useWindowDimensions();

  const styles = createStyles(width, height);
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const total_bills =
    customers.length > 0
      ? customers.reduce((acc, customer) => acc + customer.total_bills, 0)
      : 0;
  const total_points =
    customers.length > 0
      ? customers.reduce((acc, customer) => acc + customer.total_points, 0)
      : 0;

  const [CustomerName, setCustomerName] = useState("");
  const [customerNumber, setCustomerNumber] = useState("");
  const [error, setError] = useState("");
  const [ispopup, setIsPopup] = useState(false);
  async function handleSearch() {
    try {
      setIsLoading(true);
      setIsPopup(false);
      const res = await axios.get(
        `https://api.chrometextile.com/Customers?descending_order=false&customer_name=${CustomerName}&customer_number=${customerNumber}`,
        {
          headers: {
            Accept: "application/json",
            Authorization: `Bearer ${token}`,
          },
        },
      );
      console.log(res.data);
      setCustomers(res.data);
    } catch (err) {
      setError(err);
    } finally {
      setIsLoading(false);
    }
  }
  function handleCancel() {
    setCustomerNumber("");
    setCustomerName("");
    fetchBills();
  }
  async function fetchBills() {
    try {
      setIsLoading(true);

      const res = await axios.get(
        `https://api.chrometextile.com/Customers?descending_order=false`,
        {
          headers: {
            Accept: "application/json",
            Authorization: `Bearer ${token}`,
          },
        },
      );
      console.log(res.data);

      setCustomers(res.data);
    } catch (e) {
      setError(e);
    } finally {
      setIsLoading(false);
    }
  }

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

  useEffect(
    function () {
      if (!token) return; // ⛔ stop if token not ready

      fetchBills();
    },

    [],
  );

  return (
    <>
      <View style={styles.container}>
        <ImageBackground
          source={require("../images/background1.png")}
          style={styles.image}
        >
          <View style={styles.welcomeicon}></View>

          <View style={styles.transparentlayer}>
            <View style={[styles.dollarnum]}>
              <Image
                source={require("../images/dollar.png")}
                style={{
                  width: width >= 600 ? 35 : 25,
                  height: width >= 600 ? 35 : 25,
                  marginRight: 5,
                }}
              ></Image>
              <Text
                style={{ color: "white", fontSize: width >= 600 ? 24 : 16 }}
              >
                {total_bills}
              </Text>
            </View>
            <Image
              style={{ width: 2, height: width >= 600 ? 45 : 35 }}
              source={require("../icons/Bar.png")}
            ></Image>
            <View style={styles.dollarnum}>
              <Image
                style={{
                  width: width >= 600 ? 35 : 25,
                  height: width >= 600 ? 35 : 25,
                  marginRight: 5,
                }}
                source={require("../images/star.png")}
              ></Image>
              <Text
                style={{ color: "white", fontSize: width >= 600 ? 24 : 16 }}
              >
                {total_points}
              </Text>
            </View>
          </View>
        </ImageBackground>
        <View style={styles.main}>
          <View
            style={{
              width: "100%",
              alignItems: "flex-end",
            }}
          >
            <Pressable
              onPress={() => setIsPopup(true)}
              style={({ pressed }) => [
                styles.filterBtn,
                pressed && { opacity: 0.85 },
              ]}
            >
              <MaterialCommunityIcons
                name="filter-outline"
                size={20}
                color="#fff"
              />
              <Text style={styles.filterText}>الفلاتر</Text>
            </Pressable>
            {/* <Pressable
              style={styles.plusiconWrapper}
              onPress={() => {
                navigation.navigate("AddCustomerScreen");
              }}
            >
              <Image
                source={require("../images/plus-sign.png")}
                style={styles.plusicon}
              ></Image>
              <Text style={styles.plusbuttontext}>إضافة</Text>
            </Pressable> */}
          </View>
          {isLoading && (
            <View style={styles.loading}>
              <ActivityIndicator size="large" color="#4F46E5" />
            </View>
          )}
          <View
            style={{
              flex: 1,

              width: "100%",
              justifyContent: "center",
            }}
          >
            <FlatList
              data={customers}
              keyExtractor={(item) => item.account_number}
              renderItem={({ item }) => (
                // <View style={styles.box}>
                <Animated.View style={[styles.box, { opacity: fadeAnim }]}>
                  <View style={styles.numdate}>
                    <Text style={styles.date}>رقم الحساب: </Text>
                    <Text style={styles.invoice}>{item.account_number}</Text>
                  </View>
                  <View style={styles.numdate}>
                    <Text style={styles.date}>اسم الزبون:</Text>
                    <Text style={styles.invoice}>{item.name}</Text>
                  </View>
                  <View
                    style={{
                      flexDirection: "row",
                      gap: 20,
                      justifyContent: "flex-end",
                      marginHorizontal: 15,
                    }}
                  >
                    {/* <View
                      style={{
                        flexDirection: "row",
                        justifyContent: "flex-end",
                      }}
                    >
                      <Text style={styles.writting}>{item.total_weight}kg</Text>
                      <Text style={styles.writting}>الوزن:</Text>
                    </View>
                    <View style={{ flexDirection: "row" }}>
                      <Text style={styles.writting}>{item.type}</Text>
                      <Text style={styles.writting}>نوع الفاتورة: </Text>
                    </View> */}
                  </View>
                  <View
                    style={{
                      flexDirection: "row",
                      gap: 10,
                      margin: 10,
                      justifyContent: "space-between",
                    }}
                  >
                    <View style={{ flexDirection: "row", padding: 7 }}>
                      <Image
                        source={require("../images/noto_star.png")}
                        style={styles.customersicon}
                      ></Image>
                      <Text>{Math.round(item.total_bills)}</Text>
                    </View>
                    <View style={{ flexDirection: "row", padding: 7 }}>
                      <Image
                        source={require("../icons/dollar2.png")}
                        style={styles.customersicon}
                      ></Image>
                      <Text>{Math.round(item.total_points)}</Text>
                    </View>
                  </View>
                </Animated.View>
                // </View>
              )}
              contentContainerStyle={{
                width: "100%",
              }}
              ListEmptyComponent={
                <Text style={{ textAlign: "center", marginTop: 20 }}>
                  لا يوجد نتيجة مطابقة
                </Text>
              }
            ></FlatList>
          </View>
        </View>
        {ispopup &&<KeyboardAvoidingView
          style={{ flex: 1 }}
          behavior={Platform.OS === "ios" ? "padding" : "height"}
          keyboardVerticalOffset={Platform.OS === "ios" ? 60 : 20}
        >
          <Modal
            visible={ispopup}
            transparent
            animationType="fade"
            statusBarTranslucent
          >
            <Pressable
              style={styles.modalOverlay}
              onPress={() => setIsPopup(false)}
            >
              <View style={styles.modalCard}>
                <Pressable onPress={() => setIsPopup(false)}>
                  <MaterialIcons
                    name="close"
                    size={30}
                    color="balck"
                  ></MaterialIcons>
                </Pressable>
                <Text style={styles.modalTitle}> الفلاتر</Text>

                <Text style={styles.text}>اسم الزبون</Text>
                <TextInput
                  placeholder="اسم الزبون"
                  value={CustomerName}
                  onChangeText={(text) => setCustomerName(text)}
                  style={styles.input}
                  textAlign="right"
                />
                <Text style={styles.text}>رقم الحساب</Text>
                <TextInput
                  placeholder="رقم الحساب "
                  value={customerNumber}
                  onChangeText={(text) => setCustomerNumber(text)}
                  style={styles.input}
                  textAlign="right"
                />

                <View style={styles.modalButtons}>
                  <Pressable
                    style={styles.applyBtn}
                    onPress={() => {
                      handleSearch();
                    }}
                  >
                    <Text style={{ color: "white" }}>تطبيق</Text>
                  </Pressable>

                  <Pressable
                    style={styles.cancelBtn}
                    onPress={() => handleCancel()}
                  >
                    <Text>مسح</Text>
                  </Pressable>
                </View>
              </View>
            </Pressable>
          </Modal>
        </KeyboardAvoidingView>}
        {error && customers.length === 0 && (
          <NetworkError onRetry={fetchBills}></NetworkError>
        )}
      </View>
    </>
  );
}
export const createStyles = (width, height) =>
  StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: "white",
    },
    loading: {
      flex: 1,
      justifyContent: "center",
      alignItems: "center",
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
      justifyContent: "space-between",
      alignItems: "center",
      paddingTop: width >= 600 ? 30 : 0,
      marginVertical: width >= 600 ? 40 : 70,
      marginHorizontal: 40,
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
      width: "100%",
      backgroundColor: "white",
      borderRadius: 30,
      marginTop: -20,
      paddingVertical: 20,
      alignItems: "center",
    },
    box: {
      width: width >= 600 ? "45%" : "80%",
      height: 120,
      borderWidth: 1,
      alignSelf: "center",
      borderColor: "gray",
      backgroundColor: "white",
      marginTop: 10,
      borderRadius: 20,
      elevation: 10,
    },
    numdate: {
      marginTop: 10,
      flexDirection: "row-reverse",
    },
    invoice: {
      fontSize: 15,
      color: COLORS.Blue,
    },
    date: {
      fontSize: 15,
      marginHorizontal: 12,
      color: COLORS.BlueLight,
    },
    writting: {
      fontSize: 15,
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
    plusicon: {
      marginTop: 10,
      width: 40,
      height: 40,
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
    customersicon: {
      marginHorizontal: 10,
    },
    filterBtn: {
      flexDirection: "row",
      alignItems: "center",
      alignSelf: "center", // RTL position
      backgroundColor: "#350f95",
      paddingHorizontal: 16,
      paddingVertical: 10,
      borderRadius: 24,
      gap: 6,
    },

    filterText: {
      color: "#fff",
      fontSize: 15,
      fontWeight: "600",
    },

    modalOverlay: {
      flex: 1,
      backgroundColor: "rgba(0,0,0,0.4)",

      justifyContent: "center",
      alignItems: "center",
    },

    modalCard: {
      width: "90%",
      backgroundColor: "white",
      borderRadius: 15,
      padding: 20,
      elevation: 10,
    },

    modalTitle: {
      fontSize: 20,
      fontWeight: "bold",
      textAlign: "center",
      marginBottom: 15,
    },

    input: {
      borderWidth: 1,
      borderColor: "#ccc",
      borderRadius: 10,
      padding: 10,
      marginBottom: 10,
      fontSize: 16,
    },

    modalButtons: {
      flexDirection: "row",
      justifyContent: "space-between",
      marginTop: 10,
    },

    applyBtn: {
      backgroundColor: "#350f95",
      paddingVertical: 10,
      paddingHorizontal: 25,
      borderRadius: 10,
    },

    cancelBtn: {
      paddingVertical: 10,
      paddingHorizontal: 25,
    },

    text: {
      textAlign: "right",
      margin: 6,
    },
  });
