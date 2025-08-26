import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  TouchableOpacity,
  Image,
} from "react-native";
import { TextInput } from "react-native-paper";
import { StatusBar } from "expo-status-bar";
import { Button } from "../../components";
import { AppName } from "../../components";
import { CustomInput } from "../../components";
import { images } from "../../../assets";
import styles from "./RegisterScreen.styles";
import { colors } from "../../styles";

const RegisterScreen = ({ onNavigateToLogin, onRegister }) => {
  // Add onRegister prop
  const [rsbsaId, setRsbsaId] = useState("");
  const [contactNumber, setContactNumber] = useState("");

  const handleRegister = () => {
    // Add your registration logic here
    console.log("Registration attempt:", { rsbsaId, contactNumber });

    // After successful registration, trigger the password change modal
    if (onRegister) {
      onRegister(); // This will show the ChangePasswordModal
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar style="dark" backgroundColor={colors.background} />

      {/* Logo Section */}
      <View style={styles.logoContainer}>
        <Image source={images.logo} style={styles.logo} resizeMode="contain" />

        <AppName />
      </View>

      {/* Registration Form */}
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

        {/* Contact Number Input */}

        <CustomInput
          label="Enter your contact number"
          value={contactNumber}
          onChangeText={setContactNumber}
          theme={{
            colors: {
              primary: colors.primary,
              outline: colors.border,
            },
          }}
        />

        {/* Register Button */}
        <Button mode="contained" onPress={handleRegister} label="Register" />

        {/* Login Section */}
        <View style={styles.registerContainer}>
          <Text style={styles.registerText}>Already registered? </Text>
          <TouchableOpacity onPress={onNavigateToLogin}>
            <Text style={styles.registerLink}>Login here</Text>
          </TouchableOpacity>
        </View>
      </View>

      {/* Additional Info */}
      <View style={styles.supportContainer}>
        <Text style={styles.supportText}>
          A default password will be sent to your phone.
        </Text>
      </View>
    </SafeAreaView>
  );
};

export default RegisterScreen;
