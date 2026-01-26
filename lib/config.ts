/**
 * App Configuration
 * 
 * Edit this file to customize your app after forking.
 * All customizable options are defined here.
 */

export const appConfig = {
  /**
   * The name of your app (displayed in browser title and alt text)
   */
  name: "Basket",

  /**
   * The tagline shown in the browser title
   */
  tagline: "Shop Smarter with AI",

  /**
   * Path to your logo file (should be placed in /public folder)
   * Recommended size: 48x48 or larger square image
   */
  logo: "/basket.png",

  /**
   * Whether to show the "Powered by Channel3" attribution
   */
  showPoweredByChannel3: true,

  /**
   * Main accent color (hex format)
   * This color is used for:
   * - Primary text color (#202020 default - dark gray/black)
   * - Link colors and interactive elements
   * 
   * Light mode uses this directly, dark mode inverts appropriately
   */
  accentColor: "#202020",

  /**
   * The title displayed on the home page above the search bar
   */
  homeTitle: "What can I help you find?",

  /**
   * The placeholder text shown in the search input field
   */
  searchPlaceholder: "Search for anything...",

  /**
   * Context about the app/store for AI-powered smart search
   * This helps the AI generate more relevant search queries
   * Example: "an auto parts store specializing in tires, wheels, and vehicle accessories"
   */
  searchContext: "a general shopping marketplace with a wide variety of products",

  /**
   * Category IDs to filter search results
   * If provided, only products from these categories will be returned.
   * Set to null or empty array to search all categories.
   * 
   * Example: ["category-id-1", "category-id-2"]
   */
  categoryIds: [],
} as const;

/**
 * Get the full page title with app name and tagline
 */
export function getPageTitle(pageTitle?: string): string {
  if (pageTitle) {
    return `${pageTitle} - ${appConfig.name}`;
  }
  return `${appConfig.name} - ${appConfig.tagline}`;
}

export type AppConfig = typeof appConfig;
