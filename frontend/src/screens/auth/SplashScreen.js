import React, { useEffect } from "react";
import { View, Text, Image } from "react-native";
import { StatusBar } from "expo-status-bar";
import styles from "../../styles/auth/SplashScreen.styles";
import { colors } from "../../styles/theme";

const SplashScreen = ({ onFinish }) => {
  useEffect(() => {
    const timer = setTimeout(() => {
      onFinish();
    }, 3000); // Show splash for 3 seconds

    return () => clearTimeout(timer);
  }, [onFinish]);

  return (
    <View style={styles.container}>
      <StatusBar style="light" backgroundColor={colors.primary} />

      {/* Logo and App Name at top */}
      <View style={styles.logoContainer}>
        <Image
          source={require("../../../assets/images/logo.png")}
          style={styles.logo}
          resizeMode="contain"
        />
        <Text style={styles.appName}>PCiCare</Text>
      </View>

      {/* Tagline at bottom */}
      <View style={styles.taglineContainer}>
        <Text style={styles.tagline}>
          PHILIPPINE CROP INSURANCE CORPORATION
        </Text>
      </View>
    </View>
  );
};

export default SplashScreen;
