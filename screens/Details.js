import axios from "axios";
import { useCallback, useContext, useEffect, useRef, useState } from "react";
import {
  FlatList,
  StyleSheet,
  Text,
  useWindowDimensions,
  View,
} from "react-native";
import { Animated } from "react-native";
import { COLORS } from "../colors/Colors";
import { AuthContext } from "../store/auth-context";
import { useFocusEffect } from "@react-navigation/native";
import StatCard from "../components/StateCard";
import GoBack from "../components/GoBack";
function Details({ route }) {
  const { token } = useContext(AuthContext);

  const { width, height, scale, fontScale } = useWindowDimensions();
  const [lines, setLines] = useState([]);
  const { id } = route.params;
  const styles = createStyles(width, height);
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const [valuesicon, setValuesIcon] = useState([]);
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
  useEffect(function () {
    console.log(id);
    async function fetchDetails() {
      const res = await axios.get(
        `https://api.chrometextile.com/api/Bills/${id}`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        },
      );
      setValuesIcon(res.data);
      console.log(res.data);
      setLines(res.data.lines);
    }

    fetchDetails();
  }, []);

  return (
    <View style={styles.bigclass}>
      <GoBack></GoBack>
      <View style={styles.container}>
        <StatCard
          icon="sigma"
          iconColor="#0f766e"
          bgColor="#15d5ab"
          label="إجمالي الكمية"
          value={valuesicon.totalQuantity}
        />

        <StatCard
          icon="weight"
          iconColor="#7c3aed"
          bgColor="#cdc3fd"
          label="إجمالي الوزن"
          value={valuesicon.totalWeight}
        />

        <StatCard
          icon="currency-usd"
          iconColor="#047857"
          bgColor="#7fe0ae"
          label="إجمالي الفاتورة"
          value={valuesicon.totalPrice}
        />

        <StatCard
          icon="star"
          iconColor="#b45309"
          bgColor="#ffcc00"
          label="إجمالي النقاط"
          value={valuesicon.totalPoints}
        />
      </View>

      <FlatList
        data={lines}
        keyExtractor={(item) => item.id}
        renderItem={({ item, index }) => (
          <Animated.View style={[styles.box, { opacity: fadeAnim }]}>
            <View style={styles.indexBadge}>
              <Text style={styles.indexText}>{index + 1}</Text>
            </View>

            <View style={styles.numdate}>
              <Text style={styles.date}>{item.item}</Text>
              <Text style={styles.invoice}>اسم البضاعة:</Text>
            </View>
            <View style={styles.carddata}>
              <View
                style={{
                  flexDirection: "row",
                  justifyContent: "space-around",
                }}
              >
                <View
                  style={{
                    flexDirection: "row",
                    justifyContent: "center",
                    textAlign: "center",
                  }}
                >
                  <Text style={styles.writting}>{item.quantity}</Text>
                  <Text style={styles.writting}>الكمية:</Text>
                </View>
                <View style={{ flexDirection: "row" }}>
                  <Text style={styles.writting}>{item.dye_number}</Text>
                  <Text style={styles.writting}>رقم الصبغة: </Text>
                </View>
              </View>
              <View
                style={{
                  flexDirection: "row",
                  gap: 10,
                  marginVertical: 10,
                  justifyContent: "space-around",
                  marginHorizontal: 15,
                }}
              >
                <View style={{ flexDirection: "row" }}>
                  <Text style={styles.writting}>{item.weight}</Text>
                  <Text style={styles.writting}>الوزن: </Text>
                </View>

                <View style={{ flexDirection: "row" }}>
                  <Text style={styles.writting}>{item.price}</Text>
                  <Text style={styles.writting}>سعر الكيلو: </Text>
                </View>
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
  );
}

export default Details;
const createStyles = (width, height) =>
  StyleSheet.create({
    bigclass: {
      padding: 20,
      paddingTop: 50,
      backgroundColor: "white",
      flex: 1,
    },
    box: {
      padding: 20,
      width: width >= 600 ? "45%" : "90%",
      height: 160,
      borderWidth: 2,
      alignSelf: "center",
      borderColor: COLORS.BlueLight,
      backgroundColor: "white",
      marginTop: 10,
      borderRadius: 20,
      elevation: 10,
    },
    numdate: {
      flexDirection: "row",
      marginHorizontal: 15,
      margin: 10,
      justifyContent: "center",
    },
    invoice: {
      textAlign: "right",
      fontSize: 20,
      color: COLORS.Blue,
    },
    date: {
      textAlign: "right",
      fontSize: 20,
      marginHorizontal: 6,
      color: COLORS.Blue,
    },
    writting: {
      fontSize: 15,
    },
    carddata: {
      width: "100%",
    },

    container: {
      flexDirection: "row",
      flexWrap: "wrap",
      justifyContent: "space-between",
      paddingHorizontal: 12,
      marginTop: 10,
    },
    indexBadge: {
      position: "absolute",
      top: 10,
      right: 10, // RTL-friendly
      width: 28,
      height: 28,
      borderRadius: 14,
      backgroundColor: COLORS.Blue,
      justifyContent: "center",
      alignItems: "center",
      elevation: 4,
    },

    indexText: {
      color: "white",
      fontSize: 14,
      fontWeight: "bold",
    },
  });
