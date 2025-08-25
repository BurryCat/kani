import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  ScrollView,
  TouchableOpacity,
} from "react-native";
import { StatusBar } from "expo-status-bar";
import { Ionicons } from "@expo/vector-icons";
import { RadioButton, Header, Button } from "../../components";

const InsuranceStep1 = ({ onBack, onContinue }) => {
  const [applicationType, setApplicationType] = useState("");
  const [cropType, setCropType] = useState("");
  const [financingType, setFinancingType] = useState("Self-Financed");

  const handleContinue = () => {
    if (applicationType && cropType && financingType) {
      const formData = {
        applicationType,
        cropType,
        financingType,
      };
      console.log("Step 1 Data:", formData);
      onContinue(formData);
    }
  };

  const isFormValid = applicationType && cropType && financingType;

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar style="dark" backgroundColor="#F5F5F5" />

      {/* Header */}
      <Header onBack={onBack} title="Application for Insurance" />

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        {/* Application Type Section */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Application Type</Text>
          <Text style={styles.sectionSubtitle}>Please select one</Text>

          <View style={styles.optionsContainer}>
            <View style={styles.horizontalOptionsRow}>
              <RadioButton
                value="New"
                selectedValue={applicationType}
                onPress={setApplicationType}
                label="New"
              />
              <RadioButton
                value="Renewal"
                selectedValue={applicationType}
                onPress={setApplicationType}
                label="Renewal"
              />
            </View>
          </View>
        </View>

        {/* Crop Type Section */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Crop Type</Text>
          <Text style={styles.sectionSubtitle}>Please select one</Text>

          <View style={styles.optionsContainer}>
            <View style={styles.horizontalOptionsRow}>
              <RadioButton
                value="Rice"
                selectedValue={cropType}
                onPress={setCropType}
                label="Rice"
              />
              <RadioButton
                value="Corn"
                selectedValue={cropType}
                onPress={setCropType}
                label="Corn"
              />
            </View>
          </View>
        </View>

        {/* Financing Type Section */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Financing Type</Text>

          <View style={styles.optionsContainer}>
            <View style={styles.horizontalOptionsRow}>
              <RadioButton
                value="Self-Financed"
                selectedValue={financingType}
                onPress={setFinancingType}
                label="Self-Financed"
              />
            </View>
          </View>
        </View>

        {/* Continue Button */}
        <Button
          mode="contained"
          onPress={handleContinue}
          label="Continue"
          disabled={!isFormValid}
        />
      </ScrollView>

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
  sectionSubtitle: {
    fontSize: 16,
    color: "#666",
    marginBottom: 16,
  },
  optionsContainer: {
    backgroundColor: "transparent",
    borderRadius: 8,
    padding: 0,
  },
  optionRow: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 8,
    paddingHorizontal: 8,
  },
  horizontalOptionsRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    paddingVertical: 8,
    paddingHorizontal: 8,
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

export default InsuranceStep1;
