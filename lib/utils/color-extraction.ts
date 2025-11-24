import { type CompanyColors } from '@/types/supabase'

/**
 * Extract a color palette from an image file
 *
 * This utility extracts primary, secondary, and accent colors from an image
 * using the Vibrant color extraction library.
 *
 * NOTE: Color extraction is implemented as a placeholder for now.
 * In Phase 2, we'll integrate a proper color extraction library or API.
 * For now, returns default blue theme colors.
 *
 * @param imageSource - Can be a File (browser), Buffer (server), or URL string
 * @returns Promise with extracted colors in hex format
 */
export async function extractColorsFromImage(
  imageSource: File | Buffer | string
): Promise<CompanyColors> {
  try {
    // TODO: Implement actual color extraction in Phase 2
    // For now, return default professional blue theme
    // Options for Phase 2:
    // 1. Use node-vibrant correctly with proper imports
    // 2. Use sharp + color-thief
    // 3. Call external API like Cloudinary or ImageKit

    console.log('Color extraction placeholder - returning default colors')

    return {
      primary: '#3b82f6',
      secondary: '#64748b',
      accent: '#2563eb',
    }
  } catch (error) {
    console.error('Error extracting colors from image:', error)
    // Return default blue theme on error
    return {
      primary: '#3b82f6',
      secondary: '#64748b',
      accent: '#3b82f6',
    }
  }
}

/**
 * Convert a File object to base64 string for Vibrant processing
 */
function fileToBase64(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader()
    reader.readAsDataURL(file)
    reader.onload = () => resolve(reader.result as string)
    reader.onerror = (error) => reject(error)
  })
}

/**
 * Validate if a string is a valid hex color
 */
export function isValidHexColor(color: string): boolean {
  return /^#[0-9A-F]{6}$/i.test(color)
}

/**
 * Sanitize color values from user input
 */
export function sanitizeColors(colors: Partial<CompanyColors>): CompanyColors {
  const defaultColors: CompanyColors = {
    primary: '#3b82f6',
    secondary: '#64748b',
    accent: '#3b82f6',
  }

  return {
    primary: colors.primary && isValidHexColor(colors.primary)
      ? colors.primary
      : defaultColors.primary,
    secondary: colors.secondary && isValidHexColor(colors.secondary)
      ? colors.secondary
      : defaultColors.secondary,
    accent: colors.accent && isValidHexColor(colors.accent)
      ? colors.accent
      : defaultColors.accent,
  }
}

/**
 * Generate CSS variables string from company colors
 * Used for dynamic theming in the dashboard
 */
export function generateCSSVariables(colors: CompanyColors): string {
  return `
    --auro-primary: ${colors.primary};
    --auro-secondary: ${colors.secondary};
    --auro-accent: ${colors.accent};
    --auro-primary-rgb: ${hexToRgb(colors.primary)};
    --auro-secondary-rgb: ${hexToRgb(colors.secondary)};
    --auro-accent-rgb: ${hexToRgb(colors.accent)};
  `.trim()
}

/**
 * Convert hex color to RGB string
 */
export function hexToRgb(hex: string): string {
  const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex)
  if (!result) return '59, 130, 246' // Default blue RGB

  const r = parseInt(result[1], 16)
  const g = parseInt(result[2], 16)
  const b = parseInt(result[3], 16)

  return `${r}, ${g}, ${b}`
}

/**
 * Calculate contrast ratio between two colors
 * Useful for ensuring text readability
 */
export function getContrastRatio(hex1: string, hex2: string): number {
  const l1 = getLuminance(hex1)
  const l2 = getLuminance(hex2)
  const lighter = Math.max(l1, l2)
  const darker = Math.min(l1, l2)
  return (lighter + 0.05) / (darker + 0.05)
}

/**
 * Calculate relative luminance of a color
 */
function getLuminance(hex: string): number {
  const rgb = hexToRgb(hex).split(',').map(Number)
  const [r, g, b] = rgb.map((val) => {
    val = val / 255
    return val <= 0.03928 ? val / 12.92 : Math.pow((val + 0.055) / 1.055, 2.4)
  })
  return 0.2126 * r + 0.7152 * g + 0.0722 * b
}

/**
 * Determine if a color is light or dark
 * Useful for choosing appropriate text colors
 */
export function isLightColor(hex: string): boolean {
  return getLuminance(hex) > 0.5
}
