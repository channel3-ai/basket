// FNV-1a 32-bit hash - fast, deterministic, suitable for short cache keys
export function hashString(data: string): string {
  let hash = 0x811c9dc5;
  for (let i = 0; i < data.length; i++) {
    hash ^= data.charCodeAt(i);
    hash = (hash * 0x01000193) >>> 0;
  }
  return hash.toString(36);
}

// Create a short hash from image data to avoid storing full base64 strings in cache keys
export function getImageHash(imageData?: string, imageUrl?: string): string | null {
  if (!imageData && !imageUrl) return null;
  
  const data = imageData || imageUrl || '';
  return hashString(`${data.length}:${data}`);
}

