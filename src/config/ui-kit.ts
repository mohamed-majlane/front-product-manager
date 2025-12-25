import { createUiKit } from '@cod-network/ui-kit'

export const uiKit = createUiKit({
    theme: {
        default: 'customTheme',
        themes: {
            customTheme: {
                dark: false,
                colors: {
                    // 🎨 Elegant Indigo & Coral Light Theme
                    default: "#6366F1",        // Indigo - modern & sophisticated
                    primary: "#6366F1",        // Indigo - main brand color
                    "primary-foreground": "#EEF2FF", // Soft indigo tint for text
                    "primary-shade": "#4338CA",      // Deep indigo for gradients
                    secondary: "#EC4899",      // Pink/Fuchsia - vibrant accent
                    success: "#10B981",        // Emerald green
                    info: "#8B5CF6",           // Violet
                    warning: "#F59E0B",        // Amber
                    danger: "#EF4444",         // Red
                    light: "#FFFFFF",
                    dark: "#1E1B4B",           // Dark indigo
                    background: "#FAFBFF",     // Very subtle blue-white
                    surface: "#FFFFFF",
                    "on-primary": "#FFFFFF",
                    "on-secondary": "#FFFFFF",
                    "on-background": "#1E1B4B",
                    "on-surface": "#312E81",   // Dark indigo text
                    muted: "#F5F3FF",          // Soft violet tint for muted backgrounds
                    "muted-foreground": "#6B7280", // Gray text for muted content
                    input: "#F5F3FF",          // Soft violet tint
                    border: "#E0E7FF",         // Light indigo border
                },
                variables: {
                    'border-color': '#818CF8',
                    'border-opacity': 0.15,
                    'high-emphasis-opacity': 0.92,
                    'medium-emphasis-opacity': 0.68,
                    'disabled-opacity': 0.38,
                    'idle-opacity': 0.04,
                    'hover-opacity': 0.10,
                    'focus-opacity': 0.14,
                    'selected-opacity': 0.18,
                    'activated-opacity': 0.26,
                    'pressed-opacity': 0.34,
                    'dragged-opacity': 0.18,
                    'theme-kbd': '#1A1625',
                    'theme-on-kbd': '#C7D2FE',
                    'theme-code': '#1A1625',
                    'theme-on-code': '#A5B4FC',
                    'btn-padding': '2px',
                },
            },
            darkCustomTheme: {
                dark: true,
                colors: {
                    // 🌙 Luxurious Dark Indigo Theme
                    default: "#818CF8",        // Bright indigo for dark mode
                    primary: "#818CF8",        // Lighter indigo for contrast
                    "primary-foreground": "#1E1B4B", // Deep indigo for contrast
                    "primary-shade": "#6366F1",      // Rich indigo for gradients
                    secondary: "#F472B6",      // Bright pink for dark backgrounds
                    success: "#34D399",        // Bright emerald
                    info: "#A78BFA",           // Bright violet
                    warning: "#FBBF24",        // Bright amber
                    danger: "#FB7185",         // Soft rose red
                    light: "#E0E7FF",          // Light indigo for text
                    dark: "#0F0D1A",           // Very dark purple-black
                    background: "#0F0D1A",     // Deep space dark
                    surface: "#1A1625",        // Elevated dark purple surface
                    "on-primary": "#1E1B4B",   // Dark text on light primary
                    "on-secondary": "#FFFFFF", // White text on pink
                    "on-background": "#E0E7FF", // Light indigo text
                    "on-surface": "#C7D2FE",   // Soft indigo text on surfaces
                    muted: "#1E1B4B",          // Dark indigo for muted backgrounds
                    "muted-foreground": "#C7CBD4", // Light gray for muted text
                    input: "#151221",          // Darker input background
                    border: "#312E81",         // Indigo border
                },
                variables: {
                    'border-color': '#818CF8',
                    'border-opacity': 0.15,
                    'high-emphasis-opacity': 0.92,
                    'medium-emphasis-opacity': 0.68,
                    'disabled-opacity': 0.38,
                    'idle-opacity': 0.04,
                    'hover-opacity': 0.10,
                    'focus-opacity': 0.14,
                    'selected-opacity': 0.18,
                    'activated-opacity': 0.26,
                    'pressed-opacity': 0.34,
                    'dragged-opacity': 0.18,
                    'theme-kbd': '#1A1625',
                    'theme-on-kbd': '#C7D2FE',
                    'theme-code': '#1A1625',
                    'theme-on-code': '#A5B4FC',
                    'btn-padding': '2px',
                },
            },
        }
    }
})