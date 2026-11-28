/**
 * Helpers for Google Drive image URLs stored in MongoDB.
 */

export function buildDriveImageUrl(fileId: string): string {
  const cleanId = fileId.trim();
  if (!cleanId) return "";
  return `https://lh3.googleusercontent.com/d/${cleanId}`;
}

export function buildDriveFallbackUrl(fileId: string): string {
  const cleanId = fileId.trim();
  if (!cleanId) return "";
  return `https://drive.google.com/uc?export=view&id=${cleanId}`;
}

export function isConfiguredDriveImage(url?: string, fileId?: string): boolean {
  const candidate = (fileId || url || "").trim();
  if (!candidate) return false;
  const upper = candidate.toUpperCase();
  if (
    upper.includes("REPLACE_WITH") ||
    upper.includes("YOUR_DRIVE") ||
    upper.includes("PLACEHOLDER")
  ) {
    return false;
  }
  if (url) {
    return url.startsWith("https://lh3.googleusercontent.com/") ||
      url.startsWith("https://drive.google.com/") ||
      url.startsWith("https://docs.google.com/");
  }
  return Boolean(fileId);
}
