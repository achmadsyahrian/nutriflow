import { useTheme } from "@/context/ThemeContext";
import { Meal } from "@/storage/meals";
import React from "react";
import { StyleSheet, Text, View } from "react-native";

type WeeklyChartProps = {
  meals: Meal[];
};

export default function WeeklyChart({ meals }: WeeklyChartProps) {
  const { colors } = useTheme();
  const styles = getStyles(colors);

  const daysOfWeek = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
  const maxCal = 2500;
  const goalCal = 2000;
  const chartHeight = 120; // max height of the bar container

  // Helper to convert ISO string to local YYYY-MM-DD
  const getLocalDateString = (isoString: string) => {
    const d = new Date(isoString);
    const year = d.getFullYear();
    const month = String(d.getMonth() + 1).padStart(2, "0");
    const date = String(d.getDate()).padStart(2, "0");
    return `${year}-${month}-${date}`;
  };

  // Generate last 7 days metrics
  const weeklyData = [];
  for (let i = 6; i >= 0; i--) {
    const d = new Date();
    d.setDate(d.getDate() - i);
    const year = d.getFullYear();
    const month = String(d.getMonth() + 1).padStart(2, "0");
    const date = String(d.getDate()).padStart(2, "0");
    const dateString = `${year}-${month}-${date}`;

    // Filter meals for this local date
    const dailyCal = meals
      .filter((meal) => getLocalDateString(meal.createdAt) === dateString)
      .reduce((sum, meal) => sum + meal.calories, 0);

    weeklyData.push({
      dayLabel: daysOfWeek[d.getDay()],
      calories: dailyCal,
      isToday: i === 0,
    });
  }

  // Position of the daily goal line (80% from bottom on 2500 max scale)
  const goalLineY = chartHeight - (goalCal / maxCal) * chartHeight;

  return (
    <View style={styles.card}>
      <Text style={styles.chartTitle}>Weekly Calorie Intake</Text>
      <Text style={styles.chartSubtitle}>Last 7 days calorie trends</Text>

      {/* Chart Wrapper */}
      <View style={styles.chartWrapper}>
        {/* Goal Indicator Line */}
        <View style={[styles.goalLine, { top: goalLineY, borderColor: colors.primary + "70" }]} />
        <Text style={[styles.goalLabel, { top: goalLineY - 14, color: colors.primary }]}>
          Goal: {goalCal}
        </Text>

        <View style={styles.barsContainer}>
          {weeklyData.map((data, index) => {
            const fillHeight = Math.min((data.calories / maxCal) * chartHeight, chartHeight);

            return (
              <View key={index} style={styles.barCol}>
                {/* Calorie Text above the bar */}
                <Text style={[styles.calText, data.isToday ? styles.calTextActive : null]}>
                  {data.calories > 0
                    ? data.calories >= 1000
                      ? `${(data.calories / 1000).toFixed(1)}k`
                      : data.calories
                    : "-"}
                </Text>

                {/* Vertical Bar Container */}
                <View style={styles.barOuter}>
                  <View
                    style={[
                      styles.barInner,
                      {
                        height: fillHeight,
                        backgroundColor: data.isToday
                          ? colors.primary
                          : colors.primary + "60",
                      },
                    ]}
                  />
                </View>

                {/* Day Label */}
                <Text style={[styles.dayLabel, data.isToday ? styles.dayLabelActive : null]}>
                  {data.dayLabel}
                </Text>
              </View>
            );
          })}
        </View>
      </View>
    </View>
  );
}

const getStyles = (colors: any) =>
  StyleSheet.create({
    card: {
      backgroundColor: colors.surface,
      borderRadius: 16,
      padding: 16,
      marginTop: 20,
      shadowColor: "#1e2a22",
      shadowOffset: { width: 0, height: 2 },
      shadowOpacity: 0.05,
      shadowRadius: 8,
      elevation: 2,
    },
    chartTitle: {
      fontSize: 15,
      fontWeight: "700",
      color: colors.text,
    },
    chartSubtitle: {
      fontSize: 12,
      color: colors.textSecondary,
      marginTop: 2,
      marginBottom: 20,
    },
    chartWrapper: {
      height: 165,
      position: "relative",
      justifyContent: "flex-end",
    },
    goalLine: {
      position: "absolute",
      left: 0,
      right: 0,
      borderTopWidth: 1.5,
      borderStyle: "dashed",
      zIndex: 1,
    },
    goalLabel: {
      position: "absolute",
      right: 4,
      fontSize: 10,
      fontWeight: "700",
      zIndex: 2,
    },
    barsContainer: {
      flexDirection: "row",
      justifyContent: "space-between",
      alignItems: "flex-end",
      width: "100%",
      paddingHorizontal: 4,
    },
    barCol: {
      alignItems: "center",
      flex: 1,
    },
    calText: {
      fontSize: 9,
      color: colors.textSecondary,
      fontWeight: "500",
      marginBottom: 6,
    },
    calTextActive: {
      fontWeight: "bold",
      color: colors.primary,
    },
    barOuter: {
      width: 14,
      height: 120,
      backgroundColor: "#E0E6E2",
      borderRadius: 7,
      overflow: "hidden",
      justifyContent: "flex-end",
    },
    barInner: {
      width: "100%",
      borderRadius: 7,
    },
    dayLabel: {
      fontSize: 11,
      color: colors.textSecondary,
      marginTop: 8,
      fontWeight: "500",
    },
    dayLabelActive: {
      color: colors.text,
      fontWeight: "700",
    },
  });
