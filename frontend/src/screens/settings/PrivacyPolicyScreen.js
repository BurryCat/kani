import React, { useState } from "react";
import {
  View,
  Text,
  SafeAreaView,
  TouchableOpacity,
  ScrollView,
} from "react-native";
import { MaterialIcons } from "@expo/vector-icons";
import { StatusBar } from "expo-status-bar";
import styles from "../../styles/settings/PrivacyPolicyScreen.styles";
import { Header } from "../../components";

const PrivacyPolicyScreen = ({ onBack }) => {
  const [lastUpdated] = useState("August 27, 2025");

  const privacyContent = [
    {
      title: "1. Information We Collect",
      content:
        "We collect personal information including your RSBSA ID, name, contact details, farm location coordinates, crop data, land area, planting schedules, and harvest information. We also collect device information, app usage data, and location data when you use our services.",
    },
    {
      title: "2. How We Use Your Information",
      content:
        "Your information is used to process insurance applications, assess crop risks, communicate policy updates, and improve our services. We may also use aggregated data for agricultural research and policy development.",
    },
    {
      title: "3. Data Privacy Rights",
      content:
        "Under the Data Privacy Act of 2012, you have the right to access your personal data, request corrections or updates, object to processing for direct marketing, and request deletion of your data (subject to legal retention requirements). You may also withdraw consent where processing is based on consent.",
    },
    {
      title: "4. Information Sharing",
      content:
        "We may share your information with authorized PCIC personnel, partner insurance companies, government agencies for agricultural programs, and third-party service providers who assist in app operations. All sharing is governed by strict confidentiality agreements.",
    },
    {
      title: "5. Data Security",
      content:
        "We implement industry-standard security measures including data encryption, secure servers, access controls, regular security audits, and staff training on data protection. However, no system is completely secure, and we cannot guarantee absolute security.",
    },
    {
      title: "6. Location Data",
      content:
        "We collect location data to verify farm locations, assess regional risks, and prevent fraudulent claims. You can disable location services, but this may limit some app functionality.",
    },
    {
      title: "7. Cookies and Tracking",
      content:
        "Our app may use cookies and similar technologies to improve user experience, remember your preferences, analyze app usage patterns, and provide personalized content. You can manage cookie preferences in your device settings.",
    },
    {
      title: "8. Data Retention",
      content:
        "We retain your personal data for as long as necessary to provide services, comply with legal obligations, resolve disputes, and enforce agreements. Insurance records may be retained for up to 10 years as required by insurance regulations.",
    },
    {
      title: "9. Children's Privacy",
      content:
        "Our services are intended for farmers and agricultural stakeholders who are 18 years or older. We do not knowingly collect personal information from children under 18. If we learn we have collected such data, we will delete it promptly.",
    },
    {
      title: "10. Third-Party Services",
      content:
        "Our app may integrate with third-party services. These services have their own privacy policies, and we encourage you to review them.",
    },
    {
      title: "11. Data Transfers",
      content:
        "Your data is primarily stored and processed in the Philippines. If data is transferred internationally for processing, we ensure adequate protection measures are in place in accordance with Philippine data protection laws.",
    },
    {
      title: "12. Notifications and Communications",
      content:
        "We may send you notifications about policy updates and promotional materials. You can opt out of marketing communications but will continue to receive essential service notifications.",
    },
    {
      title: "13. Privacy Policy Changes",
      content:
        "We may update this privacy policy periodically to reflect changes in our practices or legal requirements. Significant changes will be communicated through the app or SMS. Your continued use indicates acceptance of the updated policy.",
    },
    {
      title: "14. Data Protection Officer",
      content:
        "PCIC has designated a Data Protection Officer (DPO) to oversee data protection activities. You may contact our DPO for privacy-related concerns, data subject requests, or to report potential data breaches through the contact information provided in the app.",
    },
  ];

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar style="light" backgroundColor="#4CAF50" />

      {/* Header */}
      <Header onBack={onBack} title="Privacy Policy" />

      {/* Content */}
      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        {/* Header Info */}
        <View style={styles.headerInfo}>
          <Text style={styles.appName}>PCIC Mobile App</Text>
          <Text style={styles.lastUpdated}>Last Updated: {lastUpdated}</Text>
          <Text style={styles.introduction}>
            Your privacy is important to us. This Privacy Policy explains how
            PCIC collects, uses, and protects your personal information when you
            use our mobile application and services.
          </Text>
        </View>

        {/* Privacy Content */}
        <View style={styles.privacyContainer}>
          {privacyContent.map((section, index) => (
            <View key={index} style={styles.privacySection}>
              <Text style={styles.privacyTitle}>{section.title}</Text>
              <Text style={styles.privacyContent}>{section.content}</Text>
            </View>
          ))}
        </View>

        {/* Footer */}
        <View style={styles.footer}>
          <View style={styles.footerCard}>
            <MaterialIcons name="security" size={24} color="#4CAF50" />
            <View style={styles.footerText}>
              <Text style={styles.footerTitle}>Data Protection Commitment</Text>
              <Text style={styles.footerDescription}>
                PCIC is committed to protecting your personal data in accordance
                with the Data Privacy Act of 2012 and international best
                practices for data security and privacy.
              </Text>
            </View>
          </View>
        </View>

        {/* Contact Footer */}
        <View style={styles.contactFooter}>
          <Text style={styles.contactTitle}>Privacy Concerns?</Text>
          <Text style={styles.contactText}>
            For privacy-related questions or to exercise your data rights,
            contact our Data Protection Officer through the app's help section
            or visit your nearest PCIC office.
          </Text>
        </View>

        {/* Bottom spacing */}
        <View style={{ height: 80 }} />
      </ScrollView>
    </SafeAreaView>
  );
};

export default PrivacyPolicyScreen;
