import { StyleSheet } from "react-native";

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
  input: {
    marginBottom: 16,
    backgroundColor: "white",
  },
  inputContent: {
    fontSize: 16,
    color: "#000000",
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
});
