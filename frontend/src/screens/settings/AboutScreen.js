import React, { useState } from "react";
import {
  View,
  Text,
  SafeAreaView,
  TouchableOpacity,
  ScrollView,
  Linking,
} from "react-native";
import { MaterialIcons, Ionicons } from "@expo/vector-icons";
import { StatusBar } from "expo-status-bar";
import styles from "../../styles/settings/AboutScreen.styles";
import { Header } from "../../components";

const AboutScreen = ({ onBack }) => {
  const [appVersion] = useState("1.0.0");
  const [buildNumber] = useState("-- i dunno --");

  const contactOptions = [
    {
      id: 1,
      title: "Customer Hotline",
      subtitle: "0948 325 4032",
      icon: "phone",
      onPress: () => Linking.openURL("tel:+639483254032"),
    },
    {
      id: 2,
      title: "Email Support",
      subtitle: "ro10@pcic.gov.ph",
      icon: "email",
      onPress: () => Linking.openURL("mailto: ro10@pcic.gov.ph"),
    },
    {
      id: 3,
      title: "Official Website",
      subtitle: "www.pcic.gov.ph",
      icon: "language",
      onPress: () => Linking.openURL("https://www.pcic.gov.ph"),
    },
    {
      id: 4,
      title: "Facebook Page",
      subtitle: "PCIC Regional X",
      icon: "facebook",
      onPress: () =>
        Linking.openURL("https://www.facebook.com/share/19uXz4dGUt/"),
    },
  ];

  const appFeatures = [
    "Apply for crop insurance online",
    "Track application status in real-time",
    "View policy documents and coverage",
    "Get technical assistance and support",
  ];

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar style="light" backgroundColor="#4CAF50" />

      {/* Header */}
      <Header onBack={onBack} title="About" />

      {/* Content */}
      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        {/* App Info */}
        <View style={styles.appInfoCard}>
          <View style={styles.logoContainer}>
            <MaterialIcons name="agriculture" size={60} color="#4CAF50" />
          </View>
          <Text style={styles.appName}>PCiCare</Text>
          <Text style={styles.appTagline}>
            Philippine Crop Insurance Corporation
          </Text>
          <Text style={styles.version}>Version {appVersion}</Text>
          <Text style={styles.buildNumber}>Build {buildNumber}</Text>
        </View>

        {/* About PCIC */}
        <View style={styles.sectionCard}>
          <Text style={styles.sectionTitle}>About PCIC</Text>
          <Text style={styles.sectionContent}>
            The Philippine Crop Insurance Corporation (PCIC) is a
            government-owned and controlled corporation that provides crop
            insurance services to Filipino farmers and fisherfolk. Established
            in 1978, PCIC aims to provide financial security and stability to
            agricultural producers against production and financial losses.
          </Text>
        </View>

        {/* App Features */}
        <View style={styles.sectionCard}>
          <Text style={styles.sectionTitle}>App Features</Text>
          <View style={styles.featuresList}>
            {appFeatures.map((feature, index) => (
              <View key={index} style={styles.featureItem}>
                <MaterialIcons name="check-circle" size={20} color="#4CAF50" />
                <Text style={styles.featureText}>{feature}</Text>
              </View>
            ))}
          </View>
        </View>

        {/* Mission & Vision */}
        <View style={styles.sectionCard}>
          <Text style={styles.sectionTitle}>Our Mission</Text>
          <Text style={styles.sectionContent}>
            To provide accessible, affordable, and comprehensive crop insurance
            services that protect Filipino farmers and fisherfolk from
            production losses, ensuring food security and sustainable
            agricultural development.
          </Text>

          <Text style={styles.subsectionTitle}>Our Vision</Text>
          <Text style={styles.sectionContent}>
            A resilient and prosperous agricultural sector protected by
            comprehensive crop insurance coverage, contributing to national food
            security and rural development.
          </Text>
        </View>

        {/* Contact Information */}
        <View style={styles.sectionCard}>
          <Text style={styles.sectionTitle}>Contact Us</Text>
          <View style={styles.contactContainer}>
            {contactOptions.map((option) => (
              <TouchableOpacity
                key={option.id}
                style={styles.contactItem}
                onPress={option.onPress}
                activeOpacity={0.7}
              >
                <View style={styles.contactIcon}>
                  <MaterialIcons name={option.icon} size={24} color="#4CAF50" />
                </View>
                <View style={styles.contactInfo}>
                  <Text style={styles.contactTitle}>{option.title}</Text>
                  <Text style={styles.contactSubtitle}>{option.subtitle}</Text>
                </View>
                <Ionicons name="chevron-forward" size={20} color="#999" />
              </TouchableOpacity>
            ))}
          </View>
        </View>

        {/* Regional Offices */}
        <View style={styles.sectionCard}>
          <Text style={styles.sectionTitle}>Regional Offices</Text>
          <Text style={styles.sectionContent}>
            PCIC has regional offices across the Philippines to serve farmers
            and fisherfolk nationwide. Visit our website or contact our hotline
            to find the nearest PCIC office in your area.
          </Text>
        </View>

        {/* Legal Info */}
        <View style={styles.sectionCard}>
          <Text style={styles.sectionTitle}>Legal Information</Text>
          <Text style={styles.sectionContent}>
            This application is developed and maintained by the Philippine Crop
            Insurance Corporation under the Department of Agriculture. All data
            and services are provided in accordance with Philippine laws and
            regulations.
          </Text>

          <View style={styles.legalLinks}>
            <Text style={styles.legalText}>
              • Data Privacy Act of 2012 Compliant{"\n"}• Republic Act No. 8175
              (PCIC Charter){"\n"}• Agriculture and Fisheries Modernization Act
            </Text>
          </View>
        </View>

        {/* Technical Info */}
        <View style={styles.techInfoCard}>
          <Text style={styles.techTitle}>Technical Information</Text>
          <View style={styles.techDetails}>
            <View style={styles.techItem}>
              <Text style={styles.techLabel}>Last Updated:</Text>
              <Text style={styles.techValue}>August 27, 2025</Text>
            </View>
            <View style={styles.techItem}>
              <Text style={styles.techLabel}>Compatibility:</Text>
              <Text style={styles.techValue}>Android 6.0+, iOS 12.0+</Text>
            </View>
            <View style={styles.techItem}>
              <Text style={styles.techLabel}>Languages:</Text>
              <Text style={styles.techValue}>English, Filipino, Cebuano</Text>
            </View>
          </View>
        </View>

        {/* Footer */}
        <View style={styles.footer}>
          <Text style={styles.footerText}>
            © 2025 Philippine Crop Insurance Corporation
          </Text>
          <Text style={styles.footerSubtext}>
            All rights reserved. Developed for Filipino farmers and fisherfolk.
          </Text>
        </View>

        {/* Bottom spacing */}
        <View style={{ height: 80 }} />
      </ScrollView>
    </SafeAreaView>
  );
};

export default AboutScreen;
