// Client-side sessionStorage utilities for search images
// NOT a server action file - these run in the browser

export type SearchImageData = {
  type: 'url' | 'base64';
  data: string;
};

const SEARCH_IMAGE_KEY = 'basket-search-image';

export function saveSearchImage(imageData: SearchImageData): void {
  if (typeof window === 'undefined') return;
  try {
    const dataStr = JSON.stringify(imageData);
    // Check if the data is too large (sessionStorage is typically 5-10MB)
    // If it exceeds ~5MB, don't save it
    if (dataStr.length > 5 * 1024 * 1024) {
      console.warn('Image too large to cache in sessionStorage, skipping cache');
      return;
    }
    sessionStorage.setItem(SEARCH_IMAGE_KEY, dataStr);
  } catch (error) {
    // If we hit quota exceeded, try to clear and retry once
    if (error instanceof DOMException && error.name === 'QuotaExceededError') {
      console.warn('SessionStorage quota exceeded, clearing old data and retrying');
      try {
        // Clear the search image cache
        sessionStorage.removeItem(SEARCH_IMAGE_KEY);
        // Try one more time, but wrap in another try-catch
        const dataStr = JSON.stringify(imageData);
        if (dataStr.length <= 5 * 1024 * 1024) {
          try {
            sessionStorage.setItem(SEARCH_IMAGE_KEY, dataStr);
          } catch (finalError) {
            // Still too large or quota issues, just skip caching
            console.warn('Image cannot be cached due to storage constraints');
          }
        }
      } catch (retryError) {
        console.error('Failed to save image even after clearing cache:', retryError);
      }
    } else {
      console.error('Error saving search image:', error);
    }
  }
}

export function getSearchImage(): SearchImageData | null {
  if (typeof window === 'undefined') return null;
  try {
    const stored = sessionStorage.getItem(SEARCH_IMAGE_KEY);
    return stored ? JSON.parse(stored) : null;
  } catch (error) {
    console.error('Error getting search image:', error);
    return null;
  }
}

export function clearSearchImage(): void {
  if (typeof window === 'undefined') return;
  try {
    sessionStorage.removeItem(SEARCH_IMAGE_KEY);
  } catch (error) {
    console.error('Error clearing search image:', error);
  }
}

