// Client-side sessionStorage utilities for search images
// NOT a server action file - these run in the browser

export type SearchImageData = {
  type: 'url' | 'base64';
  data: string;
};

const SEARCH_IMAGE_KEY = 'wonton-search-image';

export function saveSearchImage(imageData: SearchImageData): void {
  if (typeof window === 'undefined') return;
  try {
    sessionStorage.setItem(SEARCH_IMAGE_KEY, JSON.stringify(imageData));
  } catch (error) {
    console.error('Error saving search image:', error);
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

