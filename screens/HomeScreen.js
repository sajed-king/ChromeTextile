import {
  ActivityIndicator,
  Button,
  FlatList,
  KeyboardAvoidingView,
  Modal,
  Platform,
  Pressable,
  TextInput,
} from "react-native";
import { Animated } from "react-native";
import { useCallback, useRef, useState, useEffect, useContext } from "react";
import { Image, ImageBackground, StyleSheet, Text, View } from "react-native";

import { useWindowDimensions } from "react-native";
import { format } from "date-fns";

import { COLORS } from "../colors/Colors";
import { useFocusEffect, useNavigation } from "@react-navigation/native";
import { BillsContext } from "../store/bills-context";
import { AuthContext } from "../store/auth-context";
import axios from "axios";
import { MaterialCommunityIcons, MaterialIcons } from "@expo/vector-icons";
import DateComponent1 from "../components/DateComponent1";
import FancyDropdown from "../components/FancyDropdown";
import NetworkError from "../components/NetworkError";
import { TouchableOpacity } from "react-native";

export default function HomeScreen() {
  const navigation = useNavigation();
  const [isLoading, setIsLoading] = useState(false);
  const [bills, setBills] = useState([]);
  const [total, setTotal] = useState(0);
  const [totalPoints, setTotalPoints] = useState(0);
  const [page, setPage] = useState(1); // current page
  const { token } = useContext(AuthContext);
  const { width } = useWindowDimensions();
  const [CustomerName, setCustomerName] = useState("");
  const [fromdate, setFromDate] = useState(null);
  const [todate, setToDate] = useState(null);
  const [billType, setBillType] = useState(null);
  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize] = useState(5);
  const [ispopup, setIsPopup] = useState(false);
  const [error, setError] = useState("");
  const [resetFilters, setResetFilters] = useState(false);

  const [totalPages, setTotalPages] = useState(1);
  const flatListRef = useRef(null);

  const getCurrentPageData = () => {
    const startIndex = (currentPage - 1) * pageSize;
    const endIndex = startIndex + pageSize;
    return bills.slice(startIndex, endIndex);
  };

  const currentData = getCurrentPageData();

  async function handleSearch(resetPage = false) {
    if (isLoading) return; // prevent duplicate calls

    const pageToUse = resetPage ? 1 : currentPage;

    setIsLoading(true);
    if (resetPage) {
      setCurrentPage(1);
    }

    const formattedFromDate = fromdate ? format(fromdate, "yyyy-MM-dd") : "";
    const formattedToDate = todate ? format(todate, "yyyy-MM-dd") : "";

    try {
      const res = await axios.get(
        `https://api.chrometextile.com/api/Bills?from_date=${formattedFromDate ? formattedFromDate : "0001-01-01"}&to_date=${formattedToDate ? formattedToDate : "0001-01-01"}&pageNumber=${pageToUse}&pageSize=1000000&customer_name=${CustomerName ? CustomerName : ""}&bill_type=${billType ? billType : ""}`,
        {
          headers: {
            Accept: "application/json",
            Authorization: `Bearer ${token}`,
          },
        },
      );
      const newBills = res.data.bills;

      setBills(newBills);
      setTotal(res.data.total);
      setTotalPoints(res.data.total_points);

      const pages = Math.ceil(newBills.length / pageSize);
      setTotalPages(pages);
    } catch (err) {
      console.log(err);
      setError(err);
    } finally {
      setIsLoading(false);
    }
  }

  const goToPreviousPage = () => {
    if (currentPage > 1) {
      setCurrentPage(currentPage - 1);
    }
  };
  const goToNextPage = () => {
    if (currentPage < totalPages) {
      setCurrentPage((currentPage) => currentPage + 1);
    }
  };

  function handleCancel() {
    setToDate(null);
    setFromDate(null);
    setCustomerName("");
    setBillType(null);
  }

  const styles = createStyles(width);
  const fadeAnim = useRef(new Animated.Value(0)).current;

  useFocusEffect(
    useCallback(() => {
      fadeAnim.setValue(0);
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 800,
        useNativeDriver: true,
      }).start();
    }, []),
  );
  useEffect(() => {
    flatListRef.current?.scrollToOffset({
      offset: 0,
      animated: true,
    });
  }, [currentPage]);

  useEffect(() => {
    if (!token) return;
    if (resetFilters || bills.length === 0) {
      handleSearch(true);
      setResetFilters(false);
    }
  }, [token, fromdate, todate, CustomerName, billType]);

  return (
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
            />
            <Text style={{ color: "white", fontSize: width >= 600 ? 24 : 16 }}>
              {total}
            </Text>
          </View>
          <Image
            style={{ width: 2, height: width >= 600 ? 45 : 35 }}
            source={require("../icons/Bar.png")}
          />
          <View style={styles.dollarnum}>
            <Image
              style={{
                width: width >= 600 ? 35 : 25,
                height: width >= 600 ? 35 : 25,
                marginRight: 5,
              }}
              source={require("../images/star.png")}
            />
            <Text style={{ color: "white", fontSize: width >= 600 ? 24 : 16 }}>
              {totalPoints}
            </Text>
          </View>
        </View>
      </ImageBackground>

      <View style={styles.main}>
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

        {isLoading && bills.length === 0 && (
          <View style={styles.loading}>
            <ActivityIndicator size="large" color="#4F46E5" />
          </View>
        )}

        <View style={{ flex: 1, width: "100%", justifyContent: "center" }}>
          <FlatList
            data={currentData}
            ref={flatListRef}
            keyExtractor={(item) => item.bill_id.toString()}
            // onEndReached={() => {
            //   if (hasMore && !isLoading) {
            //     const nextPage = page + 1;
            //     setPage(nextPage);
            //     handleSearch(nextPage);
            //   }
            // }}
            renderItem={({ item }) => (
              <Pressable
                onPress={() => {
                  navigation.navigate("Details", { id: item.bill_id });
                }}
              >
                <Animated.View style={[styles.box, { opacity: fadeAnim }]}>
                  <View style={styles.numdate}>
                    <Text style={styles.invoice}>{item.number}</Text>
                    <Text style={styles.date}>{item.date}</Text>
                  </View>
                  <View
                    style={{
                      flexDirection: "row",
                      gap: 10,
                      justifyContent: "flex-end",
                      marginHorizontal: 15,
                    }}
                  >
                    <View style={{ flexDirection: "row" }}>
                      <Text style={styles.writting}>{item.customer_name}</Text>
                      <Text style={styles.writting}>اسم الزبون:</Text>
                    </View>
                    <View style={{ flexDirection: "row" }}>
                      <Text style={styles.writting}>{item.type}</Text>
                      <Text style={styles.writting}>نوع الفاتورة: </Text>
                    </View>
                  </View>
                  <View style={{ flexDirection: "row", gap: 10, margin: 10 }}>
                    <View style={{ flexDirection: "row" }}>
                      <Image source={require("../images/noto_star.png")} />
                      <Text>{Math.round(item.total_bills)}</Text>
                    </View>
                    <View style={{ flexDirection: "row" }}>
                      <Image source={require("../icons/dollar2.png")} />
                      <Text>{Math.round(item.total_points)}</Text>
                    </View>
                    <View
                      style={{
                        flexDirection: "row",
                        justifyContent: "flex-end",
                        alignItems: "center",
                      }}
                    >
                      <MaterialCommunityIcons
                        name="weight-kilogram"
                        size={24}
                        color="#000"
                      />
                      <Text style={styles.writting}>{item.total_weight}kg</Text>
                    </View>
                  </View>
                </Animated.View>
              </Pressable>
            )}
            contentContainerStyle={{ width: "100%" }}
            ListFooterComponent={
              <View style={styles.pagination}>
                <Pressable
                  onPress={goToPreviousPage}
                  disabled={currentPage === 1}
                  style={({ pressed }) => [
                    styles.pageBtn,
                    currentPage === 1 && styles.pageBtnDisabled,
                    pressed && styles.pageBtnPressed,
                  ]}
                >
                  <Text style={styles.pageBtnText}>السابق</Text>
                </Pressable>

                <View style={styles.pageIndicator}>
                  <Text style={styles.pageIndicatorText}>
                    {currentPage} / {totalPages}
                  </Text>
                </View>

                <Pressable
                  onPress={goToNextPage}
                  disabled={currentPage === totalPages}
                  style={({ pressed }) => [
                    styles.pageBtn,
                    currentPage === totalPages && styles.pageBtnDisabled,
                    pressed && styles.pageBtnPressed,
                  ]}
                >
                  <Text style={styles.pageBtnText}>التالي</Text>
                </Pressable>
              </View>
            }
            ListEmptyComponent={
              <Text style={{ textAlign: "center", marginTop: 20 }}>
                لا يوجد نتيجة مطابقة
              </Text>
            }
          />
        </View>
      </View>

      {ispopup && (
        <KeyboardAvoidingView
          style={{ flex: 1 }}
          behavior={Platform.OS === "ios" ? "padding" : "height"}
          keyboardVerticalOffset={Platform.OS === "ios" ? 60 : 50}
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
                  <MaterialIcons name="close" size={30} color="black" />
                </Pressable>
                <Text style={styles.modalTitle}> الفلاتر</Text>

                <DateComponent1
                  text="من تاريخ"
                  date={fromdate}
                  setDate={setFromDate}
                />
                <DateComponent1
                  text="إلى تاريخ"
                  date={todate}
                  setDate={setToDate}
                />

                <Text style={styles.text}>اسم الزبون</Text>
                <TextInput
                  placeholder="اسم الزبون"
                  value={CustomerName}
                  onChangeText={(text) => {
                    setCustomerName(text);
                  }}
                  style={styles.input}
                  textAlign="right"
                />

                <Text style={styles.text}>نوع الفاتورة</Text>
                <FancyDropdown value={billType} setValue={setBillType} />

                <View style={styles.modalButtons}>
                  <Pressable
                    style={styles.applyBtn}
                    onPress={() => {
                      handleSearch(true);
                    }}
                  >
                    <Text style={{ color: "white" }}>تطبيق</Text>
                  </Pressable>

                  <Pressable
                    style={styles.cancelBtn}
                    onPress={() => {
                      handleCancel();
                      setResetFilters(true);
                    }}
                  >
                    <Text>مسح</Text>
                  </Pressable>
                </View>
              </View>
            </Pressable>
          </Modal>
        </KeyboardAvoidingView>
      )}

      {error && bills.length === 0 && <NetworkError onRetry={handleSearch} />}
    </View>
  );
}

