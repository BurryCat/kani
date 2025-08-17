import React, { useState } from "react";
import { Provider as PaperProvider } from "react-native-paper";
import SplashScreen from "./src/screens/SplashScreen";
import LoginScreen from "./src/screens/LoginScreen";
import RegisterScreen from "./src/screens/RegisterScreen";
import ChangePasswordModal from "./src/components/ChangePasswordModal";

export default function App() {
  const [currentScreen, setCurrentScreen] = useState("splash");
  const [showPasswordModal, setShowPasswordModal] = useState(false);

  const navigateToLogin = () => setCurrentScreen("login");
  const navigateToRegister = () => setCurrentScreen("register");
  const navigateToHome = () => setCurrentScreen("home");
  const showChangePasswordModal = () => setShowPasswordModal(true);
  const hideChangePasswordModal = () => {
    setShowPasswordModal(false);
    navigateToHome();
  };

  const renderScreen = () => {
    switch (currentScreen) {
      case "splash":
        return <SplashScreen onFinish={navigateToLogin} />;
      case "login":
        return (
          <LoginScreen
            onNavigateToRegister={navigateToRegister}
            onLogin={navigateToHome}
          />
        );
      case "register":
        return (
          <RegisterScreen
            onNavigateToLogin={navigateToLogin}
            onRegister={showChangePasswordModal} // Show password modal after registration
          />
        );
      case "home":
        return <HomeScreen />;
      default:
        return <SplashScreen onFinish={navigateToLogin} />;
    }
  };

  return (
    <PaperProvider>
      {renderScreen()}
      <ChangePasswordModal
        visible={showPasswordModal}
        onPasswordChanged={hideChangePasswordModal}
      />
    </PaperProvider>
  );
}
