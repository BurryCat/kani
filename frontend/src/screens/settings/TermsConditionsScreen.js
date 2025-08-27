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
import styles from "../../styles/settings/TermsConditionsScreen.styles";
import { Header } from "../../components";

const TermsConditionsScreen = ({ onBack }) => {
  const [lastUpdated] = useState("August 27, 2025");

  const termsContent = [
    {
      title: "1. Acceptance of Terms",
      content:
        "By accessing and using this PCIC mobile application, you accept and agree to be bound by the terms and provision of this agreement. These terms apply to all users of the application including farmers, agricultural workers, and other stakeholders.",
    },
    {
      title: "2. Application Purpose",
      content:
        "This application is designed to facilitate crop insurance applications, status tracking, and communication between farmers and the Philippine Crop Insurance Corporation (PCIC). The app provides access to insurance services.",
    },
    {
      title: "3. User Registration and RSBSA ID",
      content:
        "Users must provide accurate and complete registration information, including a valid RSBSA (Registry System for Basic Sectors in Agriculture) ID. You are responsible for maintaining the confidentiality of your account credentials and for all activities under your account.",
    },
    {
      title: "4. Insurance Applications",
      content:
        "All insurance applications submitted through this app are subject to PCIC's standard underwriting processes and approval criteria. Submission of an application does not guarantee approval. All information provided must be accurate and complete.",
    },
    {
      title: "5. Data Privacy and Protection",
      content:
        "We are committed to protecting your personal information in accordance with the Data Privacy Act of 2012. Your farm data, personal information, and application details are handled with strict confidentiality and used only for legitimate PCIC business purposes.",
    },
    {
      title: "6. Notification and Communications",
      content:
        "By using this app, you consent to receive notifications, alerts, and communications from PCIC regarding your applications, policy updates, and other relevant agricultural information through push notifications or SMS.",
    },
    {
      title: "7. User Responsibilities",
      content:
        "Users must provide accurate farm and crop information, maintain updated contact details, report changes in farming activities promptly, and use the application only for legitimate insurance and agricultural purposes. Fraudulent use is strictly prohibited.",
    },
    {
      title: "8. Service Availability",
      content:
        "While we strive to maintain continuous service, the application may experience downtime for maintenance, updates, or technical issues. PCIC is not liable for temporary service interruptions or for losses resulting from such interruptions.",
    },
    {
      title: "9. Intellectual Property",
      content:
        "All content, features, and functionality of this application are owned by PCIC and are protected by copyright, trademark, and other intellectual property laws. Users may not reproduce, distribute, or create derivative works without explicit permission.",
    },
    {
      title: "10. Limitation of Liability",
      content:
        "PCIC shall not be liable for any indirect, incidental, special, or consequential damages arising from the use of this application. Our liability is limited to the extent permitted by applicable laws and regulations.",
    },
    {
      title: "11. Modifications to Terms",
      content:
        "PCIC reserves the right to modify these terms at any time. Users will be notified of significant changes through the application. Continued use after modifications constitutes acceptance of the updated terms.",
    },
    {
      title: "12. Governing Law",
      content:
        "These terms are governed by the laws of the Republic of the Philippines. Any disputes arising from the use of this application shall be subject to the jurisdiction of Philippine courts.",
    },
    {
      title: "13. Contact Information",
      content:
        "For questions about these terms or the application, contact PCIC through the official channels provided in the app or visit our regional offices. Technical support is available through the app's help section.",
    },
  ];

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar style="light" backgroundColor="#4CAF50" />

      {/* Header */}
      <Header onBack={onBack} title="Terms & Conditions" />

      {/* Content */}
      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        {/* Header Info */}
        <View style={styles.headerInfo}>
          <Text style={styles.appName}>PCIC Mobile App</Text>
          <Text style={styles.lastUpdated}>Last Updated: {lastUpdated}</Text>
          <Text style={styles.introduction}>
            Please read these Terms and Conditions carefully before using the
            PCIC mobile application. These terms govern your use of our services
            and establish the legal relationship between you and PCIC.
          </Text>
        </View>

        {/* Terms Content */}
        <View style={styles.termsContainer}>
          {termsContent.map((section, index) => (
            <View key={index} style={styles.termSection}>
              <Text style={styles.termTitle}>{section.title}</Text>
              <Text style={styles.termContent}>{section.content}</Text>
            </View>
          ))}
        </View>

        {/* Footer */}
        <View style={styles.footer}>
          <View style={styles.footerCard}>
            <MaterialIcons name="gavel" size={24} color="#4CAF50" />
            <View style={styles.footerText}>
              <Text style={styles.footerTitle}>Legal Compliance</Text>
              <Text style={styles.footerDescription}>
                These terms comply with Philippine laws including the Data
                Privacy Act, Agriculture and Fisheries Modernization Act, and
                other relevant regulations.
              </Text>
            </View>
          </View>
        </View>

        {/* Contact Footer */}
        <View style={styles.contactFooter}>
          <Text style={styles.contactTitle}>Need Help?</Text>
          <Text style={styles.contactText}>
            If you have questions about these terms, contact PCIC customer
            service or visit your nearest PCIC regional office.
          </Text>
        </View>

        {/* Bottom spacing */}
        <View style={{ height: 80 }} />
      </ScrollView>
    </SafeAreaView>
  );
};

export default TermsConditionsScreen;
