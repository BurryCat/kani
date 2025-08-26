import React from "react";
import { TextInput } from "react-native-paper";
import { StyleSheet } from "react-native";

const CustomInput = ({
  label,
  value,
  onChangeText,
  secureTextEntry,
  right,
  theme,
}) => {
  return (
    <TextInput
      label={label}
      value={value}
      onChangeText={onChangeText}
      mode="outlined"
      style={styles.input}
      theme={theme}
      contentStyle={styles.inputContent}
      secureTextEntry={secureTextEntry}
      right={right}
    />
  );
};

const styles = StyleSheet.create({
  input: {
    marginBottom: 16,
    backgroundColor: "white",
  },
  inputContent: {
    fontSize: 16,
    color: "#000000",
  },
});

export default CustomInput;
