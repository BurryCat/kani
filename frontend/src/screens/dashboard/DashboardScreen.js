import React from "react";
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  TouchableOpacity,
  Dimensions,
} from "react-native";
import { StatusBar } from "expo-status-bar";
import { Ionicons } from "@expo/vector-icons";
import { BottomNav } from "../../components";
import styles from "../../styles/dashboard/DashboardScreen.styles";
import { colors } from "../../styles/theme";

const DashboardScreen = ({
  fullName,
  onNavigateToInsurance,
  onNavigateToStatus,
  onNavigateToSettings,
}) => {
  console.log("Dashboard fullName:", fullName);
  return (
    
    <View style={styles.container}>
      <StatusBar style="light" backgroundColor="#4CAF50" />

      {/* Curved Header */}
      <View style={styles.header}>
        <SafeAreaView>
          <View style={styles.headerContent}>
            <Text style={styles.welcomeText}>Welcome {fullName || "User" },</Text> 
            <Text style={styles.questionText}>How can we help you?</Text>
          </View>
        </SafeAreaView>
      </View>

      {/* Main Content */}
      <View style={styles.content}>
        {/* Action Cards */}
        <View style={styles.cardsContainer}>
          {/* Application for Insurance Card */}
          <TouchableOpacity
            style={[styles.card, styles.insuranceCard]}
            onPress={onNavigateToInsurance}
            activeOpacity={0.8}
          >
            <View style={styles.cardIconContainer}>
              <Ionicons name="document-text-outline" size={40} color="white" />
            </View>
            <Text style={styles.cardTitle}>Application for{"\n"}Insurance</Text>
          </TouchableOpacity>

          {/* Check Status Card */}
          <TouchableOpacity
            style={[styles.card, styles.statusCard]}
            onPress={onNavigateToStatus}
            activeOpacity={0.8}
          >
            <View style={styles.cardIconContainer}>
              <Ionicons name="refresh-outline" size={40} color="white" />
            </View>
            <Text style={styles.cardTitle}>Check Status</Text>
          </TouchableOpacity>
        </View>
      </View>

      {/* Bottom Navigation */}
      <BottomNav
        activeTab="home"
        onNavigateToHome={() => {}}
        onNavigateToApplications={onNavigateToStatus}
        onNavigateToSettings={onNavigateToSettings} // Now properly passed
      />
    </View>
  );
};

export default DashboardScreen;
