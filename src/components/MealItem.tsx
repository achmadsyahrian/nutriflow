import { useTheme } from "@/context/ThemeContext";
import { deleteMeal } from "@/storage/meals";
import * as Haptics from "expo-haptics";
import { useAlert } from "@/context/AlertContext";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";

type MealItemProps = {
  id: string;
  name: string;
  calories: number;
  protein: number;
  carbs: number;
  fat: number;
  onDelete: () => void;
};

export default function MealItem({
  id,
  name,
  calories,
  protein,
  carbs,
  fat,
  onDelete,
}: MealItemProps) {
  const { colors } = useTheme();
  const { showAlert } = useAlert();
  const styles = getStyles(colors);

  const handleLongPress = () => {
    showAlert("Delete Meal", `Are you sure you want to delete "${name}"?`, [
      { text: "Cancel", style: "cancel" },
      {
        text: "Delete",
        style: "destructive",
        onPress: async () => {
          await deleteMeal(id);
          Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
          onDelete();
        },
      },
    ]);
  };

  return (
    <TouchableOpacity style={styles.container} onLongPress={handleLongPress}>
      <View style={styles.leftCol}>
        <View style={styles.iconBg}>
          <Text style={styles.iconText}>🥗</Text>
        </View>
        <View>
          <Text style={styles.name}>{name}</Text>
          <Text style={styles.macros}>
            {protein}g P • {carbs}g C • {fat}g F
          </Text>
        </View>
      </View>
      <View style={styles.rightCol}>
        <Text style={styles.caloriesVal}>{calories}</Text>
        <Text style={styles.caloriesLabel}>kcal</Text>
      </View>
    </TouchableOpacity>
  );
}

const getStyles = (colors: any) =>
  StyleSheet.create({
    container: {
      backgroundColor: colors.surface,
      borderRadius: 16,
      padding: 16,
      marginBottom: 12,
      flexDirection: "row",
      justifyContent: "space-between",
      alignItems: "center",
      shadowColor: "#1e2a22",
      shadowOffset: { width: 0, height: 1 },
      shadowOpacity: 0.04,
      shadowRadius: 6,
      elevation: 1.5,
    },
    leftCol: {
      flexDirection: "row",
      alignItems: "center",
      gap: 12,
      flex: 1,
    },
    iconBg: {
      width: 40,
      height: 40,
      borderRadius: 20,
      backgroundColor: colors.background, // dynamic background
      alignItems: "center",
      justifyContent: "center",
    },
    iconText: {
      fontSize: 20,
    },
    name: {
      fontSize: 15,
      fontWeight: "600",
      color: colors.text,
    },
    macros: {
      fontSize: 12,
      color: colors.textSecondary,
      marginTop: 3,
    },
    rightCol: {
      alignItems: "flex-end",
    },
    caloriesVal: {
      fontSize: 18,
      fontWeight: "bold",
      color: colors.primary,
    },
    caloriesLabel: {
      fontSize: 10,
      color: colors.textSecondary,
      fontWeight: "500",
    },
  });
