import React, { useContext, useState } from "react";
import {
  View,
  Text,
  TextInput,
  StyleSheet,
  Image,
  Pressable,
  Platform,
  KeyboardAvoidingView,
} from "react-native";
import { COLORS } from "../colors/Colors";
import { KeyboardAwareScrollView } from "react-native-keyboard-aware-scroll-view";

import axios from "axios";
import { AuthContext } from "../store/auth-context";
import ErrorText from "../components/ErrorText";
import Toast from "../components/Toast";
export default function PrivacyScreen() {
  const { token, email } = useContext(AuthContext);
  const [password, setPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const [errPassword, setErrPassword] = useState("");
  const [success, setSuccess] = useState("");
  const [isVisible1, setIsVisible1] = useState(false);
  const [isVisible2, setIsVisible2] = useState(false);
  const [isVisible3, setIsVisible3] = useState(false);

  async function handleChangePassword() {
    // reset errors

    if (!password || !newPassword || !confirmPassword) return;
    if (newPassword !== confirmPassword) {
      setErrPassword("كلمتا السر غير متطابقتين");
      return;
    }
    try {
      const res = await axios.post(
        "https://api.chrometextile.com/Profile/change-password",
        {
          oldPassword: password,
          newPassword: newPassword,
          confirmPassword: confirmPassword,
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        },
      );

      if (res.status === 200) {
        setSuccess("تم تغيير كلمة السر بنجاح");
        setErrPassword("");
        setPassword("");
        setNewPassword("");
        setConfirmPassword("");
      }
    } catch (error) {
      setErrPassword("كلمة السر غير صحيحة");
      setSuccess("");
    } finally {
    }

    setTimeout(() => {
      setSuccess("");
      setErrPassword("");
    }, 60000);
  }
  return (
    <View style={styles.container}>
      <KeyboardAwareScrollView
        enableOnAndroid={true}
        extraScrollHeight={100}
        keyboardShouldPersistTaps="handled"
        contentContainerStyle={{ flexGrow: 1 }}
      >
        <Text style={styles.head}>تغيير كلمة المرور</Text>
        {success && (
          <Toast setToast={setSuccess} text="تم تعديل كلمة السر" name="check" />
        )}
        {errPassword && <ErrorText text={errPassword} />}
        {/* Current Password */}
        <View style={{ paddingTop: 30 }}>
          <View style={styles.block}>
            <Text style={styles.label}>كلمة المرور الحالية</Text>

            <View style={[styles.inputContainer]}>
              <TextInput
                style={styles.input}
                placeholder="ادخل كلمة المرور"
                placeholderTextColor="#999"
                textAlign="right"
                secureTextEntry={!isVisible1} // 🔑 toggle visibility
                onChangeText={setPassword}
                value={password}
              />
              <Pressable onPress={() => setIsVisible1((prev) => !prev)}>
                <Image
                  style={styles.icon}
                  source={
                    isVisible1
                      ? require("../images/Eye Visible.png")
                      : require("../images/Icon (1).png")
                  }
                />
              </Pressable>
            </View>
          </View>
          {/* New Password */}
          <View style={styles.block}>
            <Text style={styles.label}>كلمة المرور الجديدة</Text>
            <View style={[styles.inputContainer]}>
              <TextInput
                style={styles.input}
                placeholder="ادخل كلمة المرور"
                placeholderTextColor="#999"
                textAlign="right"
                secureTextEntry={!isVisible2} // 🔑 toggle visibility
                onChangeText={setNewPassword}
                value={newPassword}
              />
              <Pressable onPress={() => setIsVisible2((prev) => !prev)}>
                <Image
                  style={styles.icon}
                  source={
                    isVisible2
                      ? require("../images/Eye Visible.png")
                      : require("../images/Icon (1).png")
                  }
                />
              </Pressable>
            </View>
          </View>
          {/* Confirm Password */}
          <View style={styles.block}>
            <Text style={styles.label}>تأكيد كلمة المرور الجديدة</Text>
            <View style={[styles.inputContainer]}>
              <KeyboardAvoidingView
                behavior={Platform.OS === "ios" ? "padding" : "height"}
                style={{ flex: 1 }}
              >
                <TextInput
                  style={styles.input}
                  placeholder="ادخل كلمة المرور"
                  placeholderTextColor="#999"
                  textAlign="right"
                  secureTextEntry={!isVisible3} // 🔑 toggle visibility
                  onChangeText={setConfirmPassword}
                  value={confirmPassword}
                />
              </KeyboardAvoidingView>
              <Pressable onPress={() => setIsVisible3((prev) => !prev)}>
                <Image
                  style={styles.icon}
                  source={
                    isVisible3
                      ? require("../images/Eye Visible.png")
                      : require("../images/Icon (1).png")
                  }
                />
              </Pressable>
            </View>
          </View>
        </View>
        <Pressable onPress={handleChangePassword}>
          <View style={styles.button}>
            <Text style={styles.btntxt}>تغيير كلمة السر </Text>
          </View>
        </Pressable>
      </KeyboardAwareScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  head: {
    textAlign: "center",
    fontSize: 20,
    fontWeight: "bold",
    marginBottom: 20,
  },
  container: { flex: 1, padding: 20, backgroundColor: "white" },
  label: {
    fontSize: 14,
    fontWeight: "600",
    textAlign: "right",
    marginBottom: 5,
  },
  inputContainer: {
    flexDirection: "row-reverse",
    alignItems: "center",
    backgroundColor: COLORS.graysec,
    borderRadius: 10,
    paddingHorizontal: 10,
    height: 50,
  },
  input: { flex: 1, fontSize: 16 },
  icon: { width: 24, height: 24, marginLeft: 10 },
  block: { marginVertical: 10 },
  button: {
    height: 50,
    borderRadius: 25,
    backgroundColor: "#1E2268",
    justifyContent: "center",
    alignItems: "center",
    marginTop: 20,
  },
  btntxt: { color: "white", fontSize: 16, fontWeight: "bold" },
  error: { color: "red" },
  validation: {
    alignSelf: "center",
    borderWidth: 1,
    borderColor: "white",
    backgroundColor: "#afcca1",
    color: "green",
    fontWeight: "bold",
    padding: 10,
    color: "white",
    borderRadius: 10,
  },
});
