import sharp from 'sharp'
import { getPresetById, ImagePreset, ProcessedImage } from '@pixelperfect/shared'

interface ProcessOptions {
  presetId: string
  quality?: number
  crop?: {
    x: number
    y: number
    width: number
    height: number
  }
}

/**
 * Process a standard image (JPEG, PNG, WebP)
 */
export async function processImage(
  buffer: Buffer,
  options: ProcessOptions
): Promise<ProcessedImage> {
  const startTime = Date.now()
  const preset = getPresetById(options.presetId)

  if (!preset) {
    throw new Error(`Preset not found: ${options.presetId}`)
  }

  // Get original metadata
  const metadata = await sharp(buffer).metadata()
  const originalWidth = metadata.width || 0
  const originalHeight = metadata.height || 0

  // Calculate resize dimensions (ensure divisible by 16 for best compression)
  let targetWidth = preset.width
  let targetHeight = preset.height

  // Make dimensions divisible by 16
  targetWidth = Math.floor(targetWidth / 16) * 16
  targetHeight = Math.floor(targetHeight / 16) * 16

  // Process image
  let pipeline = sharp(buffer)

  // Apply crop if provided
  if (options.crop) {
    pipeline = pipeline.extract({
      left: options.crop.x,
      top: options.crop.y,
      width: options.crop.width,
      height: options.crop.height,
    })
  }

  // Resize and convert
  const quality = options.quality || preset.quality
  const processedBuffer = await pipeline
    .resize(targetWidth, targetHeight, {
      fit: 'cover',
      position: 'center',
      kernel: 'lanczos3', // Best quality resize
    })
    .rotate() // Auto-rotate based on EXIF
    .withMetadata({
      // Strip most metadata but keep basic info
      orientation: undefined,
    })
    .jpeg({
      quality,
      mozjpeg: true, // Use mozjpeg for better compression
      chromaSubsampling: '4:2:0',
      trellisQuantisation: true,
      overshootDeringing: true,
      optimiseScans: true,
    })
    .toBuffer()

  const processingTime = Date.now() - startTime

  return {
    id: Math.random().toString(36).substring(7),
    originalName: 'image.jpg',
    originalSize: buffer.length,
    originalWidth,
    originalHeight,
    processedSize: processedBuffer.length,
    processedWidth: targetWidth,
    processedHeight: targetHeight,
    preset: options.presetId,
    format: 'jpeg',
    quality,
    blob: undefined, // Will be set by frontend
    processingTime,
  }
}

/**
 * Process a RAW image file
 * Note: For RAW processing, we need to convert using imagemagick or libraw
 * This is a placeholder - in production, use child_process to call dcraw or similar
 */
export async function processRawImage(
  buffer: Buffer,
  preset: ImagePreset,
  filename: string
): Promise<ProcessedImage> {
  const startTime = Date.now()

  // For now, throw an error suggesting to use CLI tool
  // In production, you would use something like:
  // const { stdout } = await exec(`dcraw -c ${filename}`)

  throw new Error(
    'RAW processing requires server-side installation of libraw or imagemagick. ' +
    'Please ensure these are installed in your Docker container.'
  )

  // Placeholder for actual implementation:
  // 1. Convert RAW to TIFF using dcraw/libraw
  // 2. Process the TIFF using sharp
  // 3. Return the processed result
}

/**
 * Get image metadata without processing
 */
export async function getImageMetadata(buffer: Buffer) {
  const metadata = await sharp(buffer).metadata()
  return {
    width: metadata.width,
    height: metadata.height,
    format: metadata.format,
    size: buffer.length,
    space: metadata.space,
    channels: metadata.channels,
    depth: metadata.depth,
    density: metadata.density,
    hasAlpha: metadata.hasAlpha,
    orientation: metadata.orientation,
  }
}

/**
 * Calculate optimal quality to meet target file size
 */
export async function calculateOptimalQuality(
  buffer: Buffer,
  targetSize: number,
  preset: ImagePreset
): Promise<number> {
  let quality = 90
  let result = buffer

  // Binary search for optimal quality
  let low = 60
  let high = 95

  while (high - low > 2) {
    quality = Math.floor((low + high) / 2)

    const processed = await sharp(buffer)
      .resize(preset.width, preset.height, { fit: 'cover' })
      .jpeg({ quality, mozjpeg: true })
      .toBuffer()

    if (processed.length > targetSize) {
      high = quality
    } else {
      low = quality
      result = processed
    }
  }

  return quality
}
