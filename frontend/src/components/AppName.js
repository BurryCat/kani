import React from "react";
import { Text, StyleSheet } from "react-native";

const AppName = () => {
  return <Text style={styles.appName}>PCiCare</Text>;
};

const styles = StyleSheet.create({
  appName: {
    fontSize: 24,
    fontWeight: "bold",
    color: "#019039",
  },
});

export default AppName;
