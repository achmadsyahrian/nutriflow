import { useTheme } from "@/context/ThemeContext";
import { useAddMeal } from "@/hooks/useAddMeal";
import { Ionicons } from "@expo/vector-icons";
import {
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";

export default function AddMealScreen() {
  const { colors, globalStyles } = useTheme();
  const styles = getStyles(colors);

  const {
    name,
    setName,
    calories,
    setCalories,
    protein,
    setProtein,
    carbs,
    setCarbs,
    fat,
    setFat,
    handleAddMeal,
  } = useAddMeal();

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === "ios" ? "padding" : "height"}
      style={{ flex: 1 }}
    >
      <ScrollView
        style={globalStyles.container}
        contentContainerStyle={{ paddingBottom: 40 }}
        showsVerticalScrollIndicator={false}
      >
        {/* Banner Section */}
        <View style={styles.banner}>
          <View style={styles.iconContainer}>
            <Ionicons name="restaurant-outline" size={32} color={colors.primary} />
          </View>
          <Text style={styles.bannerTitle}>Log a New Meal 🍽️</Text>
          <Text style={styles.bannerSubtitle}>
            Keep track of your nutrients and balance your daily macros
          </Text>
        </View>

        {/* Section 1: General Info Card */}
        <View style={styles.card}>
          <Text style={styles.cardHeader}>General Info</Text>

          <View style={styles.inputGroup}>
            <View style={styles.labelRow}>
              <Ionicons name="fast-food-outline" size={14} color={colors.textSecondary} />
              <Text style={styles.inputLabel}>Meal Name</Text>
            </View>
            <TextInput
              style={styles.input}
              placeholder="e.g. Grilled Chicken Salad"
              placeholderTextColor={colors.textSecondary}
              value={name}
              onChangeText={setName}
            />
          </View>

          <View style={styles.inputGroup}>
            <View style={styles.labelRow}>
              <Ionicons name="flame-outline" size={14} color={colors.textSecondary} />
              <Text style={styles.inputLabel}>Calories (kcal)</Text>
            </View>
            <TextInput
              style={styles.input}
              placeholder="e.g. 450"
              placeholderTextColor={colors.textSecondary}
              keyboardType="numeric"
              value={calories}
              onChangeText={setCalories}
            />
          </View>
        </View>

        {/* Section 2: Macros Card */}
        <View style={styles.card}>
          <Text style={styles.cardHeader}>Macronutrients (Optional)</Text>

          <View style={styles.macroRow}>
            {/* Protein */}
            <View style={styles.macroInputCol}>
              <Text style={[styles.inputLabel, styles.macroLabel]}>Protein (g)</Text>
              <TextInput
                style={styles.input}
                placeholder="0"
                placeholderTextColor={colors.textSecondary}
                keyboardType="numeric"
                value={protein}
                onChangeText={setProtein}
              />
            </View>

            {/* Carbs */}
            <View style={styles.macroInputCol}>
              <Text style={[styles.inputLabel, styles.macroLabel]}>Carbs (g)</Text>
              <TextInput
                style={styles.input}
                placeholder="0"
                placeholderTextColor={colors.textSecondary}
                keyboardType="numeric"
                value={carbs}
                onChangeText={setCarbs}
              />
            </View>

            {/* Fat */}
            <View style={styles.macroInputCol}>
              <Text style={[styles.inputLabel, styles.macroLabel]}>Fat (g)</Text>
              <TextInput
                style={styles.input}
                placeholder="0"
                placeholderTextColor={colors.textSecondary}
                keyboardType="numeric"
                value={fat}
                onChangeText={setFat}
              />
            </View>
          </View>
        </View>

        {/* Action Button */}
        <TouchableOpacity style={styles.button} onPress={handleAddMeal}>
          <Ionicons name="checkmark-circle-outline" size={20} color="#FFFFFF" />
          <Text style={styles.buttonText}>Log Meal</Text>
        </TouchableOpacity>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const getStyles = (colors: any) =>
  StyleSheet.create({
    banner: {
      alignItems: "center",
      marginVertical: 20,
    },
    iconContainer: {
      width: 64,
      height: 64,
      borderRadius: 32,
      backgroundColor: colors.primary + "15", // dynamic soft primary background
      alignItems: "center",
      justifyContent: "center",
      marginBottom: 12,
    },
    bannerTitle: {
      fontSize: 22,
      fontWeight: "bold",
      color: colors.text,
    },
    bannerSubtitle: {
      fontSize: 13,
      color: colors.textSecondary,
      textAlign: "center",
      marginTop: 6,
      paddingHorizontal: 20,
      lineHeight: 18,
    },
    card: {
      backgroundColor: colors.surface,
      borderRadius: 16,
      padding: 16,
      marginBottom: 16,
      shadowColor: "#1e2a22",
      shadowOffset: { width: 0, height: 2 },
      shadowOpacity: 0.05,
      shadowRadius: 8,
      elevation: 2,
    },
    cardHeader: {
      fontSize: 15,
      fontWeight: "700",
      color: colors.text,
      marginBottom: 16,
      borderBottomWidth: 1,
      borderBottomColor: "#E0E6E2",
      paddingBottom: 8,
    },
    inputGroup: {
      marginBottom: 14,
    },
    labelRow: {
      flexDirection: "row",
      alignItems: "center",
      gap: 6,
      marginBottom: 6,
    },
    inputLabel: {
      fontSize: 12,
      fontWeight: "600",
      color: colors.textSecondary,
    },
    input: {
      backgroundColor: colors.background, // dynamic background
      color: colors.text,
      padding: 14,
      borderRadius: 10,
      fontSize: 15,
      borderWidth: 1,
      borderColor: "#E0E6E2",
    },
    macroRow: {
      flexDirection: "row",
      gap: 12,
    },
    macroInputCol: {
      flex: 1,
    },
    macroLabel: {
      marginBottom: 6,
      textAlign: "center",
    },
    button: {
      backgroundColor: colors.primary,
      padding: 16,
      borderRadius: 12,
      alignItems: "center",
      justifyContent: "center",
      flexDirection: "row",
      gap: 8,
      marginTop: 10,
      shadowColor: colors.primary,
      shadowOffset: { width: 0, height: 4 },
      shadowOpacity: 0.15,
      shadowRadius: 8,
      elevation: 3,
    },
    buttonText: {
      color: "#FFFFFF",
      fontSize: 16,
      fontWeight: "bold",
    },
  });
