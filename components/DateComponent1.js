import { useState } from "react";
import DateTimePicker from "@react-native-community/datetimepicker";
import {
  Button,
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";
import { format } from "date-fns";

import { COLORS } from "../colors/Colors";

function DateComponent1({ text, date, setDate }) {
  const [show, setShow] = useState(false);

  const onChange = (event, selectedDate) => {
    setShow(false);

    // Only set date if the user actually picked one
    if (event.type !== "dismissed") {
      setDate(selectedDate);
    } else {
      setDate(null);
    }
  };
  return (
    <View>
      <Text style={styles.text}>{text}</Text>
      <TextInput
        style={styles.input}
        value={date ? format(date, "yyyy-MM-dd") : ""}
        placeholder="اختر التاريخ"
        editable={true}
        onPressIn={() => setShow(true)}
      />

      {show && (
        <DateTimePicker
          value={date || new Date()} // fallback to current date if null
          mode="date"
          display="default"
          onChange={onChange}
        />
      )}
    </View>
  );
}

export default DateComponent1;

const styles = StyleSheet.create({
  button: {
    padding: 10,
    backgroundColor: "#350f95",
    paddingVertical: 10,
    paddingHorizontal: 25,
    borderRadius: 10,
  },
  text: {
    textAlign: "right",
    margin: 6,
  },
  input: {
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 10,
    padding: 12,
    fontSize: 16,
    backgroundColor: "#fff",
  },
});
