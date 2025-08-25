import React from "react";
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  TouchableOpacity,
  Dimensions,
  ScrollView,
} from "react-native";
import { StatusBar } from "expo-status-bar";
import { Ionicons } from "@expo/vector-icons";
import { BottomNav } from "../../components";

const { width, height } = Dimensions.get("window");

const SettingsScreen = ({
  onBack,
  onNavigateToAccount,
  onNavigateToNotifications,
  onNavigateToLanguage,
  onNavigateToTerms,
  onNavigateToPrivacy,
  onNavigateToAbout,
  onLogout,
  onNavigateToDashboard, // Added
  onNavigateToStatus, // Added
}) => {
  const settingsOptions = [
    {
      id: 1,
      title: "Account",
      icon: "person-outline",
      onPress: onNavigateToAccount,
    },
    {
      id: 2,
      title: "Notifications",
      icon: "notifications-outline",
      onPress: onNavigateToNotifications,
    },
    {
      id: 3,
      title: "Change Language",
      icon: "language-outline",
      onPress: onNavigateToLanguage,
    },
    {
      id: 4,
      title: "Terms & Conditions",
      icon: "document-text-outline",
      onPress: onNavigateToTerms,
    },
    {
      id: 5,
      title: "Privacy Policy",
      icon: "shield-outline",
      onPress: onNavigateToPrivacy,
    },
    {
      id: 6,
      title: "About",
      icon: "information-circle-outline",
      onPress: onNavigateToAbout,
    },
    {
      id: 7,
      title: "Logout",
      icon: "log-out-outline",
      onPress: onLogout,
      isLogout: true,
    },
  ];

  return (
    <View style={styles.container}>
      <StatusBar style="light" backgroundColor="#4CAF50" />

      {/* Curved Header */}
      <View style={styles.header}>
        <SafeAreaView>
          <View style={styles.headerContent}>
            <TouchableOpacity
              style={styles.backButton}
              onPress={onBack}
              activeOpacity={0.7}
            >
              <Ionicons name="chevron-back" size={28} color="white" />
            </TouchableOpacity>
            <Text style={styles.headerTitle}>Settings</Text>
          </View>
        </SafeAreaView>
      </View>

      {/* Main Content */}
      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        <View style={styles.settingsContainer}>
          {settingsOptions.map((option, index) => (
            <TouchableOpacity
              key={option.id}
              style={[
                styles.settingItem,
                index === settingsOptions.length - 1 && styles.lastItem,
                option.isLogout && styles.logoutItem,
              ]}
              onPress={option.onPress}
              activeOpacity={0.7}
            >
              <View style={styles.settingLeft}>
                <View
                  style={[
                    styles.iconContainer,
                    option.isLogout && styles.logoutIconContainer,
                  ]}
                >
                  <Ionicons
                    name={option.icon}
                    size={24}
                    color={option.isLogout ? "#EF5350" : "#666"}
                  />
                </View>
                <Text
                  style={[
                    styles.settingText,
                    option.isLogout && styles.logoutText,
                  ]}
                >
                  {option.title}
                </Text>
              </View>

              <Ionicons
                name="chevron-forward"
                size={20}
                color={option.isLogout ? "#EF5350" : "#999"}
              />
            </TouchableOpacity>
          ))}
        </View>
      </ScrollView>

      {/* Bottom Navigation */}
      <BottomNav
        activeTab="settings"
        onNavigateToHome={onNavigateToDashboard}
        onNavigateToApplications={onNavigateToStatus}
        onNavigateToSettings={() => {}}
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
    height: height * 0.25,
    borderBottomLeftRadius: width * 0.5,
    borderBottomRightRadius: width * 0.5,
    transform: [{ scaleX: 1.5 }],
    position: "relative",
  },
  headerContent: {
    position: "absolute",
    top: 50,
    left: 0,
    right: 0,
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 20,
    transform: [{ scaleX: 0.67 }],
  },
  backButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: "rgba(255, 255, 255, 0.2)",
    justifyContent: "center",
    alignItems: "center",
    marginRight: 16,
  },
  headerTitle: {
    fontSize: 28,
    fontWeight: "800",
    color: "white",
  },
  content: {
    flex: 1,
    marginTop: -80,
  },
  settingsContainer: {
    backgroundColor: "white",
    marginHorizontal: 20,
    marginTop: 20,
    marginBottom: 40,
    borderRadius: 16,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 3,
    overflow: "hidden",
  },
  settingItem: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingVertical: 20,
    paddingHorizontal: 20,
    borderBottomWidth: 1,
    borderBottomColor: "#F0F0F0",
  },
  lastItem: {
    borderBottomWidth: 0,
  },
  logoutItem: {
    borderTopWidth: 1,
    borderTopColor: "#F0F0F0",
    marginTop: 8,
  },
  settingLeft: {
    flexDirection: "row",
    alignItems: "center",
    flex: 1,
  },
  iconContainer: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: "#F8F9FA",
    justifyContent: "center",
    alignItems: "center",
    marginRight: 16,
  },
  logoutIconContainer: {
    backgroundColor: "#FFEBEE",
  },
  settingText: {
    fontSize: 16,
    fontWeight: "600",
    color: "#333",
    flex: 1,
  },
  logoutText: {
    color: "#EF5350",
  },
});

export default SettingsScreen;
