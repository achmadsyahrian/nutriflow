import { useState } from "react";
import { router } from "expo-router";
import * as Haptics from "expo-haptics";
import { addMeal } from "@/storage/meals";
import { useAlert } from "@/context/AlertContext";

export function useAddMeal() {
  const { showAlert } = useAlert();
  const [name, setName] = useState("");
  const [calories, setCalories] = useState("");
  const [protein, setProtein] = useState("");
  const [carbs, setCarbs] = useState("");
  const [fat, setFat] = useState("");

  const handleAddMeal = async () => {
    if (!name || !calories) {
      showAlert("Error", "Please enter a meal name and calories.");
      return;
    }

    await addMeal({
      name,
      calories: Number(calories),
      protein: Number(protein) || 0,
      carbs: Number(carbs) || 0,
      fat: Number(fat) || 0,
    });

    setName("");
    setCalories("");
    setProtein("");
    setCarbs("");
    setFat("");

    Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
    showAlert("Success", "Meal added successfully!");

    router.push("/");
  };

  return {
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
  };
}
