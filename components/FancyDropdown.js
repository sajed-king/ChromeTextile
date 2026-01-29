import React, { useState } from "react";
import { View, StyleSheet, Text } from "react-native";
import DropDownPicker from "react-native-dropdown-picker";

export default function FancyDropdown({ value, setValue }) {
  const [open, setOpen] = useState(false);
  const [items, setItems] = useState([
    { label: "الكل", value: "" },
    { label: "شراء", value: "شراء" },
    { label: "مرتجع", value: "مرتجع" },
  ]);

  return (
    <View style={styles.container}>
      <DropDownPicker
        open={open}
        value={value}
        items={items}
        setOpen={setOpen}
        setValue={setValue}
        setItems={setItems}
        placeholder="اختر نوع الفاتورة"
        style={styles.dropdown}
        dropDownContainerStyle={{
          backgroundColor: "#fff",
        }}
        selectedItemLabelStyle={{
          fontWeight: "bold", // Optional: make selected item bold
          textAlign: "right",
        }}
        rtl={true}
        listItemLabelStyle={{
          textAlign: "right", // Right align all items in the dropdown
        }}
        textStyle={{ textAlign: "right" }}
        dropDownDirection="BOTTOM"
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { padding: 10 },
  dropdown: {
    textAlign: "right",
    borderColor: "#ccc",
    borderRadius: 10,
  },
});
