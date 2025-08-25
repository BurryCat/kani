import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  Modal,
  SafeAreaView,
  TouchableOpacity,
  Image,
  Linking,
} from "react-native";
import { TextInput, Button } from "react-native-paper";
import { StatusBar } from "expo-status-bar";

const ChangePasswordModal = ({ visible, onPasswordChanged }) => {
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showNewPassword, setShowNewPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [errors, setErrors] = useState({});

  const validatePassword = (password) => {
    const minLength = 6;
    const hasLetter = /[a-zA-Z]/.test(password);
    const hasNumber = /\d/.test(password);

    return password.length >= minLength && hasLetter && hasNumber;
  };

  const handleChangePassword = () => {
    const newErrors = {};

    // Validate new password
    if (!newPassword) {
      newErrors.newPassword = "Password is required";
    } else if (!validatePassword(newPassword)) {
      newErrors.newPassword =
        "Password must be at least 6 characters with letters and numbers";
    }

    // Validate confirm password
    if (!confirmPassword) {
      newErrors.confirmPassword = "Please confirm your password";
    } else if (newPassword !== confirmPassword) {
      newErrors.confirmPassword = "Passwords do not match";
    }

    setErrors(newErrors);

    // If no errors, proceed with password change
    if (Object.keys(newErrors).length === 0) {
      console.log("Password change successful");
      // Call the callback to navigate to home screen
      onPasswordChanged();
    }
  };

  const handleContactPCIC = () => {
    Linking.openURL("tel:09123456789");
  };

  const resetForm = () => {
    setNewPassword("");
    setConfirmPassword("");
    setShowNewPassword(false);
    setShowConfirmPassword(false);
    setErrors({});
  };

  return (
    <Modal
      visible={visible}
      animationType="fade"
      transparent={true}
      onRequestClose={() => {}} // Prevent closing modal
    >
      <View style={styles.overlay}>
        <StatusBar style="dark" backgroundColor="rgba(0,0,0,0.5)" />
        <SafeAreaView style={styles.container}>
          {/* Modal Content */}
          <View style={styles.modal}>
            {/* Success Icon */}
            <View style={styles.iconContainer}>
              <View style={styles.checkIcon}>
                <Text style={styles.checkmark}>✓</Text>
              </View>
            </View>

            {/* Title and Description */}
            <Text style={styles.title}>Change Default Password</Text>
            <Text style={styles.description}>
              For your security, please change your default password before
              continuing.
            </Text>

            {/* Form */}
            <View style={styles.formContainer}>
              <Text style={styles.inputLabel}>New Password</Text>
              <TextInput
                value={newPassword}
                onChangeText={setNewPassword}
                mode="outlined"
                secureTextEntry={!showNewPassword}
                placeholder="Enter new password"
                right={
                  <TextInput.Icon
                    icon={showNewPassword ? "eye-off" : "eye"}
                    onPress={() => setShowNewPassword(!showNewPassword)}
                  />
                }
                style={styles.input}
                contentStyle={styles.contentLabel}
                theme={{
                  colors: {
                    primary: "#688F4E",
                    outline: errors.newPassword ? "#F44336" : "#E0E0E0",
                  },
                }}
                error={!!errors.newPassword}
              />
              {errors.newPassword && (
                <Text style={styles.errorText}>{errors.newPassword}</Text>
              )}

              <Text style={styles.inputLabel}>Confirm New Password</Text>
              <TextInput
                value={confirmPassword}
                onChangeText={setConfirmPassword}
                mode="outlined"
                secureTextEntry={!showConfirmPassword}
                placeholder="Confirm new password"
                right={
                  <TextInput.Icon
                    icon={showConfirmPassword ? "eye-off" : "eye"}
                    onPress={() => setShowConfirmPassword(!showConfirmPassword)}
                  />
                }
                style={styles.input}
                theme={{
                  colors: {
                    primary: "#688F4E",
                    outline: errors.confirmPassword ? "#F44336" : "#E0E0E0",
                  },
                }}
                error={!!errors.confirmPassword}
              />
              {errors.confirmPassword && (
                <Text style={styles.errorText}>{errors.confirmPassword}</Text>
              )}

              {/* Password Requirements */}
              <Text style={styles.requirementsText}>
                Password should be at least 6 characters long and include
                letters and numbers.
              </Text>

              {/* Change Password Button */}
              <Button
                mode="contained"
                onPress={handleChangePassword}
                style={styles.changeButton}
                contentStyle={styles.changeButtonContent}
                labelStyle={styles.changeButtonText}
              >
                Change Password
              </Button>
            </View>
          </View>
        </SafeAreaView>
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: "rgba(0, 0, 0, 0.5)",
    justifyContent: "center",
    alignItems: "center",
  },
  container: {
    flex: 1,
    width: "100%",
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: 20,
  },
  modal: {
    backgroundColor: "white",
    borderRadius: 16,
    padding: 24,
    width: "100%",
    maxWidth: 400,
    alignItems: "center",
    elevation: 8,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.25,
    shadowRadius: 8,
  },
  iconContainer: {
    marginBottom: 16,
  },
  checkIcon: {
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: "#4CAF50",
    justifyContent: "center",
    alignItems: "center",
  },
  checkmark: {
    color: "white",
    fontSize: 24,
    fontWeight: "bold",
  },
  title: {
    fontSize: 20,
    fontWeight: "bold",
    color: "#333",
    marginBottom: 8,
    textAlign: "center",
  },
  description: {
    fontSize: 14,
    color: "#666",
    textAlign: "center",
    marginBottom: 24,
    lineHeight: 20,
  },
  formContainer: {
    width: "100%",
  },
  inputLabel: {
    fontSize: 14,
    color: "#000000",
    marginBottom: 8,
    fontWeight: "500",
  },
  input: {
    marginBottom: 20,
    backgroundColor: "white",
    color: "#000000",
  },
  contentLabel: {
    font: "#000000",
  },
  errorText: {
    fontSize: 12,
    color: "#F44336",
    marginBottom: 16,
  },
  requirementsText: {
    fontSize: 12,
    color: "#1976D2",
    marginBottom: 24,
    lineHeight: 16,
  },
  changeButton: {
    backgroundColor: "#4CAF50",
    borderRadius: 8,
  },
  changeButtonContent: {
    paddingVertical: 8,
  },
  changeButtonText: {
    fontSize: 16,
    fontWeight: "bold",
    color: "#ffffff",
  },
});

export default ChangePasswordModal;
