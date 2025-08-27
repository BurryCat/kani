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
import styles from "../../styles/status/StatusApprovedScreen.styles";
import { colors } from "../../styles/theme";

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

export default StatusApprovedScreen;
