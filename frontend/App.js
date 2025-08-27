import React, { useEffect, useState } from "react";
import { Provider as PaperProvider } from "react-native-paper";
import { GestureHandlerRootView } from "react-native-gesture-handler";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { getUserProfile, logout } from "./src/utility/authService";

// Import all screens from one place
import {
  SplashScreen,
  LoginScreen,
  RegisterScreen,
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
  const navigateToRegister = () => setCurrentScreen("register");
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
  const navigateToSettings = () => setCurrentScreen("settings"); // Add this function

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

  // Placeholder functions for settings options - you can implement these later
  const navigateToAccount = () => {
    console.log("Navigate to Account");
    // setCurrentScreen("account"); // Implement when you create AccountScreen
  };

  const navigateToNotifications = () => {
    console.log("Navigate to Notifications");
    // setCurrentScreen("notifications"); // Implement when you create NotificationsScreen
  };

  const navigateToLanguage = () => {
    console.log("Navigate to Language");
    // setCurrentScreen("language"); // Implement when you create LanguageScreen
  };

  const navigateToTerms = () => {
    console.log("Navigate to Terms");
    // setCurrentScreen("terms"); // Implement when you create TermsScreen
  };

  const navigateToPrivacy = () => {
    console.log("Navigate to Privacy");
    // setCurrentScreen("privacy"); // Implement when you create PrivacyScreen
  };

  const navigateToAbout = () => {
    console.log("Navigate to About");
    // setCurrentScreen("about"); // Implement when you create AboutScreen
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
      case "register":
        return (
          <RegisterScreen
            onNavigateToLogin={navigateToLogin}
            onRegister={showChangePasswordModal}
          />
        );
      case "dashboard":
        return (
          <DashboardScreen
            fullName={fullName}
            onNavigateToInsurance={navigateToInsuranceStep1}
            onNavigateToStatus={navigateToStatus}
            onNavigateToSettings={navigateToSettings} // Add this prop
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
            onNavigateToDashboard={navigateToDashboard} // Add this prop
            onNavigateToSettings={navigateToSettings} // Add this prop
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
            onNavigateToDashboard={navigateToDashboard} // Add this for BottomNav
            onNavigateToStatus={navigateToStatus} // Add this for BottomNav
          />
        );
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
