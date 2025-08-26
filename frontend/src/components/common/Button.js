import React from "react";
import { Button as PaperButton } from "react-native-paper";
import { StyleSheet } from "react-native";

const CustomButton = ({
  mode,
  onPress,
  label,
  style,
  contentStyle,
  labelStyle,
  disabled = false, // Default to false if not provided
}) => {
  return (
    <PaperButton
      mode={mode}
      onPress={
        disabled
          ? undefined
          : () => {
              console.log("Button pressed:", label);
              if (onPress) onPress();
            }
      }
      style={[
        styles.loginButton,
        style,
        disabled && { backgroundColor: "#CCCCCC" }, // Disabled background
      ]}
      contentStyle={contentStyle}
      labelStyle={[
        styles.loginButtonText,
        labelStyle,
        disabled && { color: "#999" }, // Disabled text color
      ]}
    >
      {label}
    </PaperButton>
  );
};

const styles = StyleSheet.create({
  loginButton: {
    marginTop: 40,
    marginBottom: 40,
    backgroundColor: "#019039",
    borderRadius: 8,
    height: 50,
  },
  loginButtonContent: {
    paddingTop: 20,
  },
  loginButtonText: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#ffffff",
    paddingTop: 6,
  },
});

export default CustomButton;
