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
import styles from "../../styles/settings/SettingsScreen.styles";
import { colors } from "../../styles/theme";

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

export default SettingsScreen;
