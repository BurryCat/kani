import React, { useEffect } from "react";
import { View, Text, StyleSheet, Dimensions, Image } from "react-native";
import { StatusBar } from "expo-status-bar";

const { width } = Dimensions.get("window");

const SplashScreen = ({ onFinish }) => {
  useEffect(() => {
    const timer = setTimeout(() => {
      onFinish();
    }, 3000); // Show splash for 3 seconds

    return () => clearTimeout(timer);
  }, [onFinish]);

  return (
    <View style={styles.container}>
      <StatusBar style="light" backgroundColor="#1976D2" />

      {/* Logo Container */}
      <View style={styles.logoContainer}>
        <Image
          source={require("../../../assets/images/logo.png")} // Path from src/screens/ to assets/
          style={styles.logo}
          resizeMode="contain"
        />
      </View>

      {/* App Name */}
      <View style={styles.textContainer}>
        <Text style={styles.appName}>PCiCare</Text>
        <Text style={styles.tagline}>
          PHILIPPINE CROP INSURANCE CORPORATION
        </Text>
      </View>

      {/* Loading indicator */}
      <View style={styles.loadingContainer}>
        <View style={styles.loadingBar}>
          <View style={styles.loadingProgress} />
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#ffffff",
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 40,
  },
  logoContainer: {
    marginBottom: 40,
    alignItems: "center",
  },
  logo: {
    width: 200,
    height: 200,
    // Add shadow for better visibility
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 8,
  },
  textContainer: {
    alignItems: "center",
    marginBottom: 60,
  },
  appName: {
    fontSize: 32,
    fontWeight: "bold",
    color: "white",
    marginBottom: 8,
    letterSpacing: 1,
  },
  tagline: {
    fontSize: 12,
    color: "#688F4E",
    textAlign: "center",
    letterSpacing: 0.5,
    fontWeight: "500",
  },
  loadingContainer: {
    position: "absolute",
    bottom: 80,
    width: width * 0.6,
  },
  loadingBar: {
    height: 3,
    backgroundColor: "rgba(255, 255, 255, 0.3)",
    borderRadius: 2,
    overflow: "hidden",
  },
  loadingProgress: {
    height: "100%",
    width: "100%",
    backgroundColor: "white",
    borderRadius: 2,
  },
});

export default SplashScreen;
