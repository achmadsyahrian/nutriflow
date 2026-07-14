import { useTheme } from "@/context/ThemeContext";
import MealItem from "@/components/MealItem";
import { clearAllMeals, getMeals, Meal } from "@/storage/meals";
import { Ionicons } from "@expo/vector-icons";
import { useFocusEffect } from "expo-router";
import { useCallback, useState } from "react";
import { Alert, ScrollView, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { useAlert } from "@/context/AlertContext";

export default function AllMealsScreen() {
  const { colors, globalStyles } = useTheme();
  const styles = getStyles(colors);
  const [meals, setMeals] = useState<Meal[]>([]);
  const { showAlert } = useAlert();

  const loadMeals = async () => {
    const data = await getMeals();
    setMeals(data);
  };

  const handleClearAll = () => {
    if (meals.length === 0) return;

    showAlert(
      "Clear All Meals",
      "Are you sure you want to delete all logged meals? This action cannot be undone.",
      [
        { text: "Cancel", style: "cancel" },
        {
          text: "Clear All",
          style: "destructive",
          onPress: async () => {
            await clearAllMeals();
            loadMeals();
          },
        },
      ]
    );
  };

  useFocusEffect(
    useCallback(() => {
      loadMeals();
    }, []),
  );

  const totalCalories = meals.reduce((sum, m) => sum + m.calories, 0);
  const avgCalories = meals.length > 0 ? Math.round(totalCalories / meals.length) : 0;

  return (
    <ScrollView
      style={globalStyles.container}
      contentContainerStyle={{ paddingBottom: 40 }}
      showsVerticalScrollIndicator={false}
    >
      {/* Header Section */}
      <View style={globalStyles.header}>
        <View>
          <Text style={globalStyles.title}>All Meals</Text>
          <Text style={styles.subtitle}>{meals.length} meals logged</Text>
        </View>
        {meals.length > 0 && (
          <TouchableOpacity style={styles.clearButton} onPress={handleClearAll}>
            <Ionicons name="trash-outline" size={16} color={colors.alert} />
            <Text style={styles.clearButtonText}>Clear All</Text>
          </TouchableOpacity>
        )}
      </View>

      {meals.length > 0 && (
        /* Analytics Summary Card */
        <View style={styles.summaryCard}>
          <View style={styles.summaryItem}>
            <Text style={styles.summaryLabel}>Total Calories</Text>
            <Text style={styles.summaryValue}>{totalCalories} kcal</Text>
          </View>
          <View style={styles.summaryDivider} />
          <View style={styles.summaryItem}>
            <Text style={styles.summaryLabel}>Avg / Meal</Text>
            <Text style={styles.summaryValue}>{avgCalories} kcal</Text>
          </View>
        </View>
      )}

      {/* List Container */}
      <View style={{ marginTop: meals.length > 0 ? 20 : 40 }}>
        {meals.length === 0 ? (
          <View style={styles.emptyState}>
            <View style={styles.emptyIconBg}>
              <Ionicons name="receipt-outline" size={40} color={colors.textSecondary} />
            </View>
            <Text style={styles.emptyTitle}>History is Empty</Text>
            <Text style={styles.emptySubtitle}>
              Meals you log will be shown here. Go to the "Add Meal" tab to record your first meal!
            </Text>
          </View>
        ) : (
          meals.map((meal) => (
            <MealItem
              key={meal.id}
              id={meal.id}
              name={meal.name}
              calories={meal.calories}
              protein={meal.protein}
              carbs={meal.carbs}
              fat={meal.fat}
              onDelete={loadMeals}
            />
          ))
        )}
      </View>
    </ScrollView>
  );
}

const getStyles = (colors: any) =>
  StyleSheet.create({
    subtitle: {
      fontSize: 13,
      color: colors.textSecondary,
      marginTop: 2,
    },
    clearButton: {
      flexDirection: "row",
      alignItems: "center",
      gap: 4,
      backgroundColor: colors.alert + "15", // dynamic soft red background
      paddingVertical: 8,
      paddingHorizontal: 12,
      borderRadius: 8,
    },
    clearButtonText: {
      color: colors.alert,
      fontSize: 12,
      fontWeight: "600",
    },
    summaryCard: {
      backgroundColor: colors.surface,
      borderRadius: 16,
      padding: 16,
      flexDirection: "row",
      alignItems: "center",
      marginTop: 20,
      shadowColor: "#1e2a22",
      shadowOffset: { width: 0, height: 2 },
      shadowOpacity: 0.05,
      shadowRadius: 8,
      elevation: 2,
    },
    summaryItem: {
      flex: 1,
      alignItems: "center",
    },
    summaryLabel: {
      fontSize: 12,
      color: colors.textSecondary,
      fontWeight: "500",
    },
    summaryValue: {
      fontSize: 18,
      fontWeight: "bold",
      color: colors.text,
      marginTop: 4,
    },
    summaryDivider: {
      width: 1,
      height: 30,
      backgroundColor: "#E0E6E2",
    },
    emptyState: {
      alignItems: "center",
      justifyContent: "center",
      paddingHorizontal: 30,
      marginTop: 60,
    },
    emptyIconBg: {
      width: 80,
      height: 80,
      borderRadius: 40,
      backgroundColor: colors.surface, // dynamic surface background
      alignItems: "center",
      justifyContent: "center",
      marginBottom: 16,
      shadowColor: "#1e2a22",
      shadowOffset: { width: 0, height: 4 },
      shadowOpacity: 0.05,
      shadowRadius: 10,
      elevation: 2.5,
    },
    emptyTitle: {
      fontSize: 18,
      fontWeight: "bold",
      color: colors.text,
      marginBottom: 8,
    },
    emptySubtitle: {
      fontSize: 13,
      color: colors.textSecondary,
      textAlign: "center",
      lineHeight: 18,
    },
  });
