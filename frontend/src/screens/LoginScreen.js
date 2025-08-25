import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  TouchableOpacity,
  Image,
  Linking,
  Alert,
} from "react-native";
import { TextInput } from "react-native-paper";
import { StatusBar } from "expo-status-bar";
import Button from "../components/Button";
import AppName from "../components/AppName";
import CustomInput from "../components/CustomInput";
import { login, getUserProfile } from "../utility/authService"; // Correct import

const LoginScreen = ({ onNavigateToRegister, onLogin }) => {
  const [rsbsaId, setRsbsaId] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  const handleLogin = async () => {
    // Add your login logic here
    try {
      console.log("Login attempt:", { rsbsaId, password });

      // Call login function with rsbsaId as username
      await login(rsbsaId, password);
      const user = await getUserProfile();
      Alert.alert("Login successful", `Welcome, ${user.full_name}!`); // Use full_name from serializer
      // Navigate to Home screen
      onLogin(); // Adjust based on your navigation structure
    } catch (error) {
      console.log("Login error:", error);
      const errorMessage = error.message || "Login failed. Please try again.";
      Alert.alert("Login Error", errorMessage);
    }
  };

  const handleContactPCIC = () => {
    // Open phone dialer with the number
    Linking.openURL("tel:09123456789");
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar style="dark" backgroundColor="#F5F5F5" />

      {/* Logo Section */}
      <View style={styles.logoContainer}>
        <Image
          source={require("../../assets/images/logo.png")}
          style={styles.logo}
          resizeMode="contain"
        />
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
              primary: "#688F4E",
              outline: "#DBDBDB",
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
              primary: "#688F4E",
              outline: "#DBDBDB",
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

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F5F5F5",
    paddingHorizontal: 20,
  },
  logoContainer: {
    alignItems: "center",
    marginTop: 60,
    marginBottom: 60,
  },
  logo: {
    width: 100,
    height: 100,
    marginBottom: 12,
  },
  formContainer: {
    flex: 1,
    justifyContent: "flex-start",
  },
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
  registerContainer: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    marginTop: 24,
  },
  registerText: {
    fontSize: 16,
    color: "#666",
  },
  registerLink: {
    fontSize: 16,
    color: "#1976D2",
    fontWeight: "bold",
  },
  supportContainer: {
    alignItems: "center",
    paddingBottom: 40,
  },
  supportText: {
    fontSize: 14,
    color: "#666",
    marginBottom: 4,
  },
  phoneNumber: {
    fontSize: 16,
    color: "#4CAF50",
    fontWeight: "bold",
  },
});

export default LoginScreen;