import React from "react";
import { View, Text, StyleSheet, Animated } from "react-native";
import MaterialIcons from "react-native-vector-icons/MaterialIcons";

const Toast = ({ setToast, text, name }) => {
  const bottom = React.useRef(new Animated.Value(-80)).current;
  const opacity = React.useRef(new Animated.Value(1)).current;

  function animate() {
    Animated.timing(bottom, {
      toValue: 40,
      duration: 1000,
      useNativeDriver: false,
    }).start(() => {
      Animated.timing(opacity, {
        toValue: 0,
        duration: 700,
        useNativeDriver: false,
      }).start(() => {
        setToast(false);
      });
    });
  }

  React.useEffect(() => {
    animate();
  }, []);

  return (
    <Animated.View style={[styles.container, { bottom, opacity }]}>
      <Text style={{ fontSize: 25, color: "white" }}>
        <MaterialIcons
          name={name}
          size={30}
          color={name === "check" ? "green" : "#f23c00"}
        />
      </Text>
      <View style={{ marginLeft: 12 }}>
        <Text style={{ color: "black", fontWeight: "bold", fontSize: 15 }}>
          {text}
        </Text>
        {/* <Text style={{ color: "black", fontSize: 15 }}>
          Toast launched successfully
        </Text> */}
      </View>
    </Animated.View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    paddingHorizontal: 20,
    paddingVertical: 10,
    backgroundColor: "#ffffff",
    position: "absolute",
    alignSelf: "center",
    borderRadius: 10,
    borderColor: "#314086",
    borderWidth: 2,
    alignItems: "flex-end",
  },
});

export default Toast;
