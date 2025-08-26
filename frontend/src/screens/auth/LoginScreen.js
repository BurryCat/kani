import React, { useState } from "react";
import {
  View,
  Text,
  SafeAreaView,
  TouchableOpacity,
  Image,
  Linking,
} from "react-native";
import { TextInput } from "react-native-paper";
import { StatusBar } from "expo-status-bar";
import { Button, AppName, CustomInput } from "../../components";
import { images } from "../../../assets";
import styles from "./LoginScreen.styles";
import { colors } from "../../styles/theme";

const LoginScreen = ({ onNavigateToRegister, onLogin }) => {
  const [rsbsaId, setRsbsaId] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  const handleLogin = () => {
    // Add your login logic here
    console.log("Login attempt:", { rsbsaId, password });
    // Call the onLogin callback to navigate to Dashboard
    if (onLogin) {
      onLogin();
    }
  };

  const handleContactPCIC = () => {
    // Open phone dialer with the number
    Linking.openURL("tel:09123456789");
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar style="dark" backgroundColor={colors.background} />

      {/* Logo Section */}
      <View style={styles.logoContainer}>
        <Image source={images.logo} style={styles.logo} resizeMode="contain" />
        <AppName />
      </View>

      {/* Login Form */}
      <View style={styles.formContainer}>
        {/* RSBSA ID Input */}
        <CustomInput
          label="Enter your RSBSA ID"
          value={rsbsaId}
          onChangeText={setRsbsaId}
          theme={{
            colors: {
              primary: colors.primary,
              outline: colors.border,
            },
          }}
        />

        {/* Password Input */}
        <CustomInput
          label="Enter your password"
          value={password}
          onChangeText={setPassword}
          secureTextEntry={!showPassword}
          right={
            <TextInput.Icon
              icon={showPassword ? "eye-off" : "eye"}
              onPress={() => setShowPassword(!showPassword)}
            />
          }
          theme={{
            colors: {
              primary: colors.primary,
              outline: colors.border,
            },
          }}
        />

        {/* Login Button */}
        <Button mode="contained" onPress={handleLogin} label="Login" />

        {/* Register Section */}
        <View style={styles.registerContainer}>
          <Text style={styles.registerText}>New farmer? </Text>
          <TouchableOpacity onPress={onNavigateToRegister}>
            <Text style={styles.registerLink}>Register here</Text>
          </TouchableOpacity>
        </View>
      </View>

      {/* Contact Support */}
      <View style={styles.supportContainer}>
        <Text style={styles.supportText}>Can't login? Please contact PCIC</Text>
        <TouchableOpacity onPress={handleContactPCIC}>
          <Text style={styles.phoneNumber}>09123456789</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
};

export default LoginScreen;
