import { useTheme } from "@/context/ThemeContext";
import { Meal } from "@/storage/meals";
import { StyleSheet, Text, View } from "react-native";

type MacroGridProps = {
  meals: Meal[];
};

export default function MacroGrid({ meals }: MacroGridProps) {
  const { colors } = useTheme();
  const styles = getStyles(colors);

  const totals = meals.reduce(
    (acc, meal) => ({
      calories: acc.calories + meal.calories,
      protein: acc.protein + meal.protein,
      carbs: acc.carbs + meal.carbs,
      fat: acc.fat + meal.fat,
    }),
    { calories: 0, protein: 0, carbs: 0, fat: 0 },
  );

  const calGoal = 2000;
  const calPercent = Math.min((totals.calories / calGoal) * 100, 100);

  return (
    <View style={styles.container}>
      {/* Primary Calories Card */}
      <View style={styles.caloriesCard}>
        <View style={styles.calHeader}>
          <Text style={styles.calLabel}>Calories Consumed</Text>
          <Text style={styles.calGoalText}>Goal: {calGoal} kcal</Text>
        </View>
        <Text style={styles.calValue}>
          {totals.calories} <Text style={styles.calUnit}>kcal</Text>
        </Text>
        
        {/* Progress Bar */}
        <View style={styles.progressBarBg}>
          <View style={[styles.progressBarFill, { width: `${calPercent}%` }]} />
        </View>
        <Text style={styles.progressText}>
          {calPercent.toFixed(0)}% of daily goal reached
        </Text>
      </View>

      {/* Secondary Macros Row */}
      <View style={styles.macrosRow}>
        {/* Protein */}
        <View style={styles.macroCol}>
          <View style={[styles.macroIndicator, { backgroundColor: "#4ecdc4" }]} />
          <Text style={styles.macroLabel}>Protein</Text>
          <Text style={styles.macroVal}>{totals.protein}g</Text>
          <Text style={styles.macroGoal}>/ 150g</Text>
        </View>

        {/* Carbs */}
        <View style={styles.macroCol}>
          <View style={[styles.macroIndicator, { backgroundColor: "#ffd93d" }]} />
          <Text style={styles.macroLabel}>Carbs</Text>
          <Text style={styles.macroVal}>{totals.carbs}g</Text>
          <Text style={styles.macroGoal}>/ 250g</Text>
        </View>

        {/* Fat */}
        <View style={styles.macroCol}>
          <View style={[styles.macroIndicator, { backgroundColor: "#6bcb77" }]} />
          <Text style={styles.macroLabel}>Fat</Text>
          <Text style={styles.macroVal}>{totals.fat}g</Text>
          <Text style={styles.macroGoal}>/ 65g</Text>
        </View>
      </View>
    </View>
  );
}

const getStyles = (colors: any) =>
  StyleSheet.create({
    container: {
      gap: 16,
      marginTop: 8,
    },
    caloriesCard: {
      backgroundColor: colors.surface,
      borderRadius: 16,
      padding: 20,
      shadowColor: "#1e2a22",
      shadowOffset: { width: 0, height: 2 },
      shadowOpacity: 0.05,
      shadowRadius: 8,
      elevation: 2,
    },
    calHeader: {
      flexDirection: "row",
      justifyContent: "space-between",
      alignItems: "center",
    },
    calLabel: {
      fontSize: 14,
      color: colors.textSecondary,
      fontWeight: "500",
    },
    calGoalText: {
      fontSize: 12,
      color: colors.textSecondary,
    },
    calValue: {
      fontSize: 36,
      fontWeight: "bold",
      color: colors.text,
      marginVertical: 6,
    },
    calUnit: {
      fontSize: 18,
      fontWeight: "600",
      color: colors.textSecondary,
    },
    progressBarBg: {
      height: 8,
      backgroundColor: "#E0E6E2",
      borderRadius: 4,
      overflow: "hidden",
      marginVertical: 8,
    },
    progressBarFill: {
      height: "100%",
      backgroundColor: colors.primary,
      borderRadius: 4,
    },
    progressText: {
      fontSize: 12,
      color: colors.textSecondary,
    },
    macrosRow: {
      flexDirection: "row",
      justifyContent: "space-between",
      gap: 12,
    },
    macroCol: {
      flex: 1,
      backgroundColor: colors.surface,
      borderRadius: 16,
      padding: 14,
      alignItems: "center",
      shadowColor: "#1e2a22",
      shadowOffset: { width: 0, height: 2 },
      shadowOpacity: 0.05,
      shadowRadius: 8,
      elevation: 2,
    },
    macroIndicator: {
      width: 16,
      height: 4,
      borderRadius: 2,
      marginBottom: 8,
    },
    macroLabel: {
      fontSize: 12,
      color: colors.textSecondary,
      fontWeight: "500",
      marginBottom: 4,
    },
    macroVal: {
      fontSize: 18,
      fontWeight: "bold",
      color: colors.text,
    },
    macroGoal: {
      fontSize: 11,
      color: colors.textSecondary,
      marginTop: 2,
    },
  });
