import { StyleSheet, Dimensions } from "react-native";
import { colors } from "../theme";

const { width: screenWidth } = Dimensions.get("window");

export default StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f8f9fa",
  },
  content: {
    flex: 1,
    backgroundColor: "#f8f9fa",
  },
  headerInfo: {
    backgroundColor: "white",
    marginHorizontal: 16,
    marginTop: 16,
    padding: 20,
    borderRadius: 12,
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 3.84,
    elevation: 5,
  },
  appName: {
    fontSize: 24,
    fontWeight: "bold",
    color: "#019039",
    marginBottom: 8,
    textAlign: "center",
  },
  lastUpdated: {
    fontSize: 14,
    color: "#666",
    textAlign: "center",
    marginBottom: 16,
    fontStyle: "italic",
  },
  introduction: {
    fontSize: 16,
    color: "#444",
    lineHeight: 24,
    textAlign: "center",
  },
  privacyContainer: {
    marginTop: 16,
  },
  privacySection: {
    backgroundColor: "white",
    marginHorizontal: 16,
    marginBottom: 12,
    padding: 20,
    borderRadius: 12,
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 3.84,
    elevation: 3,
  },
  privacyTitle: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#019039",
    marginBottom: 12,
    lineHeight: 24,
  },
  privacyContent: {
    fontSize: 15,
    color: "#444",
    lineHeight: 22,
    textAlign: "justify",
  },
  footer: {
    marginTop: 24,
    marginHorizontal: 16,
  },
  footerCard: {
    backgroundColor: "#f0f8f0",
    padding: 20,
    borderRadius: 12,
    flexDirection: "row",
    alignItems: "flex-start",
    borderLeftWidth: 4,
    borderLeftColor: colors.primary,
  },
  footerText: {
    flex: 1,
    marginLeft: 16,
  },
  footerTitle: {
    fontSize: 16,
    fontWeight: "bold",
    color: colors.primary,
    marginBottom: 8,
  },
  footerDescription: {
    fontSize: 14,
    color: "#444",
    lineHeight: 20,
  },
  contactFooter: {
    backgroundColor: "white",
    marginHorizontal: 16,
    marginTop: 16,
    padding: 20,
    borderRadius: 12,
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 3.84,
    elevation: 3,
  },
  contactTitle: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#019039",
    marginBottom: 8,
    textAlign: "center",
  },
  contactText: {
    fontSize: 14,
    color: "#666",
    textAlign: "center",
    lineHeight: 20,
  },
});
