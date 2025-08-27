import { StyleSheet } from "react-native";
import { colors } from "../theme";

export default StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F5F5F5",
    paddingHorizontal: 20,
  },
  logoContainer: {
    alignItems: "center",
    marginTop: 60,
    marginBottom: 60,
  },
  logo: {
    width: 200,
    height: 200,
    marginBottom: 12,
  },
  formContainer: {
    flex: 1,
    justifyContent: "flex-start",
    marginTop: -40,
  },
  noteText: {
    fontSize: 12,
    color: colors.textSecondary, // or whatever secondary text color you use
    marginBottom: 20,
    fontStyle: "italic",
    textAlign: "center",
  },
  loginButton: {
    marginTop: 20,
    backgroundColor: "#019039",
    borderRadius: 8,
  },
  loginButtonContent: {
    paddingVertical: 12,
  },
  loginButtonText: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#ffffff",
  },
  registerContainer: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    marginTop: -20,
  },
  registerText: {
    fontSize: 16,
    color: "#666",
  },
  registerLink: {
    fontSize: 16,
    color: "#1976D2",
    fontWeight: "bold",
  },
  supportContainer: {
    alignItems: "center",
    paddingBottom: 40,
    bottom: 20,
  },
  supportText: {
    fontSize: 14,
    color: "#666",
    marginBottom: 4,
  },
  phoneNumber: {
    fontSize: 16,
    color: "#4CAF50",
    fontWeight: "bold",
  },
});
