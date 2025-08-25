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

const { width, height } = Dimensions.get("window");

const DashboardScreen = ({
  onNavigateToInsurance,
  onNavigateToStatus,
  onNavigateToSettings,
}) => {
  return (
    <View style={styles.container}>
      <StatusBar style="light" backgroundColor="#4CAF50" />

      {/* Curved Header */}
      <View style={styles.header}>
        <SafeAreaView>
          <View style={styles.headerContent}>
            <Text style={styles.welcomeText}>Welcome User,</Text>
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

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F5F5F5",
  },
  header: {
    backgroundColor: "#4CAF50",
    height: height * 0.35,
    borderBottomLeftRadius: width * 0.5,
    borderBottomRightRadius: width * 0.5,
    transform: [{ scaleX: 1.5 }],
    position: "relative",
  },
  headerContent: {
    position: "absolute",
    top: 60,
    left: 0,
    right: 0,
    alignItems: "center",
    transform: [{ scaleX: 0.67 }],
  },
  welcomeText: {
    fontSize: 32,
    fontWeight: "800",
    color: "white",
    marginBottom: 4,
    alignSelf: "left",
    marginTop: 40,
    marginLeft: 20,
  },
  questionText: {
    fontSize: 20,
    fontWeight: "600",
    color: "white",
    opacity: 0.9,
    alignSelf: "left",
    marginLeft: 20,
  },
  content: {
    flex: 1,
    paddingHorizontal: 20,
    marginTop: -80,
  },
  cardsContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 160,
  },
  card: {
    width: (width - 60) / 2,
    height: 180,
    borderRadius: 16,
    padding: 20,
    justifyContent: "center",
    alignItems: "center",
    elevation: 4,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
  },
  insuranceCard: {
    backgroundColor: "#2196F3",
  },
  statusCard: {
    backgroundColor: "#4CAF50",
  },
  cardIconContainer: {
    marginBottom: 12,
    alignItems: "center",
    justifyContent: "center",
  },
  cardTitle: {
    color: "white",
    fontSize: 16,
    fontWeight: "bold",
    textAlign: "center",
    lineHeight: 20,
  },
});

export default DashboardScreen;
