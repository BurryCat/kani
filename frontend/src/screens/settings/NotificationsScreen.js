import React, { useState } from "react";
import {
  View,
  Text,
  SafeAreaView,
  TouchableOpacity,
  ScrollView,
  Switch,
  Alert,
} from "react-native";
import { MaterialIcons } from "@expo/vector-icons";
import { StatusBar } from "expo-status-bar";
import styles from "../../styles/settings/NotificationsScreen.styles";
import { Header } from "../../components";

const NotificationsScreen = ({ onBack }) => {
  const [notifications, setNotifications] = useState({
    // Application Updates
    applicationStatus: true,
    documentReminders: true,
    approvalNotices: true,

    // Weather & Farm Alerts
    weatherWarnings: true,
    plantingReminders: false,
    pestAlerts: true,

    // PCIC Communications
    announcements: true,
    policyUpdates: true,
    trainingInvites: false,

    // System Notifications
    appUpdates: true,
    maintenanceNotices: true,
    securityAlerts: true,
  });

  const [notificationMethods, setNotificationMethods] = useState({
    pushNotifications: true,
    smsNotifications: false,
  });

  const [quietHours, setQuietHours] = useState({
    enabled: false,
    startTime: "10:00 PM",
    endTime: "7:00 AM",
  });

  const toggleNotification = (key) => {
    setNotifications((prev) => ({
      ...prev,
      [key]: !prev[key],
    }));
  };

  const toggleNotificationMethod = (key) => {
    setNotificationMethods((prev) => ({
      ...prev,
      [key]: !prev[key],
    }));
  };

  const toggleQuietHours = () => {
    setQuietHours((prev) => ({
      ...prev,
      enabled: !prev.enabled,
    }));
  };

  const handleTestNotification = () => {
    Alert.alert(
      "Test Notification Sent",
      "Check your device for the test notification!",
      [{ text: "OK" }]
    );
  };

  const renderNotificationItem = (title, key, isLast = false) => (
    <View style={[styles.notificationItem, isLast && styles.lastItem]}>
      <Text style={styles.notificationText}>{title}</Text>
      <Switch
        value={notifications[key]}
        onValueChange={() => toggleNotification(key)}
        trackColor={{ false: "#E0E0E0", true: "#81C784" }}
        thumbColor={notifications[key] ? "#4CAF50" : "#f4f3f4"}
      />
    </View>
  );

  const renderMethodItem = (title, key, isLast = false) => (
    <View style={[styles.notificationItem, isLast && styles.lastItem]}>
      <Text style={styles.notificationText}>{title}</Text>
      <Switch
        value={notificationMethods[key]}
        onValueChange={() => toggleNotificationMethod(key)}
        trackColor={{ false: "#E0E0E0", true: "#81C784" }}
        thumbColor={notificationMethods[key] ? "#4CAF50" : "#f4f3f4"}
      />
    </View>
  );

  const renderActionButton = (icon, title, onPress, isDestructive = false) => (
    <TouchableOpacity
      style={styles.actionButton}
      onPress={onPress}
      activeOpacity={0.7}
    >
      <View style={styles.actionLeft}>
        <View
          style={[
            styles.actionIconContainer,
            isDestructive && styles.destructiveIconContainer,
          ]}
        >
          <MaterialIcons
            name={icon}
            size={20}
            color={isDestructive ? "#EF5350" : "#4CAF50"}
          />
        </View>
        <Text
          style={[styles.actionText, isDestructive && styles.destructiveText]}
        >
          {title}
        </Text>
      </View>
      <MaterialIcons name="chevron-right" size={20} color="#CCC" />
    </TouchableOpacity>
  );

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar style="light" backgroundColor="#4CAF50" />

      {/* Header */}
      <Header onBack={onBack} title="Notifications" />

      {/* Content */}
      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        {/* Notification Methods */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Notification Methods</Text>
          <View style={styles.card}>
            {renderMethodItem("Push Notifications", "pushNotifications")}
            {renderMethodItem("SMS Notifications", "smsNotifications")}
          </View>
        </View>

        {/* Application Updates */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Application Updates</Text>
          <View style={styles.card}>
            {renderNotificationItem(
              "Application Status Changes",
              "applicationStatus"
            )}
            {renderNotificationItem(
              "Document Submission Reminders",
              "documentReminders"
            )}
            {renderNotificationItem(
              "Approval/Denial Notices",
              "approvalNotices",
              true
            )}
          </View>
        </View>

        {/* PCIC Communications */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>PCIC Communications</Text>
          <View style={styles.card}>
            {renderNotificationItem("Important Announcements", "announcements")}
            {renderNotificationItem("Policy Updates", "policyUpdates")}
            {renderNotificationItem(
              "Training/Seminar Invites",
              "trainingInvites",
              true
            )}
          </View>
        </View>

        {/* System Notifications */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>System Notifications</Text>
          <View style={styles.card}>
            {renderNotificationItem("App Updates", "appUpdates")}
            {renderNotificationItem(
              "Maintenance Notices",
              "maintenanceNotices"
            )}
            {renderNotificationItem("Security Alerts", "securityAlerts", true)}
          </View>
        </View>

        {/* Quiet Hours */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Do Not Disturb</Text>
          <View style={styles.card}>
            <View style={styles.notificationItem}>
              <Text style={styles.notificationText}>Quiet Hours</Text>
              <Switch
                value={quietHours.enabled}
                onValueChange={toggleQuietHours}
                trackColor={{ false: "#E0E0E0", true: "#81C784" }}
                thumbColor={quietHours.enabled ? "#4CAF50" : "#f4f3f4"}
              />
            </View>
            {quietHours.enabled && (
              <View
                style={[
                  styles.notificationItem,
                  styles.lastItem,
                  styles.quietHoursDetails,
                ]}
              >
                <Text style={styles.quietHoursText}>
                  {quietHours.startTime} - {quietHours.endTime}
                </Text>
                <TouchableOpacity>
                  <Text style={styles.editTimeText}>Edit</Text>
                </TouchableOpacity>
              </View>
            )}
          </View>
        </View>

        {/* Bottom spacing */}
        <View style={{ height: 80 }} />
      </ScrollView>
    </SafeAreaView>
  );
};

export default NotificationsScreen;
