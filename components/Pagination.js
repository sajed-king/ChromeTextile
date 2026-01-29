import React from "react";
import { View, Text, Pressable, StyleSheet } from "react-native";
import { COLORS } from "../colors/Colors";

export default function Pagination({
  currentPage,
  totalPages,
  onNext,
  onPrev,
}) {
  return (
    <View style={styles.container}>
      {/* Previous */}
      <Pressable
        onPress={onPrev}
        disabled={currentPage === 1}
        style={({ pressed }) => [
          styles.button,
          styles.prevButton,
          currentPage === 1 && styles.disabled,
          pressed && { opacity: 0.85 },
        ]}
      >
        <Text style={styles.prevText}>السابق</Text>
      </Pressable>

      {/* Page Indicator */}
      <Text style={styles.pageText}>
        {currentPage} / {totalPages}
      </Text>

      {/* Next */}
      <Pressable
        onPress={onNext}
        disabled={currentPage === totalPages}
        style={({ pressed }) => [
          styles.button,
          styles.nextButton,
          currentPage === totalPages && styles.disabled,
          pressed && { opacity: 0.85 },
        ]}
      >
        <Text style={styles.nextText}>التالي</Text>
      </Pressable>
    </View>
  );
}
const styles = StyleSheet.create({
  container: {
    flexDirection: "row", // RTL layout
    alignItems: "center",
    justifyContent: "space-around",
    paddingHorizontal: 16,
    marginVertical: 20,
  },

  button: {
    paddingVertical: 6,
    paddingHorizontal: 12,
    borderRadius: 10,
  },

  nextButton: {
    backgroundColor: "#3d28c1", // bold blue
  },

  prevButton: {
    backgroundColor: "#E5E7EB", // light gray
  },

  nextText: {
    color: "white",
    fontWeight: "bold",
    fontSize: 16,
  },

  prevText: {
    color: "#111827",
    fontWeight: "600",
    fontSize: 16,
  },

  pageText: {
    fontSize: 12,
    color: "#6B7280",
  },

  disabled: {
    opacity: 0.5,
  },
});
