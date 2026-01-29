import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  Image,
  StyleSheet,
  SafeAreaView,
  ImageBackground,
  Pressable,
} from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { COLORS } from "../colors/Colors";
import { useWindowDimensions } from "react-native";
import { useNavigation } from "@react-navigation/native";
import * as ImagePicker from "expo-image-picker";

export default function AddPresentScreen() {
  const { width, height, scale, fontScale } = useWindowDimensions();
  const navigation = useNavigation();
  const styles = createStyles(width, height);

  // State variables for controlled inputs
  const [photo, setPhoto] = useState(null);

  const [giftName, setGiftName] = useState("");
  const [points, setPoints] = useState("");
  
  function submit() {}

  return (
    <ImageBackground
      source={require("../images/Background-Blue.jpg")}
      style={styles.backgroundimage}
    >
      <View style={styles.card}>
        <Text style={styles.title}>إضافة هدية</Text>
        <View style={styles.field}>
          <Text style={styles.label}>اسم الهدية</Text>
          <TextInput
            style={styles.input}
            placeholder=""
            placeholderTextColor="#bdbdbd"
            // Controlled input
            value={giftName}
            onChangeText={(text) => setGiftName(text)}
          />
        </View>
        <View style={styles.field}>
          <Text style={styles.label}>عدد النقاط</Text>
          <TextInput
            style={styles.input}
            placeholder=""
            placeholderTextColor="#bdbdbd"
            // Controlled input
            value={points}
            onChangeText={(text) => setPoints(text)}
            keyboardType="numeric"
          />
        </View>
        <View style={styles.imageRow}>
          <View style={styles.imageLabelRow}>
            <Pressable style={styles.smallRedButton}>
              <Text style={styles.smallRedButtonText}>مسح</Text>
            </Pressable>
            <Text style={styles.label}>صورة الهدية :</Text>
          </View>
          <View style={styles.circleWrapper}>
            <ImageBackground style={styles.imageCircle} source={{ uri: photo }}>
              <Pressable style={styles.previewBox} onPress={takePhoto}>
                <Text style={styles.previewText}>معاينة الصورة</Text>
              </Pressable>
            </ImageBackground>
          </View>
        </View>
        <View style={styles.buttonsRow}>
          <Pressable
            style={[styles.button, styles.cancelButton]}
            onPress={() => {
              navigation.navigate("PresentScreen");
            }}
          >
            <Text style={styles.cancelText}>إلغاء</Text>
          </Pressable>
          <LinearGradient
            colors={[COLORS.Blue, "#3d44be"]}
            style={[styles.button, styles.addButton]}
            start={{ x: 0, y: 1 }}
            end={{ x: 1, y: 0 }}
          >
            <Pressable
              onPress={() => {
                submit;
                navigation.navigate("PresentScreen");
              }}
            >
              <Text style={styles.addText}>+ إضافة</Text>
            </Pressable>
          </LinearGradient>
        </View>
      </View>
    </ImageBackground>
  );
}

export const createStyles = (width, height) =>
  StyleSheet.create({
    // ... (all your existing styles remain exactly the same)
    backgroundimage: {
      flex: 1,
      padding: width <= 360 ? 20 : 38,
      justifyContent: "center",
      alignItems: "center",
    },
    card: {
      width: width <= 360 ? 340 : width >= 600 ? 550 : 390,
      height: width <= 360 ? 500 : width >= 600 ? 780 : 560,
      backgroundColor: "#fff",
      borderRadius: 22,
      paddingVertical: 26,
      paddingHorizontal: 28,

      // subtle shadow (iOS) / elevation (Android)
      shadowColor: "#000",
      shadowOffset: { width: 0, height: 6 },
      shadowOpacity: 0.08,
      shadowRadius: 12,
      elevation: 8,
    },
    title: {
      fontSize: width >= 600 ? 36 : 26,
      fontWeight: "700",
      color: "#2f2f2f",
      alignSelf: "center",
      marginBottom: width <= 360 ? 0 : 10,
      // Arabic font feel
    },
    field: {
      marginBottom: width <= 360 ? 10 : 10,
    },
    label: {
      alignSelf: "flex-end",
      color: "#3b3b3b",
      marginBottom: 8,
      fontSize: width >= 600 ? 25 : 15,
      fontWeight: "bold",
    },
    input: {
      height: width >= 600 ? 60 : 48,
      borderWidth: 1,
      borderColor: "#e6e6e6",
      borderRadius: 10,
      paddingHorizontal: 14,
      backgroundColor: "#fff",
      textAlign: "right", // RTL text
      fontSize: 15,
    },
    imageRow: {
      marginTop: 6,
      marginBottom: width <= 360 ? 6 : 0,
    },
    imageLabelRow: {
      flexDirection: "row",
      justifyContent: "flex-end",
      alignItems: "center",
      gap: 8,
    },
    smallRedButton: {
      backgroundColor: "#fff",
      borderColor: "#ff6b6b",
      borderWidth: 1,
      paddingHorizontal: 10,
      paddingVertical: 6,
      borderRadius: 3,
    },
    smallRedButtonText: {
      color: "#ff4f4f",
      fontSize: width <= 360 ? 8 : 13,
      fontWeight: "600",
    },
    circleWrapper: {
      alignItems: "center",
    },
    imageCircle: {
      width: width <= 360 ? 140 : width >= 600 ? 250 : 170,
      height: width <= 360 ? 140 : width >= 600 ? 250 : 170,
      borderRadius: width <= 360 ? 70 : width >= 600 ? 125 : 85,
      backgroundColor: "#fafafa",
      borderWidth: 1,
      borderColor: "#f0f0f0",
      justifyContent: "center",
      alignItems: "center",
      overflow: "hidden", // 👈 REQUIRED
    },
    previewBox: {
      width: 120,
      height: 46,
      borderRadius: 8,
      borderWidth: 1,
      borderStyle: "dashed",
      borderColor: "#c9cfe6",
      justifyContent: "center",
      alignItems: "center",
      backgroundColor: "#fff",
    },
    previewText: {
      color: "#2c3a78",
      fontSize: 13,
      fontWeight: "600",
    },
    buttonsRow: {
      flexDirection: "row",
      justifyContent: "space-around",
      // keep buttons near bottom
    },
    button: {
      width: width >= 600 ? 120 : 80,
      height: width >= 600 ? 50 : 44,
      borderRadius: 8,
      justifyContent: "center",
      alignItems: "center",
    },
    cancelButton: {
      backgroundColor: "#f23d29ff",
    },
    addButton: {
      backgroundColor: "#312a88",
    },
    cancelText: {
      color: "#fff",
      fontWeight: "700",
      fontSize: width <= 360 ? 12 : width >= 600 ? 20 : 16,
    },
    addText: {
      color: "#fff",
      fontWeight: "700",
      fontSize: width <= 360 ? 12 : width >= 600 ? 20 : 16,
    },
  });
