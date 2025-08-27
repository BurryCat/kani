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
  appInfoCard: {
    backgroundColor: "white",
    marginHorizontal: 16,
    marginTop: 16,
    padding: 24,
    borderRadius: 16,
    alignItems: "center",
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 3.84,
    elevation: 5,
  },
  logoContainer: {
    backgroundColor: "#f0f8f0",
    padding: 20,
    borderRadius: 50,
    marginBottom: 16,
  },
  appName: {
    fontSize: 28,
    fontWeight: "bold",
    color: "#019039",
    marginBottom: 4,
  },
  appTagline: {
    fontSize: 16,
    color: "#666",
    marginBottom: 12,
    textAlign: "center",
  },
  version: {
    fontSize: 16,
    color: "#444",
    fontWeight: "600",
    marginBottom: 4,
  },
  buildNumber: {
    fontSize: 14,
    color: "#999",
  },
  sectionCard: {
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
  sectionTitle: {
    fontSize: 20,
    fontWeight: "bold",
    color: "#019039",
    marginBottom: 12,
  },
  subsectionTitle: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#019039",
    marginTop: 16,
    marginBottom: 8,
  },
  sectionContent: {
    fontSize: 15,
    color: "#444",
    lineHeight: 22,
    textAlign: "justify",
  },
  featuresList: {
    marginTop: 8,
  },
  featureItem: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 10,
  },
  featureText: {
    fontSize: 15,
    color: "#444",
    marginLeft: 12,
    flex: 1,
  },
  contactContainer: {
    marginTop: 8,
  },
  contactItem: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 12,
    paddingHorizontal: 4,
    borderBottomWidth: 1,
    borderBottomColor: "#f0f0f0",
  },
  contactIcon: {
    backgroundColor: "#f0f8f0",
    padding: 8,
    borderRadius: 8,
    marginRight: 12,
  },
  contactInfo: {
    flex: 1,
  },
  contactTitle: {
    fontSize: 16,
    fontWeight: "600",
    color: "#333",
  },
  contactSubtitle: {
    fontSize: 14,
    color: "#666",
    marginTop: 2,
  },
  legalLinks: {
    marginTop: 12,
    padding: 16,
    backgroundColor: "#f8f9fa",
    borderRadius: 8,
  },
  legalText: {
    fontSize: 14,
    color: "#666",
    lineHeight: 20,
  },
  techInfoCard: {
    backgroundColor: "#f0f8f0",
    marginHorizontal: 16,
    marginTop: 16,
    padding: 20,
    borderRadius: 12,
    borderLeftWidth: 4,
    borderLeftColor: colors.primary,
  },
  techTitle: {
    fontSize: 18,
    fontWeight: "bold",
    color: colors.primary,
    marginBottom: 12,
  },
  techDetails: {
    marginTop: 8,
  },
  techItem: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 8,
  },
  techLabel: {
    fontSize: 14,
    color: "#666",
    flex: 1,
  },
  techValue: {
    fontSize: 14,
    color: "#333",
    fontWeight: "500",
    flex: 1,
    textAlign: "right",
  },
  footer: {
    backgroundColor: "white",
    marginHorizontal: 16,
    marginTop: 16,
    padding: 20,
    borderRadius: 12,
    alignItems: "center",
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 3.84,
    elevation: 3,
  },
  footerText: {
    fontSize: 14,
    fontWeight: "600",
    color: "#019039",
    textAlign: "center",
    marginBottom: 4,
  },
  footerSubtext: {
    fontSize: 12,
    color: "#666",
    textAlign: "center",
  },
});
