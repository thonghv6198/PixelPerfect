// Social Media Image Presets for PixelPerfect

export type Platform = 'facebook' | 'instagram' | 'threads';
export type ImageType = 'feed-landscape' | 'feed-square' | 'feed-portrait' | 'story';

export interface ImagePreset {
  id: string;
  platform: Platform;
  type: ImageType;
  name: string;
  width: number;
  height: number;
  aspectRatio: string;
  maxFileSize: number; // in bytes
  quality: number; // JPEG quality 1-100
  description: string;
}

export const PRESETS: ImagePreset[] = [
  // Facebook Presets
  {
    id: 'facebook-feed-landscape',
    platform: 'facebook',
    type: 'feed-landscape',
    name: 'Facebook Feed (Landscape)',
    width: 1200,
    height: 630,
    aspectRatio: '1.91:1',
    maxFileSize: 4 * 1024 * 1024, // 4MB
    quality: 90,
    description: 'Best for landscape photos on Facebook feed',
  },
  {
    id: 'facebook-feed-square',
    platform: 'facebook',
    type: 'feed-square',
    name: 'Facebook Feed (Square)',
    width: 1080,
    height: 1080,
    aspectRatio: '1:1',
    maxFileSize: 4 * 1024 * 1024,
    quality: 90,
    description: 'Best for square photos on Facebook feed',
  },
  {
    id: 'facebook-feed-portrait',
    platform: 'facebook',
    type: 'feed-portrait',
    name: 'Facebook Feed (Portrait)',
    width: 1080,
    height: 1350,
    aspectRatio: '4:5',
    maxFileSize: 4 * 1024 * 1024,
    quality: 90,
    description: 'Best for portrait photos on Facebook feed',
  },
  {
    id: 'facebook-story',
    platform: 'facebook',
    type: 'story',
    name: 'Facebook Story / Reels',
    width: 1080,
    height: 1920,
    aspectRatio: '9:16',
    maxFileSize: 4 * 1024 * 1024,
    quality: 90,
    description: 'Best for Facebook Stories and Reels',
  },

  // Instagram Presets
  {
    id: 'instagram-feed-square',
    platform: 'instagram',
    type: 'feed-square',
    name: 'Instagram Feed (Square)',
    width: 1080,
    height: 1080,
    aspectRatio: '1:1',
    maxFileSize: 8 * 1024 * 1024, // 8MB
    quality: 92,
    description: 'Best for square photos on Instagram feed',
  },
  {
    id: 'instagram-feed-portrait',
    platform: 'instagram',
    type: 'feed-portrait',
    name: 'Instagram Feed (Portrait)',
    width: 1080,
    height: 1350,
    aspectRatio: '4:5',
    maxFileSize: 8 * 1024 * 1024,
    quality: 92,
    description: 'Best for portrait photos on Instagram feed',
  },
  {
    id: 'instagram-feed-landscape',
    platform: 'instagram',
    type: 'feed-landscape',
    name: 'Instagram Feed (Landscape)',
    width: 1080,
    height: 566,
    aspectRatio: '1.91:1',
    maxFileSize: 8 * 1024 * 1024,
    quality: 92,
    description: 'Best for landscape photos on Instagram feed',
  },
  {
    id: 'instagram-story',
    platform: 'instagram',
    type: 'story',
    name: 'Instagram Story / Reels',
    width: 1080,
    height: 1920,
    aspectRatio: '9:16',
    maxFileSize: 8 * 1024 * 1024,
    quality: 92,
    description: 'Best for Instagram Stories and Reels',
  },

  // Threads Presets
  {
    id: 'threads-feed-square',
    platform: 'threads',
    type: 'feed-square',
    name: 'Threads Feed (Square)',
    width: 1080,
    height: 1080,
    aspectRatio: '1:1',
    maxFileSize: 8 * 1024 * 1024,
    quality: 90,
    description: 'Best for square photos on Threads',
  },
  {
    id: 'threads-feed-portrait',
    platform: 'threads',
    type: 'feed-portrait',
    name: 'Threads Feed (Portrait)',
    width: 1080,
    height: 1350,
    aspectRatio: '4:5',
    maxFileSize: 8 * 1024 * 1024,
    quality: 90,
    description: 'Best for portrait photos on Threads',
  },
  {
    id: 'threads-feed-landscape',
    platform: 'threads',
    type: 'feed-landscape',
    name: 'Threads Feed (Landscape)',
    width: 1080,
    height: 566,
    aspectRatio: '1.91:1',
    maxFileSize: 8 * 1024 * 1024,
    quality: 90,
    description: 'Best for landscape photos on Threads',
  },
];

// Helper functions
export function getPresetsByPlatform(platform: Platform): ImagePreset[] {
  return PRESETS.filter((preset) => preset.platform === platform);
}

export function getPresetById(id: string): ImagePreset | undefined {
  return PRESETS.find((preset) => preset.id === id);
}

export function detectOrientation(width: number, height: number): ImageType {
  const ratio = width / height;
  if (ratio > 1.2) return 'feed-landscape';
  if (ratio < 0.85) return 'feed-portrait';
  return 'feed-square';
}

export function getRecommendedPreset(
  width: number,
  height: number,
  platform: Platform
): ImagePreset {
  const orientation = detectOrientation(width, height);
  const presets = getPresetsByPlatform(platform);
  return (
    presets.find((p) => p.type === orientation) || presets[0]
  );
}
