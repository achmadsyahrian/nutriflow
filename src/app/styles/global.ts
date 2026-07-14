import { StyleSheet } from "react-native";

export const colors = {
  background: "#F4F7F5",     // Light minty fresh background
  header: "#FFFFFF",
  surface: "#FFFFFF",        // White cards
  primary: "#2E7D32",        // Vegetable Forest Green
  text: "#1E2A22",           // Deep dark green-gray text
  textSecondary: "#607266",  // Gray-green secondary text
  alert: "#D32F2F",          // Soft red
};

export const globalStyles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
    paddingTop: 60,
    paddingHorizontal: 20,
  },
  title: {
    fontSize: 26,
    fontWeight: "800",
    color: colors.text,
    letterSpacing: -0.5,
  },
  sectionTitle: {
    fontSize: 17,
    fontWeight: "700",
    color: colors.text,
    marginTop: 28,
    marginBottom: 12,
  },
  empty: {
    color: colors.textSecondary,
    fontSize: 14,
    textAlign: "center",
    marginVertical: 20,
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 10,
  },
});
