import { StyleSheet, Dimensions } from "react-native";
import { colors, spacing, typography } from "../../styles/theme";

const { width } = Dimensions.get("window");

export default StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.white,
    alignItems: "center",
    paddingHorizontal: spacing.lg,
  },
  logoContainer: {
    alignItems: "center",
    marginTop: 200,
  },
  logo: {
    width: 300,
    height: 300,
  },
  appName: {
    fontSize: 40,
    fontWeight: typography.weights.bold,
    color: "#019039", // Green color from the logo
    letterSpacing: -1,
    top: -60,
  },
  taglineContainer: {
    position: "absolute",
    bottom: spacing.xxl, // Pin tagline to bottom
    alignItems: "center",
    width: width - spacing.lg * 2, // Match container padding
  },
  tagline: {
    fontSize: typography.sizes.xs,
    color: "#666666",
    textAlign: "center",
    letterSpacing: 1,
    fontWeight: typography.weights.medium,
    lineHeight: 18,
  },
});
