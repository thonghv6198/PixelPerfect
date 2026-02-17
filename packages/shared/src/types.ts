// Shared Types for PixelPerfect

export interface ProcessedImage {
  id: string;
  originalName: string;
  originalSize: number;
  originalWidth: number;
  originalHeight: number;
  processedSize: number;
  processedWidth: number;
  processedHeight: number;
  preset: string;
  format: 'jpeg' | 'png' | 'webp';
  quality: number;
  blob?: Blob;
  url?: string;
  processingTime: number;
}

export interface ImageFile {
  id: string;
  file: File;
  name: string;
  size: number;
  type: string;
  preview: string;
  width: number;
  height: number;
  isRaw: boolean;
}

export interface ProcessingOptions {
  presetId: string;
  quality?: number;
  crop?: {
    x: number;
    y: number;
    width: number;
    height: number;
  };
}

export interface BatchProcessingResult {
  success: ProcessedImage[];
  failed: { fileName: string; error: string }[];
  totalTime: number;
}

export type ProcessingStatus = 'idle' | 'uploading' | 'processing' | 'completed' | 'error';
