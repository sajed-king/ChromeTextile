import React, { useState, useRef } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Modal,
  FlatList,
  Animated,
  Dimensions,
  Platform,
} from "react-native";
import { Ionicons } from "@expo/vector-icons"; // or any other icon library

const GenderDropdown = ({ onSelect, initialValue = "" }) => {
  const [selectedValue, setSelectedValue] = useState(initialValue);
  const [isVisible, setIsVisible] = useState(false);
  const [dropdownPosition, setDropdownPosition] = useState({ x: 0, y: 0 });
  const buttonRef = useRef(null);
  const animatedValue = useRef(new Animated.Value(0)).current;

  const options = [
    { label: "ذكر", value: "male" },
    { label: "أنثى", value: "female" },
  ];

  const toggleDropdown = () => {
    if (buttonRef.current) {
      buttonRef.current.measureInWindow((x, y, width, height) => {
        setDropdownPosition({ x, y: y + height + 5, width });
      });
    }

    if (isVisible) {
      // Close animation
      Animated.timing(animatedValue, {
        toValue: 0,
        duration: 200,
        useNativeDriver: true,
      }).start(() => setIsVisible(false));
    } else {
      setIsVisible(true);
      // Open animation
      Animated.timing(animatedValue, {
        toValue: 1,
        duration: 200,
        useNativeDriver: true,
      }).start();
    }
  };

  const handleSelect = (item) => {
    setSelectedValue(item.label);
    setIsVisible(false);
    Animated.timing(animatedValue, {
      toValue: 0,
      duration: 200,
      useNativeDriver: true,
    }).start();
    if (onSelect) onSelect(item.value);
  };

  const rotateInterpolate = animatedValue.interpolate({
    inputRange: [0, 1],
    outputRange: ["0deg", "180deg"],
  });

  const opacityInterpolate = animatedValue.interpolate({
    inputRange: [0, 1],
    outputRange: [0, 1],
  });

  const translateYInterpolate = animatedValue.interpolate({
    inputRange: [0, 1],
    outputRange: [-10, 0],
  });

  return (
    <View style={styles.container}>
      <TouchableOpacity
        ref={buttonRef}
        style={styles.dropdownButton}
        onPress={toggleDropdown}
        activeOpacity={0.7}
      >
        {/* Selected value on the LEFT */}
        <Text
          style={[
            styles.selectedText,
            !selectedValue && styles.placeholderText,
          ]}
        >
          {selectedValue || "اختر الجنس"}
        </Text>

        {/* Arrow on the RIGHT */}
        <Animated.View style={{ transform: [{ rotate: rotateInterpolate }] }}>
          <Ionicons
            name="chevron-down"
            size={20}
            color="#666"
            style={styles.icon}
          />
        </Animated.View>
      </TouchableOpacity>

      <Modal
        visible={isVisible}
        transparent={true}
        animationType="none"
        onRequestClose={() => setIsVisible(false)}
      >
        <TouchableOpacity
          style={styles.modalOverlay}
          activeOpacity={1}
          onPress={() => setIsVisible(false)}
        >
          <Animated.View
            style={[
              styles.dropdownList,
              {
                opacity: opacityInterpolate,
                transform: [{ translateY: translateYInterpolate }],
                right:
                  Dimensions.get("window").width -
                  dropdownPosition.x -
                  dropdownPosition.width,
                top: dropdownPosition.y,
                width: dropdownPosition.width,
              },
            ]}
          >
            <FlatList
              data={options}
              keyExtractor={(item) => item.value}
              renderItem={({ item }) => (
                <TouchableOpacity
                  style={[
                    styles.optionItem,
                    selectedValue === item.label && styles.selectedOption,
                  ]}
                  onPress={() => handleSelect(item)}
                >
                  <Text
                    style={[
                      styles.optionText,
                      selectedValue === item.label && styles.selectedOptionText,
                    ]}
                  >
                    {item.label}
                  </Text>

                  {selectedValue === item.label && (
                    <Ionicons
                      name="checkmark"
                      size={18}
                      color="#007AFF"
                      style={styles.checkIcon}
                    />
                  )}
                </TouchableOpacity>
              )}
              scrollEnabled={false}
            />
          </Animated.View>
        </TouchableOpacity>
      </Modal>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    width: "100%",
  },
  dropdownButton: {
    flexDirection: "row-reverse", // This makes RTL layout
    justifyContent: "space-between",
    alignItems: "center",
    backgroundColor: "#FFFFFF",
    borderWidth: 1,
    borderColor: "#DDD",
    borderRadius: 8,
    paddingHorizontal: 16,
    paddingVertical: Platform.OS === "ios" ? 14 : 10,
    minHeight: 50,
  },
  selectedText: {
    fontSize: 16,
    color: "#000",
    flex: 1,
    textAlign: "right", // Arabic text alignment
  },
  placeholderText: {
    color: "#999",
  },
  icon: {
    marginLeft: 8,
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: "rgba(0, 0, 0, 0.3)",
  },
  dropdownList: {
    position: "absolute",
    backgroundColor: "#FFFFFF",
    borderRadius: 8,
    borderWidth: 1,
    borderColor: "#DDD",
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5,
    maxHeight: 150,
  },
  optionItem: {
    flexDirection: "row-reverse", // RTL layout for options
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: "#F0F0F0",
  },
  selectedOption: {
    backgroundColor: "#F5F5F5",
  },
  optionText: {
    fontSize: 16,
    color: "#333",
    textAlign: "right", // Arabic text alignment
  },
  selectedOptionText: {
    color: "#007AFF",
    fontWeight: "600",
  },
  checkIcon: {
    marginRight: 8,
  },
});

export default GenderDropdown;
