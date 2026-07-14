import React, { createContext, useContext, useState, useEffect } from "react";
import { StyleSheet } from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";

export type ThemeType = "green" | "blue" | "orange";

export interface ColorPalette {
  background: string;
  header: string;
  surface: string;
  primary: string;
  text: string;
  textSecondary: string;
  alert: string;
}

const themes: Record<ThemeType, ColorPalette> = {
  green: {
    background: "#F4F7F5",
    header: "#FFFFFF",
    surface: "#FFFFFF",
    primary: "#2E7D32",
    text: "#1E2A22",
    textSecondary: "#607266",
    alert: "#D32F2F",
  },
  blue: {
    background: "#1a1a2e",
    header: "#242444",
    surface: "#2a2a4a",
    primary: "#4fc3f7",
    text: "#ffffff",
    textSecondary: "#a0a0b0",
    alert: "#ff5252",
  },
  orange: {
    background: "#FFFBF7",
    header: "#FFFFFF",
    surface: "#FFFFFF",
    primary: "#E65100",
    text: "#3E2723",
    textSecondary: "#8D6E63",
    alert: "#D32F2F",
  },
};

interface ThemeContextType {
  theme: ThemeType;
  colors: ColorPalette;
  setTheme: (theme: ThemeType) => void;
  globalStyles: any;
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [theme, setSelectedTheme] = useState<ThemeType>("green");

  useEffect(() => {
    const loadTheme = async () => {
      const savedTheme = await AsyncStorage.getItem("appTheme");
      if (savedTheme === "green" || savedTheme === "blue" || savedTheme === "orange") {
        setSelectedTheme(savedTheme);
      }
    };
    loadTheme();
  }, []);

  const setTheme = async (newTheme: ThemeType) => {
    setSelectedTheme(newTheme);
    await AsyncStorage.setItem("appTheme", newTheme);
  };

  const colors = themes[theme];

  const globalStyles = StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: colors.background,
      paddingTop: 60,
      paddingHorizontal: 20,
    },
    title: {
      fontSize: 26,
      fontWeight: "800",
      color: colors.text,
      letterSpacing: -0.5,
    },
    sectionTitle: {
      fontSize: 17,
      fontWeight: "700",
      color: colors.text,
      marginTop: 28,
      marginBottom: 12,
    },
    empty: {
      color: colors.textSecondary,
      fontSize: 14,
      textAlign: "center",
      marginVertical: 20,
    },
    header: {
      flexDirection: "row",
      alignItems: "center",
      justifyContent: "space-between",
      marginBottom: 10,
    },
  });

  return (
    <ThemeContext.Provider value={{ theme, colors, setTheme, globalStyles }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error("useTheme must be used within a ThemeProvider");
  }
  return context;
}
