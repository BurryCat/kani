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
import styles from "../../styles/insurance/InsuranceStep4.styles";
import { colors } from "../../styles/theme";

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

export default InsuranceStep4;
