import { useTheme } from "@/context/ThemeContext";
import React, { createContext, useContext, useState } from "react";
import { Modal, StyleSheet, Text, TouchableOpacity, View } from "react-native";

export type AlertButton = {
  text: string;
  onPress?: () => void;
  style?: "default" | "cancel" | "destructive";
};

type AlertContextType = {
  showAlert: (
    title: string,
    message?: string,
    buttons?: AlertButton[]
  ) => void;
};

const AlertContext = createContext<AlertContextType | undefined>(undefined);

export function useAlert() {
  const context = useContext(AlertContext);
  if (!context) {
    throw new Error("useAlert must be used within an AlertProvider");
  }
  return context;
}

interface AlertProviderProps {
  children: React.ReactNode;
}

export function AlertProvider({ children }: AlertProviderProps) {
  const { colors } = useTheme();
  const [visible, setVisible] = useState(false);
  const [title, setTitle] = useState("");
  const [message, setMessage] = useState("");
  const [buttons, setButtons] = useState<AlertButton[]>([]);

  const styles = getStyles(colors);

  const showAlert = (
    alertTitle: string,
    alertMessage = "",
    alertButtons?: AlertButton[]
  ) => {
    setTitle(alertTitle);
    setMessage(alertMessage);

    if (alertButtons && alertButtons.length > 0) {
      setButtons(alertButtons);
    } else {
      // Default fallback "OK" button
      setButtons([{ text: "OK" }]);
    }

    setVisible(true);
  };

  const handleButtonPress = (btn: AlertButton) => {
    setVisible(false);
    if (btn.onPress) {
      btn.onPress();
    }
  };

  // Determine flex direction of button container
  const isTwoButtons = buttons.length === 2;
  const buttonContainerStyle = isTwoButtons
    ? styles.buttonRow
    : styles.buttonColumn;

  return (
    <AlertContext.Provider value={{ showAlert }}>
      {children}

      <Modal visible={visible} transparent={true} animationType="fade">
        <View style={styles.overlay}>
          <View style={styles.card}>
            {/* Title */}
            <Text style={styles.title}>{title}</Text>

            {/* Message */}
            {message ? <Text style={styles.message}>{message}</Text> : null}

            {/* Buttons */}
            <View style={[styles.buttonContainer, buttonContainerStyle]}>
              {buttons.map((btn, index) => {
                // Button type styles
                let buttonStyle: any = styles.btnDefault;
                let textStyle: any = styles.btnTextDefault;

                if (btn.style === "cancel") {
                  buttonStyle = styles.btnCancel;
                  textStyle = styles.btnTextCancel;
                } else if (btn.style === "destructive") {
                  buttonStyle = styles.btnDestructive;
                  textStyle = styles.btnTextDestructive;
                }

                return (
                  <TouchableOpacity
                    key={index}
                    style={[
                      styles.btnBase,
                      buttonStyle,
                      isTwoButtons ? { flex: 1 } : null,
                    ]}
                    onPress={() => handleButtonPress(btn)}
                  >
                    <Text style={[styles.btnTextBase, textStyle]}>
                      {btn.text}
                    </Text>
                  </TouchableOpacity>
                );
              })}
            </View>
          </View>
        </View>
      </Modal>
    </AlertContext.Provider>
  );
}

const getStyles = (colors: any) =>
  StyleSheet.create({
    overlay: {
      flex: 1,
      backgroundColor: "rgba(0, 0, 0, 0.4)",
      justifyContent: "center",
      alignItems: "center",
      paddingHorizontal: 30,
    },
    card: {
      backgroundColor: colors.surface,
      borderRadius: 16,
      padding: 20,
      width: "100%",
      maxWidth: 320,
      alignItems: "center",
      shadowColor: "#1e2a22",
      shadowOffset: { width: 0, height: 4 },
      shadowOpacity: 0.1,
      shadowRadius: 12,
      elevation: 5,
    },
    title: {
      fontSize: 18,
      fontWeight: "bold",
      color: colors.text,
      textAlign: "center",
      marginBottom: 8,
    },
    message: {
      fontSize: 14,
      color: colors.textSecondary,
      textAlign: "center",
      lineHeight: 19,
      marginBottom: 20,
    },
    buttonContainer: {
      width: "100%",
      gap: 10,
    },
    buttonRow: {
      flexDirection: "row",
      justifyContent: "space-between",
    },
    buttonColumn: {
      flexDirection: "column",
    },
    btnBase: {
      paddingVertical: 12,
      borderRadius: 10,
      alignItems: "center",
      justifyContent: "center",
    },
    btnTextBase: {
      fontSize: 14,
      fontWeight: "700",
    },
    // Default button style (Green primary)
    btnDefault: {
      backgroundColor: colors.primary,
    },
    btnTextDefault: {
      color: "#FFFFFF",
    },
    // Cancel button style (Soft grey)
    btnCancel: {
      backgroundColor: "#F4F7F5",
      borderWidth: 1,
      borderColor: "#E0E6E2",
    },
    btnTextCancel: {
      color: colors.textSecondary,
    },
    // Destructive button style (Red accent)
    btnDestructive: {
      backgroundColor: colors.alert,
    },
    btnTextDestructive: {
      color: "#FFFFFF",
    },
  });
