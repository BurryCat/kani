import React, { useEffect, useState } from "react";
import { Provider as PaperProvider } from "react-native-paper";
import { GestureHandlerRootView } from "react-native-gesture-handler";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { getUserProfile, logout } from "./src/utility/authService";

// Import all screens from one place
import {
  SplashScreen,
  LoginScreen,
  DashboardScreen,
  InsuranceStep1,
  InsuranceStep2,
  InsuranceStep3,
  InsuranceStep4,
  StatusScreen,
  StatusOnHoldScreen,
  StatusApprovedScreen,
  StatusDeniedScreen,
  SettingsScreen,
  AccountScreen,
  NotificationsScreen,
  LanguageScreen,
  TermsConditionsScreen,
  PrivacyPolicyScreen,
  AboutScreen,
} from "./src/screens";

// Import components
import { ChangePasswordModal } from "./src/components";

export default function App() {
  const [currentScreen, setCurrentScreen] = useState("splash");
  const [showPasswordModal, setShowPasswordModal] = useState(false);
  const [selectedApplication, setSelectedApplication] = useState(null);
  const [fullName, setFullName] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadUserData = async () => {
      const storedToken = await AsyncStorage.getItem("accessToken");
      if (storedToken) {
        try {
          const user = await getUserProfile();
          setFullName(user.full_name || "User");
          setCurrentScreen("dashboard");
        } catch (error) {
          console.log("Error fetching user profile:", error);
          await logout();
          setCurrentScreen("login");
        }
      } else {
        setCurrentScreen("login");
      }
      setLoading(false);
      setCurrentScreen(storedToken ? "dashboard" : "login");
    };
    loadUserData();
  }, []);

  const navigateToLogin = () => setCurrentScreen("login");
  const navigateToDashboard = () => setCurrentScreen("dashboard");
  const showChangePasswordModal = () => setShowPasswordModal(true);
  const hideChangePasswordModal = () => {
    setShowPasswordModal(false);
    navigateToDashboard();
  };
  const navigateToInsuranceStep1 = () => setCurrentScreen("insuranceStep1");
  const navigateToInsuranceStep2 = () => setCurrentScreen("insuranceStep2");
  const navigateToInsuranceStep3 = () => setCurrentScreen("insuranceStep3");
  const navigateToInsuranceStep4 = () => setCurrentScreen("insuranceStep4");
  const navigateToStatus = () => setCurrentScreen("status");
  const navigateToSettings = () => setCurrentScreen("settings");

  // New navigation functions for status screens
  const navigateToStatusOnHold = (application) => {
    setSelectedApplication(application);
    setCurrentScreen("statusOnHold");
  };

  const navigateToStatusApproved = (application) => {
    setSelectedApplication(application);
    setCurrentScreen("statusApproved");
  };

  const navigateToStatusDenied = (application) => {
    setSelectedApplication(application);
    setCurrentScreen("statusDenied");
  };

  // Generic back to status function
  const navigateBackToStatus = () => {
    setSelectedApplication(null);
    setCurrentScreen("status");
  };

  // Settings navigation functions
  const handleLogout = () => {
    // Add logout logic here (clear user data, etc.)
    console.log("Logging out...");
    setCurrentScreen("login");
  };

  // Updated to actually navigate to account screen
  const navigateToAccount = () => {
    setCurrentScreen("account");
  };

  const navigateToNotifications = () => {
    setCurrentScreen("notifications");
  };

  const navigateToLanguage = () => {
    setCurrentScreen("language");
  };

  const navigateToTerms = () => {
    setCurrentScreen("terms&conditions");
  };

  const navigateToPrivacy = () => {
    setCurrentScreen("privacy");
  };

  const navigateToAbout = () => {
    setCurrentScreen("about");
  };

  // Handle form submission
  const handleInsuranceSubmit = (finalData) => {
    console.log("Insurance Application Submitted:", finalData);
    // You can add logic here to:
    // - Send data to your backend API
    // - Show a success message
    // - Navigate to a confirmation screen
    // For now, navigate back to dashboard
    navigateToDashboard();
  };

  const renderScreen = () => {
    const isAuthenticated = !!AsyncStorage.getItem("accessToken");

    if (loading) {
      return <SplashScreen onFinish={navigateToLogin} />;
    }
    
    switch (currentScreen) {
      case "splash":
        return <SplashScreen onFinish={navigateToLogin} />;
      case "login":
        return (
          <LoginScreen
            onNavigateToRegister={navigateToRegister}
            onLogin={async () => {
              const user = await getUserProfile();
              setFullName(user.full_name || "User");
              navigateToDashboard();
            }}
          />
        );
      case "dashboard":
        return (
          <DashboardScreen
            fullName={fullName}
            onNavigateToInsurance={navigateToInsuranceStep1}
            onNavigateToStatus={navigateToStatus}
            onNavigateToSettings={navigateToSettings}
          />
        );
      case "insuranceStep1":
        return (
          <InsuranceStep1
            onBack={navigateToDashboard}
            onContinue={navigateToInsuranceStep2}
          />
        );
      case "insuranceStep2":
        return (
          <InsuranceStep2
            onBack={navigateToInsuranceStep1}
            onContinue={navigateToInsuranceStep3}
          />
        );
      case "insuranceStep3":
        return (
          <InsuranceStep3
            onBack={navigateToInsuranceStep2}
            onContinue={navigateToInsuranceStep4}
          />
        );
      case "insuranceStep4":
        return (
          <InsuranceStep4
            onBack={navigateToInsuranceStep3}
            onSubmit={handleInsuranceSubmit}
          />
        );
      case "status":
        return (
          <StatusScreen
            onBack={navigateToDashboard}
            onNavigateToOnHold={navigateToStatusOnHold}
            onNavigateToApproved={navigateToStatusApproved}
            onNavigateToDenied={navigateToStatusDenied}
            onNavigateToDashboard={navigateToDashboard}
            onNavigateToSettings={navigateToSettings}
          />
        );
      case "settings":
        return (
          <SettingsScreen
            onBack={navigateToDashboard}
            onNavigateToAccount={navigateToAccount}
            onNavigateToNotifications={navigateToNotifications}
            onNavigateToLanguage={navigateToLanguage}
            onNavigateToTerms={navigateToTerms}
            onNavigateToPrivacy={navigateToPrivacy}
            onNavigateToAbout={navigateToAbout}
            onLogout={handleLogout}
            onNavigateToDashboard={navigateToDashboard}
            onNavigateToStatus={navigateToStatus}
          />
        );
      case "account":
        return <AccountScreen onBack={navigateToSettings} />;

      case "notifications":
        return <NotificationsScreen onBack={navigateToSettings} />;

      case "language":
        return <LanguageScreen onBack={navigateToSettings} />;

      case "terms&conditions":
        return <TermsConditionsScreen onBack={navigateToSettings} />;

      case "privacy":
        return <PrivacyPolicyScreen onBack={navigateToSettings} />;

      case "about":
        return <AboutScreen onBack={navigateToSettings} />;

      case "statusOnHold":
        return (
          <StatusOnHoldScreen
            onBack={navigateBackToStatus}
            application={selectedApplication}
          />
        );
      case "statusApproved":
        return (
          <StatusApprovedScreen
            onBack={navigateBackToStatus}
            application={selectedApplication}
          />
        );
      case "statusDenied":
        return (
          <StatusDeniedScreen
            onBack={navigateBackToStatus}
            application={selectedApplication}
          />
        );
      default:
        return <SplashScreen onFinish={navigateToLogin} />;
    }
  };

  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <PaperProvider>
        {renderScreen()}
        <ChangePasswordModal
          visible={showPasswordModal}
          onPasswordChanged={hideChangePasswordModal}
        />
      </PaperProvider>
    </GestureHandlerRootView>
  );
}