export const createStyles = (width) =>
  StyleSheet.create({
    container: { flex: 1, backgroundColor: "white" },
    loading: { flex: 1, justifyContent: "center", alignItems: "center" },
    image: {
      width: "100%",
      height: width >= 600 ? 280 : 250,
      justifyContent: "space-between",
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
      height: width >= 600 ? 100 : 70,
      backgroundColor: "rgba(224, 221, 221, 0.3)",
      borderTopRightRadius: 20,
      borderTopLeftRadius: 20,
      flexDirection: "row",
      alignItems: "center",
      justifyContent: "center",
    },
    dollarnum: { flexDirection: "row", marginHorizontal: 60, padding: 10 },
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
      width: width >= 600 ? "45%" : "90%",
      height: 160,
      borderWidth: 1,
      alignSelf: "center",
      borderColor: COLORS.BlueLight,
      backgroundColor: "white",
      marginTop: 10,
      borderRadius: 20,
      elevation: 10,
    },
    numdate: { textAlign: "right", marginHorizontal: 15, margin: 10 },
    invoice: { textAlign: "right", fontSize: 25, color: COLORS.Blue },
    date: {
      textAlign: "right",
      fontSize: 15,
      marginHorizontal: 12,
      color: COLORS.BlueLight,
    },
    writting: { fontSize: 15 },
    filterBtn: {
      flexDirection: "row",
      alignItems: "center",
      alignSelf: "center",
      backgroundColor: "#350f95",
      paddingHorizontal: 16,
      paddingVertical: 10,
      borderRadius: 24,
      gap: 6,
    },
    filterText: { color: "#fff", fontSize: 15, fontWeight: "600" },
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
    cancelBtn: { paddingVertical: 10, paddingHorizontal: 25 },
    text: { textAlign: "right", margin: 6 },
    pagination: {
      flexDirection: "row",
      alignItems: "center",
      justifyContent: "center",
      marginVertical: 20,
      gap: 10,
    },

    pageBtn: {
      flexDirection: "row",
      alignItems: "center",
      gap: 6,
      backgroundColor: "#350f95",
      paddingVertical: 10,
      paddingHorizontal: 16,
      borderRadius: 14,
      elevation: 3,
    },

    pageBtnText: {
      color: "#fff",
      fontSize: 15,
      fontWeight: "600",
    },

    pageBtnPressed: {
      opacity: 0.85,
      transform: [{ scale: 0.97 }],
    },

    pageBtnDisabled: {
      backgroundColor: "#bbb",
    },

    pageIndicator: {
      backgroundColor: "#f3f3f3",
      paddingVertical: 8,
      paddingHorizontal: 14,
      borderRadius: 12,
    },

    pageIndicatorText: {
      fontSize: 14,
      fontWeight: "600",
      color: "#333",
    },
  });
