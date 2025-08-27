import React, { useState } from "react";
import {
  View,
  Text,
  SafeAreaView,
  TouchableOpacity,
  ScrollView,
  Image,
  Alert,
} from "react-native";
import { MaterialIcons } from "@expo/vector-icons";
import { StatusBar } from "expo-status-bar";
import styles from "../../styles/settings/AccountScreen.styles";

const AccountScreen = ({ onBack }) => {
  const [userInfo] = useState({
    name: "Juan Dela Cruz",
    rsbsaId: "01-02-03-123-456789",
    phoneNumber: "+63 912 345 6789",
    farmLocation: "Barangay San Miguel, Davao City",
    dateRegistered: "January 15, 2023",
  });

  const handleEditProfile = () => {
    Alert.alert("Edit Profile", "Edit profile functionality coming soon!");
  };

  const handleChangePassword = () => {
    Alert.alert(
      "Change Password",
      "Change password functionality coming soon!"
    );
  };

  const handlePrivacyPolicy = () => {
    Alert.alert("Privacy Policy", "Privacy policy content coming soon!");
  };

  const handleTermsOfService = () => {
    Alert.alert("Terms of Service", "Terms of service content coming soon!");
  };

  const renderSettingItem = (
    icon,
    title,
    onPress,
    isLast = false,
    isDestructive = false
  ) => (
    <TouchableOpacity
      style={[styles.settingItem, isLast && styles.lastItem]}
      onPress={onPress}
      activeOpacity={0.7}
    >
      <View style={styles.settingLeft}>
        <View
          style={[
            styles.iconContainer,
            isDestructive && styles.destructiveIconContainer,
          ]}
        >
          <MaterialIcons
            name={icon}
            size={20}
            color={isDestructive ? "#EF5350" : "#666"}
          />
        </View>
        <Text
          style={[styles.settingText, isDestructive && styles.destructiveText]}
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
      <View style={styles.header}>
        <View style={styles.headerContent}>
          <TouchableOpacity style={styles.backButton} onPress={onBack}>
            <MaterialIcons name="arrow-back" size={24} color="white" />
          </TouchableOpacity>
          <Text style={styles.headerTitle}>Account</Text>
        </View>
      </View>

      {/* Content */}
      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        {/* Profile Section */}
        <View style={styles.profileSection}>
          <View style={styles.profileImageContainer}>
            <Image
              source={{
                uri: "https://via.placeholder.com/100x100/4CAF50/white?text=JD",
              }}
              style={styles.profileImage}
            />
            <TouchableOpacity
              style={styles.editImageButton}
              onPress={handleEditProfile}
            >
              <MaterialIcons name="camera-alt" size={16} color="white" />
            </TouchableOpacity>
          </View>
          <Text style={styles.userName}>{userInfo.name}</Text>
          <Text style={styles.userRsbsa}>RSBSA ID: {userInfo.rsbsaId}</Text>
        </View>

        {/* Profile Information */}
        <View style={styles.infoSection}>
          <Text style={styles.sectionTitle}>Profile Information</Text>
          <View style={styles.infoContainer}>
            <View style={styles.infoItem}>
              <MaterialIcons name="phone" size={20} color="#666" />
              <View style={styles.infoText}>
                <Text style={styles.infoLabel}>Phone Number</Text>
                <Text style={styles.infoValue}>{userInfo.phoneNumber}</Text>
              </View>
            </View>

            <View style={styles.infoItem}>
              <MaterialIcons name="location-on" size={20} color="#666" />
              <View style={styles.infoText}>
                <Text style={styles.infoLabel}>Farm Location</Text>
                <Text style={styles.infoValue}>{userInfo.farmLocation}</Text>
              </View>
            </View>

            <View style={[styles.infoItem, styles.lastInfoItem]}>
              <MaterialIcons name="date-range" size={20} color="#666" />
              <View style={styles.infoText}>
                <Text style={styles.infoLabel}>Date Registered</Text>
                <Text style={styles.infoValue}>{userInfo.dateRegistered}</Text>
              </View>
            </View>
          </View>
        </View>

        {/* Account Settings */}
        <View style={styles.infoSection}>
          <Text style={styles.sectionTitle}>Account Settings</Text>
          <View style={styles.infoContainer}>
            {renderSettingItem("edit", "Edit Profile", handleEditProfile)}
            {renderSettingItem(
              "lock",
              "Change Password",
              handleChangePassword,
              true
            )}
          </View>
        </View>

        {/* Bottom spacing */}
        <View style={{ height: 80 }} />
      </ScrollView>
    </SafeAreaView>
  );
};

export default AccountScreen;
