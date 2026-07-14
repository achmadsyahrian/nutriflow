import { useTheme } from "@/context/ThemeContext";
import { StyleSheet, Text, View } from "react-native";

export default function HomeHeader() {
  const { colors } = useTheme();
  const styles = getStyles(colors);

  const currentDate = new Date().toLocaleDateString("en-US", {
    weekday: "long",
    month: "long",
    day: "numeric",
  });

  return (
    <View style={styles.container}>
      <Text style={styles.greeting}>Daily Balance 🌿</Text>
      <Text style={styles.date}>{currentDate}</Text>
    </View>
  );
}

const getStyles = (colors: any) =>
  StyleSheet.create({
    container: {
      marginTop: 8,
      marginBottom: 16,
    },
    greeting: {
      fontSize: 22,
      fontWeight: "bold",
      color: colors.text,
    },
    date: {
      fontSize: 13,
      color: colors.textSecondary,
      marginTop: 2,
    },
  });
