export const themes = {
  classic: {
    primaryColor: "#2563eb",
    secondaryColor: "#64748b",
    accentColor: "#dc2626",
    fontFamily: "Inter, sans-serif"
  },
  
  luxury: {
    primaryColor: "#1f2937",
    secondaryColor: "#6b7280",
    accentColor: "#d97706",
    fontFamily: "Playfair Display, serif"
  },
  
  modern: {
    primaryColor: "#0ea5e9",
    secondaryColor: "#64748b",
    accentColor: "#f59e0b",
    fontFamily: "Poppins, sans-serif"
  },
  
  warm: {
    primaryColor: "#dc2626",
    secondaryColor: "#78716c",
    accentColor: "#f59e0b",
    fontFamily: "Inter, sans-serif"
  },
  
  professional: {
    primaryColor: "#059669",
    secondaryColor: "#6b7280",
    accentColor: "#2563eb",
    fontFamily: "Inter, sans-serif"
  }
};

export function applyTheme(themeName, framework) {
  if (!themes[themeName]) {
    console.warn(`Theme "${themeName}" not found`);
    return;
  }
  
  framework.updateConfig({
    branding: themes[themeName]
  });
}