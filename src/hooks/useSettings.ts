import { ThemeType, useTheme } from "@/context/ThemeContext";
import {
  cancelMealReminders,
  requestPermissions,
  scheduleMealReminders,
} from "@/utils/notifications";
import AsyncStorage from "@react-native-async-storage/async-storage";
import * as Haptics from "expo-haptics";
import { useEffect, useState } from "react";

export function useSettings() {
  const { theme, colors, setTheme, globalStyles } = useTheme();

  // Reminders states
  const [remindersEnabled, setRemindersEnabled] = useState(false);
  const [lunchTime, setLunchTime] = useState("13:00");
  const [dinnerTime, setDinnerTime] = useState("19:00");

  // Custom Time Picker Modal states
  const [pickerVisible, setPickerVisible] = useState(false);
  const [activePickerType, setActivePickerType] = useState<"lunch" | "dinner" | null>(null);
  const [pickerHour, setPickerHour] = useState(12);
  const [pickerMinute, setPickerMinute] = useState(0);

  useEffect(() => {
    const loadSettings = async () => {
      const enabled = await AsyncStorage.getItem("remindersEnabled");
      const savedLunch = await AsyncStorage.getItem("lunchReminderTime") || "13:00";
      const savedDinner = await AsyncStorage.getItem("dinnerReminderTime") || "19:00";

      setRemindersEnabled(enabled === "true");
      setLunchTime(savedLunch);
      setDinnerTime(savedDinner);
    };
    loadSettings();
  }, []);

  const handleThemeChange = (selectedTheme: ThemeType) => {
    setTheme(selectedTheme);
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
  };

  const handleToggleReminders = async (value: boolean) => {
    if (value) {
      const granted = await requestPermissions();
      if (!granted) return;
      await scheduleMealReminders(lunchTime, dinnerTime);
    } else {
      await cancelMealReminders();
    }
    setRemindersEnabled(value);
    await AsyncStorage.setItem("remindersEnabled", value.toString());
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
  };

  const openTimePicker = (type: "lunch" | "dinner") => {
    const timeVal = type === "lunch" ? lunchTime : dinnerTime;
    const [h, m] = timeVal.split(":").map(Number);
    setPickerHour(h);
    setPickerMinute(m);
    setActivePickerType(type);
    setPickerVisible(true);
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
  };

  const saveTimePicker = async () => {
    const formattedHour = String(pickerHour).padStart(2, "0");
    const formattedMinute = String(pickerMinute).padStart(2, "0");
    const newTime = `${formattedHour}:${formattedMinute}`;

    let nextLunch = lunchTime;
    let nextDinner = dinnerTime;

    if (activePickerType === "lunch") {
      setLunchTime(newTime);
      nextLunch = newTime;
      await AsyncStorage.setItem("lunchReminderTime", newTime);
    } else if (activePickerType === "dinner") {
      setDinnerTime(newTime);
      nextDinner = newTime;
      await AsyncStorage.setItem("dinnerReminderTime", newTime);
    }

    if (remindersEnabled) {
      await scheduleMealReminders(nextLunch, nextDinner);
    }

    setPickerVisible(false);
    Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
  };

  const incrementHour = () => {
    setPickerHour((h) => (h + 1) % 24);
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
  };

  const decrementHour = () => {
    setPickerHour((h) => (h - 1 + 24) % 24);
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
  };

  const incrementMinute = () => {
    setPickerMinute((m) => (m + 5) % 60);
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
  };

  const decrementMinute = () => {
    setPickerMinute((m) => (m - 5 + 60) % 60);
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
  };

  const formatTimeToShow = (timeStr: string) => {
    const [h, m] = timeStr.split(":").map(Number);
    const ampm = h >= 12 ? "PM" : "AM";
    const displayHour = h % 12 === 0 ? 12 : h % 12;
    const displayMinute = String(m).padStart(2, "0");
    return `${displayHour}:${displayMinute} ${ampm}`;
  };

  return {
    theme,
    colors,
    globalStyles,
    remindersEnabled,
    lunchTime,
    dinnerTime,
    pickerVisible,
    setPickerVisible,
    activePickerType,
    pickerHour,
    pickerMinute,
    handleThemeChange,
    handleToggleReminders,
    openTimePicker,
    saveTimePicker,
    incrementHour,
    decrementHour,
    incrementMinute,
    decrementMinute,
    formatTimeToShow,
  };
}
