import { useTheme } from "@/context/ThemeContext";
import {
  cancelMealReminders,
  requestPermissions,
  scheduleMealReminders,
} from "@/utils/notifications";
import { Ionicons } from "@expo/vector-icons";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { useFocusEffect } from "expo-router";
import { useCallback, useState } from "react";
import { StyleSheet, Switch, Text, View } from "react-native";

const REMINDERS_KEY = "remindersEnabled";

export default function ReminderToggle() {
  const { colors } = useTheme();
  const styles = getStyles(colors);
  const [enabled, setEnabled] = useState(false);

  useFocusEffect(
    useCallback(() => {
      const load = async () => {
        const val = await AsyncStorage.getItem(REMINDERS_KEY);
        setEnabled(val === "true");
      };
      load();
    }, [])
  );

  const toggle = async (value: boolean) => {
    if (value) {
      const granted = await requestPermissions();
      if (!granted) return;

      const savedLunch = await AsyncStorage.getItem("lunchReminderTime") || "13:00";
      const savedDinner = await AsyncStorage.getItem("dinnerReminderTime") || "19:00";
      await scheduleMealReminders(savedLunch, savedDinner);
    } else {
      await cancelMealReminders();
    }
    setEnabled(value);
    await AsyncStorage.setItem(REMINDERS_KEY, value.toString());
  };

  return (
    <View style={styles.card}>
      <View style={styles.leftSection}>
        <View style={styles.iconBg}>
          <Ionicons name="notifications-outline" size={20} color={colors.primary} />
        </View>
        <View>
          <Text style={styles.label}>Meal Reminders</Text>
          <Text style={styles.sublabel}>Get notified to log your meals</Text>
        </View>
      </View>
      <Switch
        value={enabled}
        onValueChange={toggle}
        trackColor={{ false: "#E0E6E2", true: colors.primary + "50" }}
        thumbColor={enabled ? colors.primary : "#9E9E9E"}
      />
    </View>
  );
}

const getStyles = (colors: any) =>
  StyleSheet.create({
    card: {
      backgroundColor: colors.surface,
      borderRadius: 16,
      padding: 16,
      flexDirection: "row",
      justifyContent: "space-between",
      alignItems: "center",
      marginTop: 24,
      shadowColor: "#1e2a22",
      shadowOffset: { width: 0, height: 2 },
      shadowOpacity: 0.05,
      shadowRadius: 8,
      elevation: 2,
    },
    leftSection: {
      flexDirection: "row",
      alignItems: "center",
      gap: 12,
    },
    iconBg: {
      width: 36,
      height: 36,
      borderRadius: 18,
      backgroundColor: colors.primary + "15",
      alignItems: "center",
      justifyContent: "center",
    },
    label: {
      color: colors.text,
      fontSize: 15,
      fontWeight: "600",
    },
    sublabel: {
      color: colors.textSecondary,
      fontSize: 12,
      marginTop: 2,
    },
  });
