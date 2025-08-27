import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  ScrollView,
  TouchableOpacity,
  TextInput,
} from "react-native";
import { StatusBar } from "expo-status-bar";
import { Ionicons } from "@expo/vector-icons";
import { RadioButton, Header, Button } from "../../components";
import DateTimePicker from "@react-native-community/datetimepicker";
import styles from "../../styles/insurance/InsuranceStep3.styles";
import { colors } from "../../styles/theme";

const InsuranceStep3 = ({ onBack, onContinue }) => {
  const [particulars, setParticulars] = useState({
    hectarage: "",
  });

  const [farmLocation, setFarmLocation] = useState({
    sitio: "",
    barangay: "",
    municipality: "",
    province: "",
  });

  const [boundaries, setBoundaries] = useState({
    north: "",
    south: "",
    east: "",
    west: "",
  });

  const [cropDetails, setCropDetails] = useState({
    variety: "",
    plantingMethod: "Direct Seeding",
    dateOfSowing: "",
    dateOfPlanting: "",
    dateOfHarvest: "",
    tenurialStatus: "Owner",
  });

  const [showDatePicker, setShowDatePicker] = useState(false); // New state for date picker
  const [dateField, setDateField] = useState(""); // Track which date field is being edited

  const handleContinue = () => {
    const formData = {
      particulars,
      farmLocation,
      boundaries,
      cropDetails,
    };
    console.log("Step 3 Data:", formData);
    onContinue(formData);
  };

  const isFormValid = () => {
    return (
      particulars.hectarage &&
      farmLocation.sitio &&
      farmLocation.barangay &&
      farmLocation.municipality &&
      farmLocation.province &&
      boundaries.north &&
      boundaries.south &&
      boundaries.east &&
      boundaries.west &&
      cropDetails.variety &&
      cropDetails.dateOfSowing &&
      cropDetails.dateOfPlanting &&
      cropDetails.dateOfHarvest
    );
  };

  const onDateChange = (event, selectedDate) => {
    const currentDate = selectedDate || new Date();
    setShowDatePicker(false); // Hide date picker after selection
    const formattedDate = currentDate.toLocaleDateString("en-GB"); // Format as DD/MM/YYYY
    if (dateField === "dateOfSowing") {
      setCropDetails({ ...cropDetails, dateOfSowing: formattedDate });
    } else if (dateField === "dateOfPlanting") {
      setCropDetails({ ...cropDetails, dateOfPlanting: formattedDate });
    } else if (dateField === "dateOfHarvest") {
      setCropDetails({ ...cropDetails, dateOfHarvest: formattedDate });
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar style="dark" backgroundColor="#F5F5F5" />

      {/* Header */}
      <Header onBack={onBack} title="Application for Insurance" />

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        {/* Particulars Section */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Particulars</Text>

          <View style={styles.inputContainer}>
            <Text style={styles.inputLabel}>Number of Hectarage</Text>
            <TextInput
              style={styles.textInput}
              value={particulars.hectarage}
              onChangeText={(text) =>
                setParticulars({ ...particulars, hectarage: text })
              }
              placeholder="7 ha."
              placeholderTextColor="#999"
            />
          </View>
        </View>

        {/* Farm Location/LSP Section */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Farm Location/LSP</Text>

          <View style={styles.inputContainer}>
            <Text style={styles.inputLabel}>Sitio</Text>
            <TextInput
              style={styles.textInput}
              value={farmLocation.sitio}
              onChangeText={(text) =>
                setFarmLocation({ ...farmLocation, sitio: text })
              }
              placeholder="Kalayaan"
              placeholderTextColor="#999"
            />
          </View>

          <View style={styles.inputContainer}>
            <Text style={styles.inputLabel}>Barangay</Text>
            <TextInput
              style={styles.textInput}
              value={farmLocation.barangay}
              onChangeText={(text) =>
                setFarmLocation({ ...farmLocation, barangay: text })
              }
              placeholder="Carmen"
              placeholderTextColor="#999"
            />
          </View>

          <View style={styles.inputContainer}>
            <Text style={styles.inputLabel}>Municipality</Text>
            <TextInput
              style={styles.textInput}
              value={farmLocation.municipality}
              onChangeText={(text) =>
                setFarmLocation({ ...farmLocation, municipality: text })
              }
              placeholder="Cagayan de Oro"
              placeholderTextColor="#999"
            />
          </View>

          <View style={styles.inputContainer}>
            <Text style={styles.inputLabel}>Province</Text>
            <TextInput
              style={styles.textInput}
              value={farmLocation.province}
              onChangeText={(text) =>
                setFarmLocation({ ...farmLocation, province: text })
              }
              placeholder="Misamis Oriental"
              placeholderTextColor="#999"
            />
          </View>
        </View>

        {/* Boundaries Section */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Boundaries</Text>

          <View style={styles.inputContainer}>
            <Text style={styles.inputLabel}>North</Text>
            <TextInput
              style={styles.textInput}
              value={boundaries.north}
              onChangeText={(text) =>
                setBoundaries({ ...boundaries, north: text })
              }
              placeholder=""
              placeholderTextColor="#999"
            />
          </View>

          <View style={styles.inputContainer}>
            <Text style={styles.inputLabel}>South</Text>
            <TextInput
              style={styles.textInput}
              value={boundaries.south}
              onChangeText={(text) =>
                setBoundaries({ ...boundaries, south: text })
              }
              placeholder=""
              placeholderTextColor="#999"
            />
          </View>

          <View style={styles.inputContainer}>
            <Text style={styles.inputLabel}>East</Text>
            <TextInput
              style={styles.textInput}
              value={boundaries.east}
              onChangeText={(text) =>
                setBoundaries({ ...boundaries, east: text })
              }
              placeholder=""
              placeholderTextColor="#999"
            />
          </View>

          <View style={styles.inputContainer}>
            <Text style={styles.inputLabel}>West</Text>
            <TextInput
              style={styles.textInput}
              value={boundaries.west}
              onChangeText={(text) =>
                setBoundaries({ ...boundaries, west: text })
              }
              placeholder=""
              placeholderTextColor="#999"
            />
          </View>
        </View>

        {/* Variety Section */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Variety</Text>

          <View style={styles.inputContainer}>
            <TextInput
              style={styles.textInput}
              value={cropDetails.variety}
              onChangeText={(text) =>
                setCropDetails({ ...cropDetails, variety: text })
              }
              placeholder=""
              placeholderTextColor="#999"
            />
          </View>
        </View>

        {/* Planting Method Section */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Planting Method</Text>

          <View style={styles.optionsContainer}>
            <View style={styles.horizontalOptionsRow}>
              <RadioButton
                value="Direct Seeding"
                selectedValue={cropDetails.plantingMethod}
                onPress={(value) =>
                  setCropDetails({ ...cropDetails, plantingMethod: value })
                }
                label="Direct Seeding"
              />
              <RadioButton
                value="Transplanting"
                selectedValue={cropDetails.plantingMethod}
                onPress={(value) =>
                  setCropDetails({ ...cropDetails, plantingMethod: value })
                }
                label="Transplanting"
              />
            </View>
          </View>
        </View>

        {/* Date Fields Section */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Date of Sowing</Text>
          <View style={styles.dateInputContainer}>
            <TextInput
              style={styles.dateInput}
              value={cropDetails.dateOfSowing}
              onChangeText={(text) =>
                setCropDetails({ ...cropDetails, dateOfSowing: text })
              }
              placeholder="00/00/0000"
              placeholderTextColor="#999"
              editable={false} // Prevent manual editing
            />
            <TouchableOpacity
              style={styles.calendarIcon}
              onPress={() => {
                setShowDatePicker(true);
                setDateField("dateOfSowing");
              }}
            >
              <Ionicons name="calendar-outline" size={24} color="#666" />
            </TouchableOpacity>
          </View>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Date of Planting</Text>
          <View style={styles.dateInputContainer}>
            <TextInput
              style={styles.dateInput}
              value={cropDetails.dateOfPlanting}
              onChangeText={(text) =>
                setCropDetails({ ...cropDetails, dateOfPlanting: text })
              }
              placeholder="00/00/0000"
              placeholderTextColor="#999"
              editable={false} // Prevent manual editing
            />
            <TouchableOpacity
              style={styles.calendarIcon}
              onPress={() => {
                setShowDatePicker(true);
                setDateField("dateOfPlanting");
              }}
            >
              <Ionicons name="calendar-outline" size={24} color="#666" />
            </TouchableOpacity>
          </View>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Date of Harvest</Text>
          <View style={styles.dateInputContainer}>
            <TextInput
              style={styles.dateInput}
              value={cropDetails.dateOfHarvest}
              onChangeText={(text) =>
                setCropDetails({ ...cropDetails, dateOfHarvest: text })
              }
              placeholder="00/00/0000"
              placeholderTextColor="#999"
              editable={false} // Prevent manual editing
            />
            <TouchableOpacity
              style={styles.calendarIcon}
              onPress={() => {
                setShowDatePicker(true);
                setDateField("dateOfHarvest");
              }}
            >
              <Ionicons name="calendar-outline" size={24} color="#666" />
            </TouchableOpacity>
          </View>
        </View>

        {/* Tenurial Status Section */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Tenurial Status</Text>

          <View style={styles.optionsContainer}>
            <View style={styles.horizontalOptionsRow}>
              <RadioButton
                value="Owner"
                selectedValue={cropDetails.tenurialStatus}
                onPress={(value) =>
                  setCropDetails({ ...cropDetails, tenurialStatus: value })
                }
                label="Owner"
              />
              <RadioButton
                value="Lessee"
                selectedValue={cropDetails.tenurialStatus}
                onPress={(value) =>
                  setCropDetails({ ...cropDetails, tenurialStatus: value })
                }
                label="Lessee"
              />
            </View>
          </View>
        </View>

        {/* Continue Button */}
        <Button
          mode="contained"
          onPress={handleContinue}
          label="Continue"
          disabled={!isFormValid()}
        />
      </ScrollView>

      {/* Bottom Navigation */}
      <View style={styles.bottomNav}>
        <TouchableOpacity>
          <View style={styles.navItem}>
            <Ionicons name="home-outline" size={24} color="#999" />
            <Text style={styles.navText}>Home</Text>
          </View>
        </TouchableOpacity>

        <TouchableOpacity>
          <View style={styles.menuButton}>
            <Ionicons name="apps" size={24} color="white" />
            <Text style={styles.menuText}>Menu</Text>
          </View>
        </TouchableOpacity>

        <TouchableOpacity>
          <View style={styles.navItem}>
            <Ionicons name="person-outline" size={24} color="#999" />
            <Text style={styles.navText}>Account</Text>
          </View>
        </TouchableOpacity>
      </View>

      {showDatePicker && (
        <DateTimePicker
          testID="dateTimePicker"
          value={new Date()} // Default to current date if no value
          mode="date"
          display="default"
          onChange={onDateChange}
        />
      )}
    </SafeAreaView>
  );
};

export default InsuranceStep3;
