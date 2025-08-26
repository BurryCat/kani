import { StyleSheet } from "react-native";

export default StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#ffffff",
  },
  content: {
    flex: 1,
    paddingHorizontal: 20,
  },
  section: {
    marginTop: 24,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: "800",
    color: "#4CAF50",
    marginBottom: 5,
  },
  optionsContainer: {
    backgroundColor: "transparent",
    borderRadius: 8,
    padding: 0,
  },
  horizontalOptionsRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    paddingVertical: 8,
    marginLeft: -6,
  },
  inputContainer: {
    marginBottom: 20,
  },
  inputLabel: {
    fontSize: 16,
    color: "#333",
    marginTop: 10,
    marginBottom: 8,
    fontWeight: "500",
  },
  textInput: {
    borderWidth: 1,
    borderColor: "#E0E0E0",
    borderRadius: 8,
    paddingHorizontal: 16,
    paddingVertical: 12,
    fontSize: 16,
    color: "#333",
    backgroundColor: "#FAFAFA",
  },
  dateInputContainer: {
    position: "relative",
    marginBottom: 16,
  },
  dateInput: {
    borderWidth: 1,
    borderColor: "#E0E0E0",
    borderRadius: 8,
    paddingHorizontal: 16,
    paddingVertical: 12,
    paddingRight: 50, // Ensure space for the icon
    fontSize: 16,
    color: "#333",
    backgroundColor: "#FAFAFA",
  },
  calendarIcon: {
    position: "absolute",
    right: 16,
    top: 4,
    padding: 8, // Add padding to increase touchable area
  },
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
  navText: {
    fontSize: 12,
    color: "#999",
    marginTop: 4,
  },
  menuButton: {
    backgroundColor: "#4CAF50",
    borderRadius: 25,
    padding: 12,
    alignItems: "center",
    justifyContent: "center",
    minWidth: 50,
  },
  menuText: {
    fontSize: 10,
    color: "white",
    marginTop: 2,
    fontWeight: "bold",
  },
});
