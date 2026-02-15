// Helper to apply theme color to CSS variables
// Converts hex color to OKLCH and updates primary color tokens

function hexToRgb(hex: string): { r: number; g: number; b: number } | null {
  const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
  return result
    ? {
        r: parseInt(result[1], 16) / 255,
        g: parseInt(result[2], 16) / 255,
        b: parseInt(result[3], 16) / 255,
      }
    : null;
}

function rgbToOklch(r: number, g: number, b: number): { l: number; c: number; h: number } {
  // Simplified conversion - for production, use a proper color library
  // This is a basic approximation
  const l = 0.2126 * r + 0.7152 * g + 0.0722 * b;
  const a = 0.5 * (r - g);
  const bVal = 0.5 * (r + g - 2 * b);
  const c = Math.sqrt(a * a + bVal * bVal);
  let h = Math.atan2(bVal, a) * (180 / Math.PI);
  if (h < 0) h += 360;

  return { l: l * 0.9, c: c * 0.4, h };
}

export function applyThemeColor(hexColor: string): void {
  const rgb = hexToRgb(hexColor);
  if (!rgb) {
    console.error('Invalid hex color:', hexColor);
    return;
  }

  const oklch = rgbToOklch(rgb.r, rgb.g, rgb.b);
  
  // Apply to light mode
  const lightL = Math.max(0.5, Math.min(0.7, oklch.l + 0.1));
  const lightC = Math.max(0.1, Math.min(0.25, oklch.c));
  document.documentElement.style.setProperty('--primary', `${lightL} ${lightC} ${oklch.h}`);
  document.documentElement.style.setProperty('--ring', `${lightL} ${lightC} ${oklch.h}`);
  document.documentElement.style.setProperty('--sidebar-primary', `${lightL} ${lightC} ${oklch.h}`);
  document.documentElement.style.setProperty('--sidebar-ring', `${lightL} ${lightC} ${oklch.h}`);

  // Apply to dark mode (stored in data attribute or class)
  const darkL = Math.max(0.65, Math.min(0.85, oklch.l + 0.25));
  const darkC = Math.max(0.12, Math.min(0.28, oklch.c));
  
  // Store dark mode values as custom properties
  document.documentElement.style.setProperty('--primary-dark', `${darkL} ${darkC} ${oklch.h}`);
  document.documentElement.style.setProperty('--ring-dark', `${darkL} ${darkC} ${oklch.h}`);
}

export function getColorFromOklch(oklchString: string): string {
  // Extract OKLCH values and convert back to hex for color picker
  // This is a simplified version - returns a default for the picker
  return '#e67e22'; // Default amber color
}

