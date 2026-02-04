import React, { useContext, useState } from "react";
import {
  View,
  Text,
  TextInput,
  Pressable,
  ImageBackground,
  KeyboardAvoidingView,
  Platform,
  StyleSheet,
  TouchableWithoutFeedback,
  Keyboard,
  ActivityIndicator,
} from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { COLORS } from "../colors/Colors";
import { useWindowDimensions } from "react-native";
import { AuthContext } from "../store/auth-context";
import Toast from "../components/Toast";
import axios from "axios";

export default function Login() {
  const { width } = useWindowDimensions();
  const { addToken } = useContext(AuthContext);

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [toest, setToest] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  async function handleLogin() {
    try {
      setIsLoading(true);
      const res = await axios.post("https://api.chrometextile.com/Auth/login", {
        email,
        password,
      });
      console.log(res.data.is_customer);
      addToken(res.data.token, res.data.expiration, res.data.is_customer);
    } catch (err) {
      setToest(true);
      setIsLoading(false);
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <ImageBackground
      source={require("../images/Background-Blue.jpg")}
      style={styles.backgroundimage}
    >
      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={Platform.OS === "ios" ? "padding" : "height"}
        keyboardVerticalOffset={Platform.OS === "ios" ? 60 : 20}
      >
        <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
          <View style={{ flex: 1, justifyContent: "center", paddingTop: 80 }}>
            <View style={styles.card}>
              <Text style={styles.title}>تسجيل الدخول</Text>

              <Text style={styles.label}>اسم المستخدم</Text>
              <TextInput
                style={styles.input}
                value={email}
                placeholder=""
                placeholderTextColor="#000000"
                onChangeText={setEmail}
              />

              <Text style={styles.label}>كلمة المرور</Text>
              <TextInput
                style={styles.input}
                value={password}
                placeholderTextColor="#000000"
                secureTextEntry
                onChangeText={setPassword}
              />

              <LinearGradient
                colors={[COLORS.Blue, "#3d44be"]}
                style={[styles.button, styles.addButton]}
                start={{ x: 0, y: 1 }}
                end={{ x: 1, y: 0 }}
              >
                <Pressable onPress={handleLogin}>
                  {isLoading ? (
                    <ActivityIndicator size="large" color="#eeeef1" />
                  ) : (
                    <Text style={styles.addText}>تسجيل الدخول</Text>
                  )}
                </Pressable>
              </LinearGradient>
            </View>
          </View>
        </TouchableWithoutFeedback>
      </KeyboardAvoidingView>

      {toest && (
        <Toast
          text="المعلومات المدخلة غير صحيحة"
          setToast={setToest}
          name="close"
        />
      )}
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  backgroundimage: { flex: 1 },
  card: {
    marginHorizontal: 20,
    padding: 20,
    backgroundColor: "#fff",
    borderRadius: 20,
    elevation: 5,
  },
  title: {
    fontSize: 24,
    fontWeight: "bold",
    textAlign: "center",
    marginBottom: 20,
  },
  label: { fontSize: 14, marginBottom: 5, textAlign: "right" },
  input: {
    height: 50,
    borderWidth: 1,
    borderColor: "#e6e6e6",
    borderRadius: 10,
    marginBottom: 15,
    color: "#000",
    backgroundColor: "#fff", // 🔑 REQUIRED on Android

    paddingHorizontal: 10,
  },
  button: {
    height: 50,
    borderRadius: 8,
    justifyContent: "center",
    alignItems: "center",
    marginTop: 10,
  },
  addButton: { backgroundColor: "#312a88" },
  addText: { color: "#fff", fontWeight: "bold", fontSize: 16 },
});
