"use client";

import { appConfig } from "@/lib/config";

/**
 * Parse hex color to RGB values
 */
function hexToRgb(hex: string): { r: number; g: number; b: number } {
  const cleanHex = hex.replace("#", "");
  return {
    r: parseInt(cleanHex.substring(0, 2), 16),
    g: parseInt(cleanHex.substring(2, 4), 16),
    b: parseInt(cleanHex.substring(4, 6), 16),
  };
}

/**
 * Convert RGB to hex
 */
function rgbToHex(r: number, g: number, b: number): string {
  return `#${r.toString(16).padStart(2, "0")}${g.toString(16).padStart(2, "0")}${b.toString(16).padStart(2, "0")}`;
}

/**
 * Lighten a color by a percentage (0-100)
 */
function lightenColor(hex: string, percent: number): string {
  const { r, g, b } = hexToRgb(hex);
  const amount = Math.round(255 * (percent / 100));
  return rgbToHex(
    Math.min(255, r + amount),
    Math.min(255, g + amount),
    Math.min(255, b + amount)
  );
}

/**
 * Darken a color by a percentage (0-100)
 */
function darkenColor(hex: string, percent: number): string {
  const { r, g, b } = hexToRgb(hex);
  const factor = 1 - percent / 100;
  return rgbToHex(
    Math.round(r * factor),
    Math.round(g * factor),
    Math.round(b * factor)
  );
}

/**
 * Create a very light tint of a color (for secondary backgrounds)
 */
function createLightTint(hex: string): string {
  const { r, g, b } = hexToRgb(hex);
  // Mix with white at 85% white
  const mixFactor = 0.15;
  return rgbToHex(
    Math.round(255 - (255 - r) * mixFactor),
    Math.round(255 - (255 - g) * mixFactor),
    Math.round(255 - (255 - b) * mixFactor)
  );
}

/**
 * Create a light version for dark mode
 */
function createDarkModeAccent(hex: string): string {
  // Lighten the color significantly for dark mode
  return lightenColor(hex, 60);
}

/**
 * Injects CSS custom properties based on the app config
 * This allows the accent color to be customized via config
 */
export function ConfigStyles() {
  const accentColor = appConfig.accentColor;
  const darkModeAccent = createDarkModeAccent(accentColor);
  const lightTint = createLightTint(accentColor);
  const darkerAccent = darkenColor(accentColor, 15);

  return (
    <style jsx global>{`
      :root {
        --primary: ${accentColor};
        --primary-foreground: #ffffff;
        --secondary: ${lightTint};
        --secondary-foreground: ${darkerAccent};
        --ring: ${accentColor};
        --chart-1: ${accentColor};
        --chart-2: ${lightTint};
        --chart-5: ${darkerAccent};
      }
      
      .dark {
        --primary: ${darkModeAccent};
        --primary-foreground: #081a1b;
        --secondary: ${darkenColor(accentColor, 40)};
        --secondary-foreground: ${darkModeAccent};
        --ring: ${darkModeAccent};
        --chart-1: ${darkModeAccent};
        --chart-2: ${darkenColor(accentColor, 40)};
        --chart-5: ${darkModeAccent};
      }
    `}</style>
  );
}
