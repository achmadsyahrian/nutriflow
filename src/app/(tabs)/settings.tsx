import { useSettings } from "@/hooks/useSettings";
import TimePickerModal from "@/components/TimePickerModal";
import { Ionicons } from "@expo/vector-icons";
import {
  ScrollView,
  StyleSheet,
  Switch,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

export default function SettingsScreen() {
  const {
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
  } = useSettings();

  const styles = getStyles(colors);

  return (
    <ScrollView style={globalStyles.container} showsVerticalScrollIndicator={false}>
      {/* Header Section */}
      <View style={globalStyles.header}>
        <View>
          <Text style={globalStyles.title}>Settings</Text>
          <Text style={styles.subtitle}>Personalize your NutriFlow experience</Text>
        </View>
      </View>

      {/* Section 1: Themes */}
      <Text style={styles.sectionHeader}>Select Theme</Text>

      <View style={styles.themeList}>
        {/* Veggie Green */}
        <TouchableOpacity
          style={[
            styles.cardItem,
            theme === "green" ? { borderColor: colors.primary, borderWidth: 2 } : { borderColor: "transparent", borderWidth: 2 },
          ]}
          onPress={() => handleThemeChange("green")}
        >
          <View style={styles.cardLeft}>
            <View style={[styles.colorPreview, { backgroundColor: "#2E7D32" }]} />
            <View>
              <Text style={[styles.cardTitle, { color: colors.text }]}>Veggie Green</Text>
              <Text style={styles.cardDesc}>Fresh mint light interface</Text>
            </View>
          </View>
          {theme === "green" && (
            <Ionicons name="checkmark-circle" size={24} color={colors.primary} />
          )}
        </TouchableOpacity>

        {/* Midnight Blue */}
        <TouchableOpacity
          style={[
            styles.cardItem,
            theme === "blue" ? { borderColor: colors.primary, borderWidth: 2 } : { borderColor: "transparent", borderWidth: 2 },
          ]}
          onPress={() => handleThemeChange("blue")}
        >
          <View style={styles.cardLeft}>
            <View style={[styles.colorPreview, { backgroundColor: "#4fc3f7" }]} />
            <View>
              <Text style={[styles.cardTitle, { color: colors.text }]}>Midnight Blue</Text>
              <Text style={styles.cardDesc}>Sleek dark interface</Text>
            </View>
          </View>
          {theme === "blue" && (
            <Ionicons name="checkmark-circle" size={24} color={colors.primary} />
          )}
        </TouchableOpacity>

        {/* Sunset Orange */}
        <TouchableOpacity
          style={[
            styles.cardItem,
            theme === "orange" ? { borderColor: colors.primary, borderWidth: 2 } : { borderColor: "transparent", borderWidth: 2 },
          ]}
          onPress={() => handleThemeChange("orange")}
        >
          <View style={styles.cardLeft}>
            <View style={[styles.colorPreview, { backgroundColor: "#E65100" }]} />
            <View>
              <Text style={[styles.cardTitle, { color: colors.text }]}>Sunset Orange</Text>
              <Text style={styles.cardDesc}>Warm orange light interface</Text>
            </View>
          </View>
          {theme === "orange" && (
            <Ionicons name="checkmark-circle" size={24} color={colors.primary} />
          )}
        </TouchableOpacity>
      </View>

      {/* Section 2: Meal Reminders */}
      <Text style={styles.sectionHeader}>Meal Reminders</Text>

      <View style={styles.cardGroup}>
        {/* Toggle Reminders Row */}
        <View style={styles.settingRow}>
          <View style={styles.settingRowLeft}>
            <View style={styles.iconBg}>
              <Ionicons name="notifications-outline" size={20} color={colors.primary} />
            </View>
            <View>
              <Text style={[styles.settingLabel, { color: colors.text }]}>Enable Reminders</Text>
              <Text style={styles.settingDesc}>Get scheduled push notifications</Text>
            </View>
          </View>
          <Switch
            value={remindersEnabled}
            onValueChange={handleToggleReminders}
            trackColor={{ false: "#E0E6E2", true: colors.primary + "50" }}
            thumbColor={remindersEnabled ? colors.primary : "#9E9E9E"}
          />
        </View>

        {/* Dynamic Schedule Time Picker Rows */}
        {remindersEnabled && (
          <>
            <View style={styles.divider} />

            {/* Lunch Time Selector */}
            <TouchableOpacity
              style={styles.timeRow}
              onPress={() => openTimePicker("lunch")}
            >
              <View style={styles.settingRowLeft}>
                <View style={styles.iconBg}>
                  <Ionicons name="sunny-outline" size={20} color={colors.primary} />
                </View>
                <Text style={[styles.settingLabel, { color: colors.text }]}>Lunch Reminder</Text>
              </View>
              <View style={styles.timeSelectBtn}>
                <Text style={styles.timeSelectBtnText}>{formatTimeToShow(lunchTime)}</Text>
                <Ionicons name="chevron-forward" size={16} color={colors.textSecondary} />
              </View>
            </TouchableOpacity>

            <View style={styles.divider} />

            {/* Dinner Time Selector */}
            <TouchableOpacity
              style={styles.timeRow}
              onPress={() => openTimePicker("dinner")}
            >
              <View style={styles.settingRowLeft}>
                <View style={styles.iconBg}>
                  <Ionicons name="moon-outline" size={20} color={colors.primary} />
                </View>
                <Text style={[styles.settingLabel, { color: colors.text }]}>Dinner Reminder</Text>
              </View>
              <View style={styles.timeSelectBtn}>
                <Text style={styles.timeSelectBtnText}>{formatTimeToShow(dinnerTime)}</Text>
                <Ionicons name="chevron-forward" size={16} color={colors.textSecondary} />
              </View>
            </TouchableOpacity>
          </>
        )}
      </View>

      {/* App Info footer */}
      <View style={styles.footer}>
        <Text style={styles.footerText}>NutriFlow v1.0.0</Text>
        <Text style={styles.footerSubtext}>Offline-first Macro & Calorie Tracker</Text>
      </View>

      {/* Stepper Time Picker Modal Component */}
      <TimePickerModal
        visible={pickerVisible}
        activePickerType={activePickerType}
        pickerHour={pickerHour}
        pickerMinute={pickerMinute}
        onClose={() => setPickerVisible(false)}
        onSave={saveTimePicker}
        onIncrementHour={incrementHour}
        onDecrementHour={decrementHour}
        onIncrementMinute={incrementMinute}
        onDecrementMinute={decrementMinute}
      />
    </ScrollView>
  );
}

const getStyles = (colors: any) =>
  StyleSheet.create({
    subtitle: {
      fontSize: 13,
      color: colors.textSecondary,
      marginTop: 2,
      marginBottom: 10,
    },
    sectionHeader: {
      fontSize: 14,
      fontWeight: "700",
      color: colors.textSecondary,
      marginTop: 24,
      marginBottom: 12,
      textTransform: "uppercase",
      letterSpacing: 0.5,
    },
    themeList: {
      gap: 12,
    },
    cardItem: {
      flexDirection: "row",
      justifyContent: "space-between",
      alignItems: "center",
      padding: 16,
      borderRadius: 16,
      backgroundColor: colors.surface,
      shadowColor: "#1e2a22",
      shadowOffset: { width: 0, height: 2 },
      shadowOpacity: 0.04,
      shadowRadius: 6,
      elevation: 2,
    },
    cardLeft: {
      flexDirection: "row",
      alignItems: "center",
      gap: 14,
    },
    colorPreview: {
      width: 32,
      height: 32,
      borderRadius: 16,
    },
    cardTitle: {
      fontSize: 15,
      fontWeight: "600",
    },
    cardDesc: {
      fontSize: 12,
      color: colors.textSecondary,
      marginTop: 2,
    },
    cardGroup: {
      backgroundColor: colors.surface,
      borderRadius: 16,
      paddingHorizontal: 16,
      shadowColor: "#1e2a22",
      shadowOffset: { width: 0, height: 2 },
      shadowOpacity: 0.04,
      shadowRadius: 6,
      elevation: 2,
    },
    settingRow: {
      flexDirection: "row",
      justifyContent: "space-between",
      alignItems: "center",
      paddingVertical: 16,
    },
    settingRowLeft: {
      flexDirection: "row",
      alignItems: "center",
      gap: 12,
      flex: 1,
    },
    iconBg: {
      width: 36,
      height: 36,
      borderRadius: 18,
      backgroundColor: colors.primary + "15",
      alignItems: "center",
      justifyContent: "center",
    },
    settingLabel: {
      fontSize: 15,
      fontWeight: "600",
    },
    settingDesc: {
      fontSize: 12,
      color: colors.textSecondary,
      marginTop: 2,
    },
    divider: {
      height: 1,
      backgroundColor: "#E0E6E2",
      width: "100%",
    },
    timeRow: {
      flexDirection: "row",
      justifyContent: "space-between",
      alignItems: "center",
      paddingVertical: 16,
    },
    timeSelectBtn: {
      flexDirection: "row",
      alignItems: "center",
      gap: 6,
    },
    timeSelectBtnText: {
      fontSize: 14,
      fontWeight: "600",
      color: colors.primary,
    },
    footer: {
      marginTop: 50,
      marginBottom: 30,
      alignItems: "center",
      gap: 4,
    },
    footerText: {
      fontSize: 13,
      fontWeight: "600",
      color: colors.textSecondary,
    },
    footerSubtext: {
      fontSize: 11,
      color: "#9E9E9E",
    },
  });
