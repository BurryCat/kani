import { StyleSheet, Dimensions } from "react-native";
import { colors, spacing, typography } from "../../styles/theme";

const { width, height } = Dimensions.get("window");

export default StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  header: {
    backgroundColor: colors.success,
    height: height * 0.35,
    borderBottomLeftRadius: width * 0.5,
    borderBottomRightRadius: width * 0.5,
    transform: [{ scaleX: 1.5 }],
    position: "relative",
  },
  headerContent: {
    position: "absolute",
    top: 60,
    left: 0,
    right: 0,
    alignItems: "center",
    transform: [{ scaleX: 0.67 }],
  },
  welcomeText: {
    fontSize: typography.sizes.xxxl,
    fontWeight: typography.weights.bold,
    color: colors.white,
    marginBottom: spacing.xs,
    alignSelf: "flex-start",
    marginTop: spacing.xl,
    marginLeft: spacing.lg,
  },
  questionText: {
    fontSize: typography.sizes.xl,
    fontWeight: typography.weights.bold,
    color: colors.white,
    opacity: 0.9,
    alignSelf: "flex-start",
    marginLeft: spacing.lg,
  },
  content: {
    flex: 1,
    paddingHorizontal: spacing.lg,
    marginTop: -80,
  },
  cardsContainer: {
    flexDirection: "row",
    justifyContent: "center",
    marginTop: 160,
  },
  card: {
    width: (width - 60) / 2,
    height: 180,
    borderRadius: 16,
    padding: spacing.md,
    justifyContent: "flex-start",
    alignItems: "center",
    elevation: 4,
    shadowColor: colors.black,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    marginHorizontal: spacing.sm,
    paddingTop: spacing.lg,
  },
  insuranceCard: {
    backgroundColor: colors.success,
  },
  statusCard: {
    backgroundColor: colors.blue,
  },
  cardIconContainer: {
    height: 60,
    marginBottom: spacing.sm,
    alignItems: "center",
    justifyContent: "center",
  },
  cardTitle: {
    color: colors.white,
    fontSize: 16,
    fontWeight: typography.weights.bold,
    textAlign: "center",
    lineHeight: 20,
  },
});
