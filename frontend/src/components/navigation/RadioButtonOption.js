import React from "react";
import { View, TouchableOpacity, Text, StyleSheet } from "react-native";
import { RadioButton } from "react-native-paper";

const RadioButtonOption = ({ value, selectedValue, onPress, label }) => {
  return (
    <TouchableOpacity
      style={[
        styles.horizontalOptionItem,
        selectedValue === value && styles.horizontalOptionItemSelected,
      ]}
      onPress={() => onPress(value)}
    >
      <RadioButton
        value={value}
        status={selectedValue === value ? "checked" : "unchecked"}
        onPress={() => onPress(value)}
        color="#4CAF50"
      />
      <Text style={styles.optionText}>{label}</Text>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  horizontalOptionItem: {
    flexDirection: "row",
    alignItems: "center",
    flex: 1,
    marginHorizontal: 4,
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: "#E0E0E0",
    backgroundColor: "white",
  },
  horizontalOptionItemSelected: {
    borderColor: "#4CAF50",
    backgroundColor: "#F1F8E9",
  },
  optionText: {
    fontSize: 16,
    color: "#333",
    marginLeft: 8,
  },
});

export default RadioButtonOption;
