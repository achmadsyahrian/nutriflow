import { useTheme } from "@/context/ThemeContext";
import CopyButton from "@/components/CopyButton";
import MacroGrid from "@/components/MacroGrid";
import RecentMeals from "@/components/RecentMeals";
import ReminderToggle from "@/components/ReminderToggle";
import ShareButton from "@/components/ShareButton";
import WeeklyChart from "@/components/WeeklyChart";
import { getMeals, Meal } from "@/storage/meals";
import { Ionicons } from "@expo/vector-icons";
import { useFocusEffect } from "expo-router";
import * as Haptics from "expo-haptics";
import React, { useCallback, useState } from "react";
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from "react-native";

export default function HomeScreen() {
  const { colors, globalStyles } = useTheme();
  const styles = getStyles(colors);
  
  const [allMeals, setAllMeals] = useState<Meal[]>([]);
  const [selectedDate, setSelectedDate] = useState<Date>(new Date());

  const loadMeals = async () => {
    const data = await getMeals();
    setAllMeals(data);
  };

  useFocusEffect(
    useCallback(() => {
      loadMeals();
    }, []),
  );

  // Helper to format Date into YYYY-MM-DD
  const getLocalDateString = (date: Date) => {
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, "0");
    const day = String(date.getDate()).padStart(2, "0");
    return `${year}-${month}-${day}`;
  };

  // Helper to convert ISO string to YYYY-MM-DD
  const getLocalDateStringFromISO = (isoString: string) => {
    const d = new Date(isoString);
    const year = d.getFullYear();
    const month = String(d.getMonth() + 1).padStart(2, "0");
    const day = String(d.getDate()).padStart(2, "0");
    return `${year}-${month}-${day}`;
  };

  const selectedDateStr = getLocalDateString(selectedDate);
  const todayDateStr = getLocalDateString(new Date());

  // Filter meals for the selected date
  const filteredMeals = allMeals.filter(
    (meal) => getLocalDateStringFromISO(meal.createdAt) === selectedDateStr
  );

  const handlePrevDay = () => {
    const next = new Date(selectedDate);
    next.setDate(next.getDate() - 1);
    setSelectedDate(next);
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
  };

  const handleNextDay = () => {
    if (selectedDateStr === todayDateStr) return;
    const next = new Date(selectedDate);
    next.setDate(next.getDate() + 1);
    setSelectedDate(next);
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
  };

  // Format date display text
  const getDateLabel = () => {
    if (selectedDateStr === todayDateStr) {
      return "Today";
    }
    const yesterday = new Date();
    yesterday.setDate(yesterday.getDate() - 1);
    if (selectedDateStr === getLocalDateString(yesterday)) {
      return "Yesterday";
    }
    return selectedDate.toLocaleDateString("en-US", {
      weekday: "short",
      month: "short",
      day: "numeric",
    });
  };

  const isToday = selectedDateStr === todayDateStr;

  return (
    <ScrollView style={globalStyles.container} showsVerticalScrollIndicator={false}>
      {/* App Header */}
      <View style={globalStyles.header}>
        <Text style={globalStyles.title}>NutriFlow</Text>
        <ShareButton meals={filteredMeals} />
      </View>

      {/* Date Switcher Bar */}
      <View style={styles.dateSelector}>
        <TouchableOpacity style={styles.arrowBtn} onPress={handlePrevDay}>
          <Ionicons name="chevron-back" size={20} color={colors.primary} />
        </TouchableOpacity>
        <Text style={styles.dateLabel}>{getDateLabel()}</Text>
        <TouchableOpacity
          style={[styles.arrowBtn, !isToday ? null : styles.arrowBtnDisabled]}
          onPress={handleNextDay}
          disabled={isToday}
        >
          <Ionicons
            name="chevron-forward"
            size={20}
            color={isToday ? colors.textSecondary + "40" : colors.primary}
          />
        </TouchableOpacity>
      </View>

      {/* Daily Macros Overview */}
      <MacroGrid meals={filteredMeals} />

      {/* Utility buttons */}
      <CopyButton meals={filteredMeals} />
      <ReminderToggle />

      {/* Weekly Trend Analytics Chart */}
      <WeeklyChart meals={allMeals} />

      {/* Selected Day's Logged Meals list */}
      <RecentMeals meals={filteredMeals} onDelete={loadMeals} />
      
      {/* Spacing bottom */}
      <View style={{ height: 40 }} />
    </ScrollView>
  );
}

const getStyles = (colors: any) =>
  StyleSheet.create({
    dateSelector: {
      flexDirection: "row",
      justifyContent: "space-between",
      alignItems: "center",
      backgroundColor: colors.surface,
      borderRadius: 14,
      padding: 12,
      marginTop: 8,
      marginBottom: 16,
      shadowColor: "#1e2a22",
      shadowOffset: { width: 0, height: 2 },
      shadowOpacity: 0.04,
      shadowRadius: 6,
      elevation: 2,
    },
    arrowBtn: {
      width: 36,
      height: 36,
      borderRadius: 18,
      backgroundColor: colors.primary + "15",
      alignItems: "center",
      justifyContent: "center",
    },
    arrowBtnDisabled: {
      backgroundColor: "#E0E6E2",
    },
    dateLabel: {
      fontSize: 16,
      fontWeight: "700",
      color: colors.text,
    },
  });
