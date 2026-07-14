import { useTheme } from "@/context/ThemeContext";
import { Ionicons } from "@expo/vector-icons";
import { Modal, StyleSheet, Text, TouchableOpacity, View } from "react-native";

type TimePickerModalProps = {
  visible: boolean;
  activePickerType: "lunch" | "dinner" | null;
  pickerHour: number;
  pickerMinute: number;
  onClose: () => void;
  onSave: () => void;
  onIncrementHour: () => void;
  onDecrementHour: () => void;
  onIncrementMinute: () => void;
  onDecrementMinute: () => void;
};

export default function TimePickerModal({
  visible,
  activePickerType,
  pickerHour,
  pickerMinute,
  onClose,
  onSave,
  onIncrementHour,
  onDecrementHour,
  onIncrementMinute,
  onDecrementMinute,
}: TimePickerModalProps) {
  const { colors } = useTheme();
  const styles = getStyles(colors);

  return (
    <Modal visible={visible} transparent={true} animationType="fade">
      <View style={styles.modalOverlay}>
        <View style={styles.modalCard}>
          <Text style={styles.modalTitle}>
            {activePickerType === "lunch" ? "Set Lunch Time" : "Set Dinner Time"}
          </Text>

          {/* Stepper Controls */}
          <View style={styles.pickerContainer}>
            {/* Hour Column */}
            <View style={styles.pickerColumn}>
              <TouchableOpacity style={styles.stepperBtn} onPress={onIncrementHour}>
                <Ionicons name="chevron-up" size={24} color={colors.primary} />
              </TouchableOpacity>
              <View style={styles.numberBox}>
                <Text style={styles.pickerValue}>
                  {String(pickerHour).padStart(2, "0")}
                </Text>
              </View>
              <TouchableOpacity style={styles.stepperBtn} onPress={onDecrementHour}>
                <Ionicons name="chevron-down" size={24} color={colors.primary} />
              </TouchableOpacity>
              <Text style={styles.stepperLabel}>Hours</Text>
            </View>

            <Text style={styles.colon}>:</Text>

            {/* Minute Column */}
            <View style={styles.pickerColumn}>
              <TouchableOpacity style={styles.stepperBtn} onPress={onIncrementMinute}>
                <Ionicons name="chevron-up" size={24} color={colors.primary} />
              </TouchableOpacity>
              <View style={styles.numberBox}>
                <Text style={styles.pickerValue}>
                  {String(pickerMinute).padStart(2, "0")}
                </Text>
              </View>
              <TouchableOpacity style={styles.stepperBtn} onPress={onDecrementMinute}>
                <Ionicons name="chevron-down" size={24} color={colors.primary} />
              </TouchableOpacity>
              <Text style={styles.stepperLabel}>Minutes</Text>
            </View>
          </View>

          {/* Action buttons */}
          <View style={styles.modalButtonContainer}>
            <TouchableOpacity style={styles.modalBtnCancel} onPress={onClose}>
              <Text style={styles.modalBtnTextCancel}>Cancel</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.modalBtnSave} onPress={onSave}>
              <Text style={styles.modalBtnTextSave}>Save</Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </Modal>
  );
}

const getStyles = (colors: any) =>
  StyleSheet.create({
    modalOverlay: {
      flex: 1,
      backgroundColor: "rgba(0, 0, 0, 0.4)",
      justifyContent: "center",
      alignItems: "center",
      paddingHorizontal: 30,
    },
    modalCard: {
      backgroundColor: colors.surface,
      borderRadius: 20,
      padding: 24,
      width: "100%",
      maxWidth: 300,
      alignItems: "center",
      shadowColor: "#1e2a22",
      shadowOffset: { width: 0, height: 4 },
      shadowOpacity: 0.1,
      shadowRadius: 12,
      elevation: 5,
    },
    modalTitle: {
      fontSize: 18,
      fontWeight: "bold",
      color: colors.text,
      marginBottom: 20,
    },
    pickerContainer: {
      flexDirection: "row",
      alignItems: "center",
      justifyContent: "center",
      gap: 16,
      marginBottom: 24,
    },
    pickerColumn: {
      alignItems: "center",
    },
    stepperBtn: {
      width: 44,
      height: 44,
      borderRadius: 22,
      backgroundColor: colors.primary + "15",
      alignItems: "center",
      justifyContent: "center",
    },
    numberBox: {
      backgroundColor: colors.background,
      width: 60,
      height: 60,
      borderRadius: 12,
      alignItems: "center",
      justifyContent: "center",
      marginVertical: 8,
      borderWidth: 1,
      borderColor: "#E0E6E2",
    },
    pickerValue: {
      fontSize: 28,
      fontWeight: "bold",
      color: colors.text,
    },
    stepperLabel: {
      fontSize: 11,
      color: colors.textSecondary,
      fontWeight: "500",
    },
    colon: {
      fontSize: 32,
      fontWeight: "bold",
      color: colors.text,
      marginTop: -20,
    },
    modalButtonContainer: {
      flexDirection: "row",
      width: "100%",
      gap: 12,
    },
    modalBtnCancel: {
      flex: 1,
      paddingVertical: 12,
      borderRadius: 10,
      backgroundColor: "#F4F7F5",
      borderWidth: 1,
      borderColor: "#E0E6E2",
      alignItems: "center",
    },
    modalBtnTextCancel: {
      color: colors.textSecondary,
      fontWeight: "700",
      fontSize: 14,
    },
    modalBtnSave: {
      flex: 1,
      paddingVertical: 12,
      borderRadius: 10,
      backgroundColor: colors.primary,
      alignItems: "center",
    },
    modalBtnTextSave: {
      color: "#FFFFFF",
      fontWeight: "700",
      fontSize: 14,
    },
  });
