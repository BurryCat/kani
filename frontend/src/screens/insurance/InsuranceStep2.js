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
import styles from "../../styles/insurance/InsuranceStep2.styles";
import { colors } from "../../styles/theme";

const InsuranceStep2 = ({ onBack, onContinue }) => {
  const [firstName, setFirstName] = useState("");
  const [middleName, setMiddleName] = useState("");
  const [lastName, setLastName] = useState("");
  const [address, setAddress] = useState("");
  const [barangay, setBarangay] = useState("");
  const [municipality, setMunicipality] = useState("");
  const [province, setProvince] = useState("");
  const [cellphone, setCellphone] = useState("");
  const [gender, setGender] = useState("");
  const [dateOfBirth, setDateOfBirth] = useState("");
  const [age, setAge] = useState("");
  const [pwd, setPwd] = useState("");
  const [pwdDetails, setPwdDetails] = useState("");
  const [indigenous, setIndigenous] = useState("");
  const [indigenousDetails, setIndigenousDetails] = useState("");
  const [civilStatus, setCivilStatus] = useState("");
  const [spouseName, setSpouseName] = useState("");
  const [beneficiaryName, setBeneficiaryName] = useState("");
  const [beneficiaryAge, setBeneficiaryAge] = useState("");
  const [beneficiaryRelationship, setBeneficiaryRelationship] = useState("");
  const [showDatePicker, setShowDatePicker] = useState(false); // New state for date picker

  const handleContinue = () => {
    const formData = {
      firstName,
      middleName,
      lastName,
      address,
      barangay,
      municipality,
      province,
      cellphone,
      gender,
      dateOfBirth,
      age,
      pwd,
      pwdDetails,
      indigenous,
      indigenousDetails,
      civilStatus,
      spouseName,
      beneficiaryName,
      beneficiaryAge,
      beneficiaryRelationship,
    };
    console.log("Step 2 Data:", formData);
    onContinue(formData);
  };

  const isFormValid = firstName && lastName && gender && civilStatus;

  const onDateChange = (event, selectedDate) => {
    const currentDate = selectedDate || new Date();
    setShowDatePicker(false); // Hide date picker after selection
    setDateOfBirth(currentDate.toLocaleDateString("en-GB")); // Format as DD/MM/YYYY
    // Optionally calculate age based on date of birth
    const birthDate = new Date(currentDate);
    const today = new Date();
    let calculatedAge = today.getFullYear() - birthDate.getFullYear();
    const monthDiff = today.getMonth() - birthDate.getMonth();
    if (
      monthDiff < 0 ||
      (monthDiff === 0 && today.getDate() < birthDate.getDate())
    ) {
      calculatedAge--;
    }
    setAge(calculatedAge.toString());
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar style="dark" backgroundColor="#F5F5F5" />

      {/* Header */}
      <Header onBack={onBack} title="Application for Insurance" />

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        {/* The Farmer Section */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>The Farmer</Text>
        </View>

        {/* Personal Information */}
        <View style={styles.inputSection}>
          <Text style={styles.inputLabel}>First Name</Text>
          <TextInput
            style={styles.textInput}
            value={firstName}
            onChangeText={setFirstName}
            placeholder="Juan"
            placeholderTextColor="#999"
          />
        </View>

        <View style={styles.inputSection}>
          <Text style={styles.inputLabel}>Middle Name</Text>
          <TextInput
            style={styles.textInput}
            value={middleName}
            onChangeText={setMiddleName}
            placeholder="Carlos"
            placeholderTextColor="#999"
          />
        </View>

        <View style={styles.inputSection}>
          <Text style={styles.inputLabel}>Last Name</Text>
          <TextInput
            style={styles.textInput}
            value={lastName}
            onChangeText={setLastName}
            placeholder="Dela Cruz"
            placeholderTextColor="#999"
          />
        </View>

        <View style={styles.inputSection}>
          <Text style={styles.inputLabel}>No. & Street / Sitio</Text>
          <TextInput
            style={styles.textInput}
            value={address}
            onChangeText={setAddress}
            placeholder="Kalayaan St."
            placeholderTextColor="#999"
          />
        </View>

        <View style={styles.inputSection}>
          <Text style={styles.inputLabel}>Barangay</Text>
          <TextInput
            style={styles.textInput}
            value={barangay}
            onChangeText={setBarangay}
            placeholder="Carmen"
            placeholderTextColor="#999"
          />
        </View>

        <View style={styles.inputSection}>
          <Text style={styles.inputLabel}>Municipality</Text>
          <TextInput
            style={styles.textInput}
            value={municipality}
            onChangeText={setMunicipality}
            placeholder="Cagayan de Oro"
            placeholderTextColor="#999"
          />
        </View>

        <View style={styles.inputSection}>
          <Text style={styles.inputLabel}>Province</Text>
          <TextInput
            style={styles.textInput}
            value={province}
            onChangeText={setProvince}
            placeholder="Misamis Oriental"
            placeholderTextColor="#999"
          />
        </View>

        <View style={styles.inputSection}>
          <Text style={styles.inputLabel}>Cellphone Number</Text>
          <TextInput
            style={styles.textInput}
            value={cellphone}
            onChangeText={setCellphone}
            placeholder="+639 123 456 789"
            placeholderTextColor="#999"
            keyboardType="phone-pad"
          />
        </View>

        {/* Gender Section */}
        <View style={styles.section}>
          <Text style={styles.inputLabel}>Gender</Text>
          <View style={styles.optionsContainer}>
            <View style={styles.horizontalOptionsRow}>
              <RadioButton
                value="Male"
                selectedValue={gender}
                onPress={setGender}
                label="Male"
              />
              <RadioButton
                value="Female"
                selectedValue={gender}
                onPress={setGender}
                label="Female"
              />
            </View>
          </View>
        </View>

        {/* Date of Birth */}
        <View style={styles.inputSection}>
          <Text style={styles.inputLabel}>Date of Birth</Text>
          <View style={styles.dateInputContainer}>
            <TextInput
              style={styles.textInput}
              value={dateOfBirth}
              onChangeText={setDateOfBirth}
              placeholder="DD/MM/YYYY"
              placeholderTextColor="#999"
              editable={false} // Prevent manual editing
            />
            <TouchableOpacity
              style={styles.dateIcon}
              onPress={() => setShowDatePicker(true)} // Show date picker on press
            >
              <Ionicons name="calendar-outline" size={24} color="#666" />
            </TouchableOpacity>
          </View>
        </View>

        {showDatePicker && (
          <DateTimePicker
            testID="dateTimePicker"
            value={dateOfBirth ? new Date(dateOfBirth) : new Date()}
            mode="date"
            display="default"
            onChange={onDateChange}
          />
        )}

        <View style={styles.inputSection}>
          <Text style={styles.inputLabel}>Age</Text>
          <TextInput
            style={styles.textInput}
            value={age}
            onChangeText={setAge}
            placeholder="25"
            placeholderTextColor="#999"
            keyboardType="numeric"
            editable={false} // Optional: Lock age if calculated from date
          />
        </View>

        {/* PWD Section */}
        <View style={styles.section}>
          <Text style={styles.inputLabel}>PWD:</Text>
          <View style={styles.optionsContainer}>
            <View style={styles.horizontalOptionsRow}>
              <RadioButton
                value="Yes"
                selectedValue={pwd}
                onPress={setPwd}
                label="Yes"
              />
              <RadioButton
                value="No"
                selectedValue={pwd}
                onPress={setPwd}
                label="No"
              />
            </View>
          </View>
        </View>

        {/* PWD Details */}
        {pwd === "Yes" && (
          <View style={styles.inputSection}>
            <Text style={styles.inputLabel}>If yes, please specify:</Text>
            <TextInput
              style={styles.textInput}
              value={pwdDetails}
              onChangeText={setPwdDetails}
              placeholder="Please specify disability"
              placeholderTextColor="#999"
            />
          </View>
        )}

        {/* Indigenous People Section */}
        <View style={styles.section}>
          <Text style={styles.inputLabel}>Indigenous People:</Text>
          <View style={styles.optionsContainer}>
            <View style={styles.horizontalOptionsRow}>
              <RadioButton
                value="Yes"
                selectedValue={indigenous}
                onPress={setIndigenous}
                label="Yes"
              />
              <RadioButton
                value="No"
                selectedValue={indigenous}
                onPress={setIndigenous}
                label="No"
              />
            </View>
          </View>
        </View>

        {/* Indigenous Details */}
        {indigenous === "Yes" && (
          <View style={styles.inputSection}>
            <Text style={styles.inputLabel}>If yes, please specify:</Text>
            <TextInput
              style={styles.textInput}
              value={indigenousDetails}
              onChangeText={setIndigenousDetails}
              placeholder="Please specify indigenous group"
              placeholderTextColor="#999"
            />
          </View>
        )}

        {/* Civil Status Section */}
        <View style={styles.section}>
          <Text style={styles.inputLabel}>Civil Status:</Text>
          <View style={styles.optionsContainer}>
            <View style={styles.horizontalOptionsRow}>
              <RadioButton
                value="Single"
                selectedValue={civilStatus}
                onPress={setCivilStatus}
                label="Single"
              />
              <RadioButton
                value="Married"
                selectedValue={civilStatus}
                onPress={setCivilStatus}
                label="Married"
              />
            </View>
            <View style={styles.horizontalOptionsRow}>
              <RadioButton
                value="Widow/er"
                selectedValue={civilStatus}
                onPress={setCivilStatus}
                label="Widow/er"
              />
              <RadioButton
                value="Separated"
                selectedValue={civilStatus}
                onPress={setCivilStatus}
                label="Separated"
              />
            </View>
          </View>
        </View>

        {/* Spouse Name */}
        {(civilStatus === "Married" || civilStatus === "Separated") && (
          <View style={styles.inputSection}>
            <Text style={styles.inputLabel}>If married, Name of Spouse:</Text>
            <TextInput
              style={styles.textInput}
              value={spouseName}
              onChangeText={setSpouseName}
              placeholder="Enter spouse name"
              placeholderTextColor="#999"
            />
          </View>
        )}

        {/* Legal Beneficiaries */}
        <View style={styles.inputSection}>
          <Text style={styles.inputLabel}>Name of Legal Beneficiaries:</Text>
          <TextInput
            style={styles.textInput}
            value={beneficiaryName}
            onChangeText={setBeneficiaryName}
            placeholder="Enter beneficiary name"
            placeholderTextColor="#999"
          />
        </View>

        {/* Beneficiary Details Row */}
        <View style={styles.beneficiaryRow}>
          <View style={styles.beneficiaryColumn}>
            <Text style={styles.inputLabel}>Age</Text>
            <TextInput
              style={styles.textInput}
              value={beneficiaryAge}
              onChangeText={setBeneficiaryAge}
              placeholder="25"
              placeholderTextColor="#999"
              keyboardType="numeric"
            />
          </View>
          <View style={styles.beneficiaryColumn}>
            <Text style={styles.inputLabel}>Relationship</Text>
            <TextInput
              style={styles.textInput}
              value={beneficiaryRelationship}
              onChangeText={setBeneficiaryRelationship}
              placeholder="Child"
              placeholderTextColor="#999"
            />
          </View>
        </View>

        {/* Continue Button */}
        <Button
          mode="contained"
          onPress={handleContinue}
          label="Continue"
          disabled={!isFormValid}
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
    </SafeAreaView>
  );
};

export default InsuranceStep2;
