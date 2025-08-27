import React, { useState } from "react";
import {
  View,
  Text,
  SafeAreaView,
  TouchableOpacity,
  ScrollView,
  Alert,
} from "react-native";
import { MaterialIcons } from "@expo/vector-icons";
import { StatusBar } from "expo-status-bar";
import styles from "../../styles/settings/LanguageScreen.styles";

const LanguageScreen = ({ onBack }) => {
  const [selectedLanguage, setSelectedLanguage] = useState("English");

  const languages = [
    {
      id: 1,
      name: "English",
      nativeName: "English",
      code: "en",
    },
    {
      id: 2,
      name: "Filipino",
      nativeName: "Filipino",
      code: "fil",
    },
    {
      id: 3,
      name: "Cebuano",
      nativeName: "Cebuano",
      code: "ceb",
    },
  ];

  const handleLanguageSelect = (language) => {
    if (language.name === selectedLanguage) {
      return; // Already selected
    }

    Alert.alert(
      "Change Language",
      `Change app language to ${language.name}? The app will restart to apply the new language.`,
      [
        { text: "Cancel", style: "cancel" },
        {
          text: "Change",
          onPress: () => {
            setSelectedLanguage(language.name);
            // Here you would implement the actual language change logic
            // For now, show a success message
            Alert.alert(
              "Language Changed",
              `App language has been changed to ${language.name}. Please restart the app for changes to take effect.`,
              [{ text: "OK" }]
            );
          },
        },
      ]
    );
  };

  const renderLanguageItem = (language, isLast = false) => (
    <TouchableOpacity
      key={language.id}
      style={[styles.languageItem, isLast && styles.lastItem]}
      onPress={() => handleLanguageSelect(language)}
      activeOpacity={0.7}
    >
      <View style={styles.languageLeft}>
        <View style={styles.languageInfo}>
          <Text style={styles.languageName}>{language.name}</Text>
          <Text style={styles.languageNative}>{language.nativeName}</Text>
        </View>
      </View>
      <View style={styles.languageRight}>
        {selectedLanguage === language.name && (
          <MaterialIcons name="check-circle" size={24} color="#4CAF50" />
        )}
        {selectedLanguage !== language.name && (
          <View style={styles.uncheckedCircle} />
        )}
      </View>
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
          <Text style={styles.headerTitle}>Language</Text>
        </View>
      </View>

      {/* Content */}
      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        {/* Instructions */}
        <View style={styles.instructionSection}>
          <Text style={styles.instructionTitle}>Choose Your Language</Text>
          <Text style={styles.instructionText}>
            Select your preferred language for the app. The app will restart to
            apply the changes.
          </Text>
        </View>

        {/* Language Options */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Available Languages</Text>
          <View style={styles.card}>
            {languages.map((language, index) =>
              renderLanguageItem(language, index === languages.length - 1)
            )}
          </View>
        </View>

        {/* Additional Info */}
        <View style={styles.infoSection}>
          <View style={styles.infoCard}>
            <MaterialIcons name="info" size={20} color="#4CAF50" />
            <View style={styles.infoText}>
              <Text style={styles.infoTitle}>Language Support</Text>
              <Text style={styles.infoDescription}>
                All main features and content are available in your selected
                language. Some technical terms may remain in English for
                accuracy.
              </Text>
            </View>
          </View>
        </View>

        {/* Current Selection */}
        <View style={styles.currentSection}>
          <Text style={styles.currentLabel}>Current Language:</Text>
          <Text style={styles.currentLanguage}>{selectedLanguage}</Text>
        </View>

        {/* Bottom spacing */}
        <View style={{ height: 80 }} />
      </ScrollView>
    </SafeAreaView>
  );
};

export default LanguageScreen;
