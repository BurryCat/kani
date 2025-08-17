import React from "react";
import { Button } from "react-native-paper";
import { StyleSheet } from "react-native";

const CustomButton = ({
  mode,
  onPress,
  label,
  style,
  contentStyle,
  labelStyle,
}) => {
  return (
    <Button
      mode={mode}
      onPress={onPress}
      style={[styles.loginButton, style]}
      contentStyle={[styles.loginButtonContent, contentStyle]}
      labelStyle={[styles.loginButtonText, labelStyle]}
    >
      {label}
    </Button>
  );
};

const styles = StyleSheet.create({
  loginButton: {
    marginTop: 20,
    backgroundColor: "#019039",
    borderRadius: 8,
  },
  loginButtonContent: {
    paddingVertical: 8,
  },
  loginButtonText: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#ffffff",
  },
});

export default CustomButton;
