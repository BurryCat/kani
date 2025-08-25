import React from "react";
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
import { Header, Button } from "../../components";

const StatusApprovedScreen = ({ onBack, application }) => {
  const handleRefresh = () => {
    console.log("Refreshing application status...");
    // Add refresh logic here
  };

  // Default application data if none provided
  const currentApplication = application || {
    id: 1,
    title: "Insurance for Crops",
    status: "Approved",
    approvalMessage:
      "We're pleased to inform you that your claim has been authorized.",
    contactInfo: {
      message: "Contact the PCIC for further instructions",
      phone: "09123456778",
    },
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar style="dark" backgroundColor="#F5F5F5" />

      {/* Header */}
      <Header onBack={onBack} title="" />

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        {/* Status Section */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>STATUS:</Text>

          <View style={styles.statusBadge}>
            <Text style={styles.statusText}>Approved</Text>
          </View>
        </View>

        {/* Remarks Section */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Remarks:</Text>

          <View style={styles.remarksContainer}>
            <View style={styles.remarkItem}>
              <View style={styles.bulletPoint} />
              <Text style={styles.remarkText}>
                {currentApplication.approvalMessage ||
                  "We're pleased to inform you that your claim has been authorized."}
              </Text>
            </View>

            <Text style={styles.contactMessage}>
              {currentApplication.contactInfo?.message ||
                "Contact the PCIC for further instructions"}
            </Text>

            <Text style={styles.phoneNumber}>
              {currentApplication.contactInfo?.phone || "09123456778"}
            </Text>
          </View>
        </View>

        {/* Refresh Button */}
        <Button mode="contained" onPress={handleRefresh} label="Refresh" />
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
    marginBottom: 32,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: "800",
    color: "#4CAF50",
    marginBottom: 16,
    textAlign: "center",
  },
  statusBadge: {
    backgroundColor: "#4CAF50",
    borderRadius: 25,
    paddingVertical: 16,
    paddingHorizontal: 32,
    alignItems: "center",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 3,
  },
  statusText: {
    color: "white",
    fontSize: 18,
    fontWeight: "bold",
  },
  remarksContainer: {
    backgroundColor: "white",
    borderRadius: 12,
    padding: 20,
    minHeight: 400,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 3,
    borderWidth: 1,
    borderColor: "#E0E0E0",
  },
  remarkItem: {
    flexDirection: "row",
    alignItems: "flex-start",
    marginBottom: 32,
  },
  bulletPoint: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: "#333",
    marginTop: 8,
    marginRight: 12,
  },
  remarkText: {
    fontSize: 16,
    color: "#333",
    flex: 1,
    lineHeight: 24,
  },
  contactMessage: {
    fontSize: 16,
    color: "#333",
    textAlign: "center",
    marginBottom: 24,
    lineHeight: 22,
  },
  phoneNumber: {
    fontSize: 24,
    color: "#333",
    textAlign: "center",
    fontWeight: "600",
    letterSpacing: 1,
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

export default StatusApprovedScreen;
