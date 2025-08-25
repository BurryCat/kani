import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  ScrollView,
  TouchableOpacity,
  TextInput,
  Platform,
} from "react-native";
import { StatusBar } from "expo-status-bar";
import { Ionicons } from "@expo/vector-icons";
import DateTimePicker from "@react-native-community/datetimepicker";
import { Header, Button, BottomNav } from "../../components";

const StatusScreen = ({
  onBack,
  onNavigateToOnHold,
  onNavigateToApproved,
  onNavigateToDenied,
  onNavigateToDashboard,
  onNavigateToSettings,
}) => {
  const [selectedDate, setSelectedDate] = useState("06|24|22");
  const [showDatePicker, setShowDatePicker] = useState(false);
  const [date, setDate] = useState(new Date(2022, 5, 24)); // Initialize to match "06|24|22"

  // Sample application data
  const applications = [
    {
      id: 1,
      title: "Insurance for Crops",
      status: "On Hold",
      statusColor: "#FFA726",
      remarks: ["Processing"],
    },
    {
      id: 2,
      title: "Insurance for Crops",
      status: "Approved",
      statusColor: "#4CAF50",
      remarks: [
        "Application has been approved",
        "Please proceed to claim processing",
      ],
    },
    {
      id: 3,
      title: "Insurance for Crops",
      status: "On Hold",
      statusColor: "#FFA726",
      remarks: ["Waiting for additional documents"],
    },
    {
      id: 4,
      title: "Insurance for Crops",
      status: "Denied",
      statusColor: "#EF5350",
      remarks: ["Boundaries don't tally"],
    },
  ];

  const handleRefresh = () => {
    console.log("Refreshing applications...");
    // Add refresh logic here
  };

  const handleApplicationPress = (application) => {
    console.log("Application pressed:", application);
    switch (application.status) {
      case "On Hold":
        if (onNavigateToOnHold) {
          onNavigateToOnHold(application);
        }
        break;
      case "Approved":
        if (onNavigateToApproved) {
          onNavigateToApproved(application);
        }
        break;
      case "Denied":
        if (onNavigateToDenied) {
          onNavigateToDenied(application);
        }
        break;
      default:
        console.log("Unknown status:", application.status);
    }
  };

  const handleDateChange = (event, selected) => {
    const currentDate = selected || date;
    setShowDatePicker(Platform.OS === "ios"); // Keep picker open on iOS until dismissed
    setDate(currentDate);

    // Format date as MM|DD|YY
    const formattedDate = `${(currentDate.getMonth() + 1)
      .toString()
      .padStart(2, "0")}|${currentDate
      .getDate()
      .toString()
      .padStart(2, "0")}|${currentDate.getFullYear().toString().slice(-2)}`;
    setSelectedDate(formattedDate);
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar style="dark" backgroundColor="#F5F5F5" />

      {/* Header */}
      <Header onBack={onBack} title="List of Applications:" />

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        {/* Date of Planting Section */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>DATE OF PLANTING:</Text>

          <View style={styles.dateInputContainer}>
            <TextInput
              style={styles.dateInput}
              value={selectedDate}
              onChangeText={setSelectedDate}
              placeholder="MM|DD|YY"
              placeholderTextColor="#999"
            />
            <TouchableOpacity
              style={styles.calendarIcon}
              onPress={() => setShowDatePicker(true)}
            >
              <Ionicons name="calendar-outline" size={24} color="#666" />
            </TouchableOpacity>
          </View>

          {/* Date Picker */}
          {showDatePicker && (
            <DateTimePicker
              value={date}
              mode="date"
              display={Platform.OS === "ios" ? "inline" : "default"}
              onChange={handleDateChange}
            />
          )}
        </View>

        {/* Applications List */}
        <View style={styles.applicationsContainer}>
          {applications.map((application, index) => (
            <TouchableOpacity
              key={application.id}
              style={styles.applicationCard}
              onPress={() => handleApplicationPress(application)}
              activeOpacity={0.7}
            >
              <View style={styles.applicationContent}>
                <Text style={styles.applicationNumber}>
                  {index + 1}. {application.title}
                </Text>

                <View style={styles.statusContainer}>
                  <View
                    style={[
                      styles.statusBadge,
                      { backgroundColor: application.statusColor },
                    ]}
                  >
                    <Text style={styles.statusText}>{application.status}</Text>
                  </View>

                  <TouchableOpacity style={styles.arrowButton}>
                    <Ionicons name="arrow-forward" size={24} color="#666" />
                  </TouchableOpacity>
                </View>
              </View>
            </TouchableOpacity>
          ))}
        </View>

        {/* Refresh Button */}
        <Button
          mode="contained"
          onPress={handleRefresh}
          label="Refresh"
          style={styles.refreshButtonCustom}
        />
      </ScrollView>

      {/* Bottom Navigation */}
      <BottomNav
        activeTab="applications"
        onNavigateToHome={onNavigateToDashboard}
        onNavigateToApplications={() => {}}
        onNavigateToSettings={onNavigateToSettings}
      />
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F5F5F5",
  },
  content: {
    flex: 1,
    paddingHorizontal: 20,
  },
  section: {
    marginTop: 24,
    marginBottom: 32,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: "800",
    color: "#333",
    marginBottom: 16,
    textAlign: "center",
  },
  dateInputContainer: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "white",
    borderRadius: 8,
    paddingHorizontal: 16,
    paddingVertical: 12,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  dateInput: {
    flex: 1,
    fontSize: 16,
    color: "#333",
    fontWeight: "600",
  },
  calendarIcon: {
    padding: 4,
  },
  applicationsContainer: {
    marginBottom: 32,
  },
  applicationCard: {
    backgroundColor: "white",
    borderRadius: 12,
    marginBottom: 16,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 3,
  },
  applicationContent: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    padding: 20,
  },
  applicationNumber: {
    fontSize: 16,
    fontWeight: "600",
    color: "#333",
    flex: 1,
  },
  statusContainer: {
    flexDirection: "row",
    alignItems: "center",
  },
  statusBadge: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    marginRight: 12,
  },
  statusText: {
    color: "white",
    fontSize: 14,
    fontWeight: "600",
  },
  arrowButton: {
    padding: 4,
  },
  refreshButtonCustom: {
    marginBottom: 32,
  },
});

export default StatusScreen;
