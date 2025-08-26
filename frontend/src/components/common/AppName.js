import React from "react";
import { Text, StyleSheet } from "react-native";
import { colors, spacing, typography } from "../../styles/theme";

const AppName = () => {
  return <Text style={styles.appName}>PCiCare</Text>;
};

const styles = StyleSheet.create({
  appName: {
    fontSize: 24,
    fontWeight: typography.weights.bold,
    color: "#019039", // Green color from the logo
    letterSpacing: -1,
    top: -50,
  },
});

export default AppName;
