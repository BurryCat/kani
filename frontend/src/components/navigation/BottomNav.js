import React from "react";
import { View, Text, TouchableOpacity, StyleSheet } from "react-native";
import { Ionicons } from "@expo/vector-icons";

const BottomNav = ({
  activeTab = "home",
  onNavigateToHome,
  onNavigateToApplications,
  onNavigateToSettings,
}) => {
  const navItems = [
    {
      id: "home",
      icon: "home-outline",
      activeIcon: "home",
      label: "Home",
      onPress: onNavigateToHome,
    },
    {
      id: "applications",
      icon: "document-text-outline",
      activeIcon: "document-text",
      label: "Applications",
      onPress: onNavigateToApplications,
    },
    {
      id: "settings",
      icon: "settings-outline",
      activeIcon: "settings",
      label: "Settings",
      onPress: onNavigateToSettings,
    },
  ];

  return (
    <View style={styles.bottomNav}>
      {navItems.map((item) => {
        const isActive = activeTab === item.id;
        return (
          <TouchableOpacity
            key={item.id}
            style={styles.navItem}
            onPress={item.onPress}
            activeOpacity={0.7}
          >
            {isActive ? (
              <View style={styles.activeNavItem}>
                <View style={styles.activeIconContainer}>
                  <Ionicons name={item.activeIcon} size={24} color="white" />
                </View>
                <Text style={styles.activeNavText}>{item.label}</Text>
              </View>
            ) : (
              <View style={styles.inactiveNavItem}>
                <Ionicons name={item.icon} size={24} color="#999" />
                <Text style={styles.inactiveNavText}>{item.label}</Text>
              </View>
            )}
          </TouchableOpacity>
        );
      })}
    </View>
  );
};

const styles = StyleSheet.create({
  bottomNav: {
    flexDirection: "row",
    backgroundColor: "white",
    paddingVertical: 12,
    paddingHorizontal: 20,
    alignItems: "center",
    justifyContent: "space-around",
    borderTopWidth: 1,
    borderTopColor: "#E0E0E0",
    paddingTop: 20,
    paddingBottom: 60,
  },
  navItem: {
    alignItems: "center",
    flex: 1,
  },
  activeNavItem: {
    alignItems: "center",
  },
  inactiveNavItem: {
    alignItems: "center",
  },
  activeIconContainer: {
    backgroundColor: "#4CAF50",
    borderRadius: 25,
    padding: 12,
    alignItems: "center",
    justifyContent: "center",
    minWidth: 50,
    marginBottom: 4,
  },
  activeNavText: {
    fontSize: 10,
    color: "#4CAF50",
    marginTop: 2,
    fontWeight: "bold",
  },
  inactiveNavText: {
    fontSize: 12,
    color: "#999",
    marginTop: 4,
  },
});

export default BottomNav;
