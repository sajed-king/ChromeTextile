import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from "react-native-responsive-screen";
import {
  ActivityIndicator,
  Image,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  useWindowDimensions,
  View,
} from "react-native";
import { COLORS } from "../colors/Colors";
import { LinearGradient } from "expo-linear-gradient";
import * as ImagePicker from "expo-image-picker";

import DropDownPicker from "react-native-dropdown-picker";
import { useContext, useEffect, useRef, useState } from "react";
import axios from "axios";
import { AuthContext } from "../store/auth-context";
import ProfilePhoto from "../components/ProfilePhoto";
import { Alert, Linking } from "react-native";
import Toast from "../components/Toast";

export default function AccountInfoScreen() {
  const { width, height, scale, fontScale } = useWindowDimensions();
  const { token } = useContext(AuthContext);
  const styles = createStyles(width, height);
  const [localImage, setLocalImage] = useState(null);
  const [username, setUserName] = useState("");
  const [open, setOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [toast, setToast] = useState(false);
  const [error, setError] = useState("");
  const [isLoadingButton, setIsLoadingButton] = useState(false);
  // const scrollRef = useRef(null);

  // const [items, setItems] = useState([
  //   { label: "ذكر", value: "male" },
  //   { label: "أنثى", value: "female" },
  // ]);
  function handleEdit() {
    setIsLoadingButton(true);
    const formData = new FormData();
    formData.append("username", username);

    if (localImage) {
      formData.append("profilePicture", {
        uri: localImage,
        name: "profile.jpg",
        type: "image/jpeg",
      });
    }

    axios
      .put("https://api.chrometextile.com/Profile", formData, {
        headers: {
          "Content-Type": "multipart/form-data",
          Authorization: `Bearer ${token}`,
        },
      })
      .then((response) => {
        console.log("Success:", response.data);

        setToast(true);
      })
      .catch((error) => {
        setError("لم يتم إدخال الصورة");
        console.error("Error:", error);
      })
      .finally(() => {
        setIsLoadingButton(false);
      });
  }

  async function pickImageFromGallery() {
    // Request gallery permission
    const { status } = await ImagePicker.requestMediaLibraryPermissionsAsync();

    if (status !== "granted") {
      alert("Gallery permission is required");
      return;
    }

    // Open gallery
    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images, // images only
      allowsEditing: true,
      quality: 0.7,
    });

    if (!result.canceled) {
      setLocalImage(result.assets[0].uri);
    }
  }

  useEffect(
    function () {
      async function fetchProfile() {
        try {
          setIsLoading(true);
          const res = await axios.get("https://api.chrometextile.com/Profile", {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          });

          console.log(res.data);
          setUserName(res.data.userName);
          setLocalImage(
            `https://chrometextile.com/uploads/profiles/${res.data.profilePicture}`,
          );
          setIsLoading(false);
        } catch (e) {
          console.error(e);
        }
      }
      fetchProfile();
    },

    [],
  );
  if (isLoading) {
    return (
      <View style={styles.loading}>
        <ActivityIndicator size="large" color="#4F46E5" />
      </View>
    );
  }

  return (
    <ScrollView
      style={styles.container}
      keyboardShouldPersistTaps="handled"
      contentContainerStyle={{
        padding: 10,
        paddingBottom: 100, // ✅ REQUIRED
      }}
    >
      <View style={styles.sec1}>
        <Text style={styles.account}>تعديل الملف الشخصي</Text>

        <Text style={styles.name}>
          اسم المستخدم<Text style={styles.required}>*</Text>
        </Text>
        <TextInput
          style={styles.nameField}
          value={username}
          onChangeText={(text) => setUserName(text)}
          placeholder=""
          textAlign="right"
          readOnly
        />

        <ProfilePhoto
          photoUri={localImage}
          takePhoto={pickImageFromGallery}
          setLocalImage={setLocalImage}
        />

        <LinearGradient
          colors={[COLORS.Blue, "#3d44be"]}
          style={styles.button}
          start={{ x: 0, y: 1 }}
          end={{ x: 1, y: 0 }}
        >
          <Pressable
            style={styles.button}
            onPress={() => {
              handleEdit();
            }}
          >
            {isLoadingButton ? (
              <ActivityIndicator />
            ) : (
              <Text style={styles.addText}>تعديل</Text>
            )}
          </Pressable>
        </LinearGradient>
      </View>

      {/* <View>
        <Text style={(styles.personalinfo, styles.account)}>معلومات شخصية</Text>
        <View>
          <Text style={styles.name}>تاريخ الميلاد</Text>
          <TextInput style={styles.nameField}></TextInput>
        </View>

        <View>
          <Text style={styles.name}>
            رقم الهاتف <Text style={styles.required}>*</Text>
          </Text>
          <TextInput
            style={styles.nameField}
            value={form.phone}
            onChangeText={(text) => updateForm("phone", text)}
          ></TextInput>
        </View>
        <View>
          <Text style={styles.name}>الإيميل</Text>
          <TextInput
            style={styles.nameField}
            value={form.email}
            onChangeText={(text) => updateForm("email", text)}
          ></TextInput>
        </View>

        <DropDownPicker
          open={open}
          value={form.gender}
          items={items}
          setOpen={setOpen}
          setValue={(callback) => updateForm("gender", callback(form.gender))}
          setItems={setItems}
          placeholder="اختر الجنس"
          dropDownDirection="BOTTOM"
          listMode="SCROLLVIEW"
          style={{
            backgroundColor: "#eee",
            width: width <= 360 ? 320 : 360,

            borderWidth: 0,
            flexDirection: "row-reverse",
            marginTop: 20,
            alignSelf: "center",
          }}
          placeholderStyle={{
            textAlign: "right",
          }}
          labelStyle={{ textAlign: "left", color: "black", borderWidth: 0 }}
          arrowIconStyle={{ marginRight: "auto" }}
          dropDownContainerStyle={{
            borderWidth: 0,
            marginTop: 30,
            backgroundColor: "white",
            height: hp(10),
            width: wp(80),
            alignSelf: "center",
          }}
        />
      </View> */}

      {toast && (
        <Toast text="تم التعديل بنجاح" setToast={setToast} name="check" />
      )}
    </ScrollView>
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

    name: {
      textAlign: "right",
      fontWeight: "bold",
      fontSize: width >= 600 ? 25 : 15,
      margin: 10,

      marginRight: width >= 600 ? 60 : 10,
      color: "black",
    },
    nameField: {
      width: width <= 360 ? 320 : width >= 600 ? 500 : 360,
      alignSelf: "center",
      height: width >= 600 ? 70 : 50,
      borderRadius: 10,
      backgroundColor: COLORS.graysec,
      padding: 10,
      fontSize: width >= 600 ? 25 : 15,
      fontWeight: "bold",
      textAlign: "right",
      marginHorizontal: 20,
    },
    image: {
      borderRadius: width >= 600 ? 45 : 35,
      width: width >= 600 ? 90 : 70,
      height: width >= 600 ? 90 : 70,
    },
    imgname: {
      flexDirection: "row-reverse",
      justifyContent: width >= 600 ? "center" : "flex-start",
      marginRight: width >= 600 ? 30 : 10,
    },
    required: {
      color: "red",
    },
    account: {
      textAlign: "right",
      marginRight: width >= 600 ? 60 : 0,
      marginTop: 15,
      fontSize: 30,
      fontWeight: "bold",
      alignSelf: "center",
      fontSize: width >= 600 ? 25 : 15,
    },
    line: {
      width: 400,
      height: 2,
      backgroundColor: COLORS.graysec,
      marginTop: 5,
    },
    personalinfo: {
      textAlign: "right",
      marginTop: 20,

      color: "gray",
    },
    dropdown: {
      height: 30,
      width: 400,
      marginHorizontal: 5,
      backgroundColor: COLORS.graysec,
    },
    addText: {
      color: "#fff",
      fontWeight: "700",
      fontSize: width <= 360 ? 12 : width >= 600 ? 20 : 22,
    },
    button: {
      width: width >= 600 ? 100 : 90,
      height: width >= 600 ? 40 : 44,
      borderRadius: 8,
      justifyContent: "center",
      alignItems: "center",
      alignSelf: "center",
      margin: 10,
    },
  });
