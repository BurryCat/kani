import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  ScrollView,
  TouchableOpacity,
  TextInput,
} from "react-native";
import { StatusBar } from "expo-status-bar";
import { Ionicons } from "@expo/vector-icons";
import { Header, Button, SignatureModal, SuccessModal } from "../../components";

const InsuranceStep4 = ({ onBack, onSubmit }) => {
  const [farmerApplicant, setFarmerApplicant] = useState({
    signature: null,
    printedName: "",
    isCertified: false,
  });

  const [showSignatureModal, setShowSignatureModal] = useState(false);
  const [showSuccessModal, setShowSuccessModal] = useState(false);

  const handleSubmit = () => {
    if (farmerApplicant.printedName && farmerApplicant.isCertified) {
      const formData = {
        farmerApplicant,
      };
      console.log("Step 4 Data:", formData);

      // Show success modal instead of immediately calling onSubmit
      setShowSuccessModal(true);
    }
  };

  const handleBackToHome = () => {
    setShowSuccessModal(false);
    // Call onSubmit to trigger navigation back to dashboard
    onSubmit({
      farmerApplicant,
    });
  };

  const toggleCertification = () => {
    setFarmerApplicant({
      ...farmerApplicant,
      isCertified: !farmerApplicant.isCertified,
    });
  };

  const openSignatureModal = () => {
    setShowSignatureModal(true);
  };

  const closeSignatureModal = () => {
    setShowSignatureModal(false);
  };

  const saveSignature = (signaturePaths) => {
    setFarmerApplicant({
      ...farmerApplicant,
      signature: signaturePaths,
    });
    setShowSignatureModal(false);
  };

  const clearSignature = () => {
    setFarmerApplicant({
      ...farmerApplicant,
      signature: null,
    });
  };

  const isFormValid =
    farmerApplicant.printedName && farmerApplicant.isCertified;

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar style="dark" backgroundColor="#F5F5F5" />

      {/* Header */}
      <Header onBack={onBack} title="Application for Insurance" />

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        {/* Farmer-Applicant Section */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Farmer-Applicant</Text>

          <View style={styles.inputContainer}>
            <Text style={styles.inputLabel}>Signature Field</Text>
            <TouchableOpacity
              style={styles.signatureContainer}
              onPress={openSignatureModal}
              activeOpacity={0.7}
            >
              <View style={styles.signatureField}>
                {farmerApplicant.signature ? (
                  <View style={styles.signaturePreview}>
                    <Ionicons
                      name="checkmark-circle"
                      size={24}
                      color="#4CAF50"
                    />
                    <Text style={styles.signatureText}>Signature Added</Text>
                    <TouchableOpacity
                      style={styles.clearSignatureButton}
                      onPress={clearSignature}
                    >
                      <Ionicons name="close-circle" size={20} color="#ff6b6b" />
                    </TouchableOpacity>
                  </View>
                ) : (
                  <View style={styles.signaturePlaceholder}>
                    <Ionicons name="create-outline" size={24} color="#666" />
                    <Text style={styles.signaturePlaceholderText}>
                      Tap to add signature
                    </Text>
                  </View>
                )}
              </View>
            </TouchableOpacity>
          </View>

          <View style={styles.inputContainer}>
            <Text style={styles.inputLabel}>Printed Name</Text>
            <TextInput
              style={styles.textInput}
              value={farmerApplicant.printedName}
              onChangeText={(text) =>
                setFarmerApplicant({ ...farmerApplicant, printedName: text })
              }
              placeholder="Enter your full name"
              placeholderTextColor="#999"
            />
          </View>
        </View>

        {/* Certification Section */}
        <View style={styles.certificationSection}>
          <TouchableOpacity
            style={styles.checkboxContainer}
            onPress={toggleCertification}
            activeOpacity={0.7}
          >
            <View
              style={[
                styles.checkbox,
                farmerApplicant.isCertified && styles.checkboxChecked,
              ]}
            >
              {farmerApplicant.isCertified && (
                <Ionicons name="checkmark" size={18} color="white" />
              )}
            </View>
            <Text style={styles.certificationText}>
              I hereby certify that the above information are true and correct
              to the best of my knowledge.
            </Text>
          </TouchableOpacity>
        </View>

        {/* Submit Button */}
        <View style={styles.submitButtonContainer}>
          <Button
            mode="contained"
            onPress={handleSubmit}
            label="Submit"
            disabled={!isFormValid}
          />
        </View>
      </ScrollView>

      {/* Success Modal */}
      <SuccessModal
        visible={showSuccessModal}
        onBackToHome={handleBackToHome}
      />

      {/* Signature Modal */}
      <SignatureModal
        visible={showSignatureModal}
        onClose={closeSignatureModal}
        onSave={saveSignature}
      />

      {/* Bottom Navigation */}
      <View style={styles.bottomNav}>
        <TouchableOpacity>
          <View style={styles.navItem}>
            <Ionicons name="home-outline" size={24} color="#999" />
            <Text style={styles.navText}>Home</Text>
          </View>
        </TouchableOpacity>

        <TouchableOpacity>
          <View style={styles.menuButton}>
            <Ionicons name="apps" size={24} color="white" />
            <Text style={styles.menuText}>Menu</Text>
          </View>
        </TouchableOpacity>

        <TouchableOpacity>
          <View style={styles.navItem}>
            <Ionicons name="person-outline" size={24} color="#999" />
            <Text style={styles.navText}>Account</Text>
          </View>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#ffffff",
  },
  content: {
    flex: 1,
    paddingHorizontal: 20,
  },
  section: {
    marginTop: 24,
    marginBottom: 16,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: "800",
    color: "#4CAF50",
    marginBottom: 4,
  },
  inputContainer: {
    marginBottom: 24,
  },
  inputLabel: {
    fontSize: 16,
    color: "#333",
    marginBottom: 8,
    fontWeight: "500",
  },
  textInput: {
    borderWidth: 1,
    borderColor: "#E0E0E0",
    borderRadius: 8,
    paddingHorizontal: 16,
    paddingVertical: 12,
    fontSize: 16,
    color: "#333",
    backgroundColor: "#FAFAFA",
  },
  signatureContainer: {
    marginBottom: 8,
  },
  signatureField: {
    borderWidth: 1,
    borderColor: "#E0E0E0",
    borderRadius: 8,
    paddingHorizontal: 16,
    paddingVertical: 20,
    backgroundColor: "#FAFAFA",
    minHeight: 100,
  },
  signaturePreview: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    flex: 1,
  },
  signatureText: {
    marginLeft: 8,
    fontSize: 16,
    color: "#4CAF50",
    fontWeight: "500",
  },
  clearSignatureButton: {
    marginLeft: 12,
    padding: 4,
  },
  signaturePlaceholder: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    flex: 1,
  },
  signaturePlaceholderText: {
    marginLeft: 8,
    fontSize: 16,
    color: "#666",
  },
  certificationSection: {
    marginTop: 32,
    marginBottom: 32,
  },
  checkboxContainer: {
    flexDirection: "row",
    alignItems: "flex-start",
    paddingHorizontal: 8,
  },
  checkbox: {
    width: 24,
    height: 24,
    borderWidth: 2,
    borderColor: "#4CAF50",
    borderRadius: 4,
    marginRight: 12,
    alignItems: "center",
    justifyContent: "center",
    marginTop: 2,
    flexShrink: 0,
  },
  checkboxChecked: {
    backgroundColor: "#4CAF50",
  },
  certificationText: {
    fontSize: 16,
    color: "#333",
    lineHeight: 24,
    flex: 1,
  },
  submitButtonContainer: {
    marginTop: 24,
    marginBottom: 32,
  },
  bottomNav: {
    flexDirection: "row",
    backgroundColor: "white",
    paddingVertical: 12,
    paddingHorizontal: 20,
    alignItems: "center",
    justifyContent: "space-around",
    borderTopWidth: 1,
    borderTopColor: "#E0E0E0",
    paddingTop: 20,
    paddingBottom: 60,
  },
  navItem: {
    alignItems: "center",
    flex: 1,
  },
  navText: {
    fontSize: 12,
    color: "#999",
    marginTop: 4,
  },
  menuButton: {
    backgroundColor: "#4CAF50",
    borderRadius: 25,
    padding: 12,
    alignItems: "center",
    justifyContent: "center",
    minWidth: 50,
  },
  menuText: {
    fontSize: 10,
    color: "white",
    marginTop: 2,
    fontWeight: "bold",
  },
});

export default InsuranceStep4;
