'use client'

import { useCallback, useState } from 'react'
import { useDropzone } from 'react-dropzone'
import { Upload, Image as ImageIcon, X } from 'lucide-react'
import { ImageFile } from '@pixelperfect/shared'

interface ImageUploaderProps {
  onImagesAdded: (images: ImageFile[]) => void
}

// Generate unique ID
const generateId = () => Math.random().toString(36).substring(2, 9)

// Check if file is RAW format
const isRawFile = (file: File): boolean => {
  const rawExtensions = ['.arw', '.cr2', '.nef', '.dng', '.raw', '.orf', '.rw2']
  const ext = file.name.toLowerCase().slice(file.name.lastIndexOf('.'))
  return rawExtensions.includes(ext)
}

// Get image dimensions
const getImageDimensions = (file: File): Promise<{ width: number; height: number }> => {
  return new Promise((resolve) => {
    const img = new Image()
    img.onload = () => {
      resolve({ width: img.width, height: img.height })
      URL.revokeObjectURL(img.src)
    }
    img.onerror = () => resolve({ width: 0, height: 0 })
    img.src = URL.createObjectURL(file)
  })
}

export default function ImageUploader({ onImagesAdded }: ImageUploaderProps) {
  const [isProcessing, setIsProcessing] = useState(false)

  const onDrop = useCallback(async (acceptedFiles: File[]) => {
    setIsProcessing(true)

    const imageFiles: ImageFile[] = []

    for (const file of acceptedFiles) {
      const isRaw = isRawFile(file)
      let dimensions = { width: 0, height: 0 }

      // Only get dimensions for non-RAW files (browser can't preview RAW)
      if (!isRaw) {
        dimensions = await getImageDimensions(file)
      }

      imageFiles.push({
        id: generateId(),
        file,
        name: file.name,
        size: file.size,
        type: file.type || (isRaw ? 'image/raw' : 'image/jpeg'),
        preview: isRaw ? '' : URL.createObjectURL(file),
        width: dimensions.width,
        height: dimensions.height,
        isRaw,
      })
    }

    onImagesAdded(imageFiles)
    setIsProcessing(false)
  }, [onImagesAdded])

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: {
      'image/jpeg': ['.jpg', '.jpeg'],
      'image/png': ['.png'],
      'image/webp': ['.webp'],
      'image/raw': ['.arw', '.cr2', '.nef', '.dng', '.raw'],
    },
    multiple: true,
  })

  return (
    <div
      {...getRootProps()}
      className={`
        dropzone relative overflow-hidden
        ${isDragActive ? 'active border-primary-500 bg-primary-50' : 'border-slate-300 hover:border-primary-400'}
        ${isProcessing ? 'pointer-events-none opacity-75' : ''}
      `}
    >
      <input {...getInputProps()} />

      {isProcessing ? (
        <div className="flex flex-col items-center gap-3">
          <div className="w-12 h-12 border-4 border-primary-500 border-t-transparent rounded-full animate-spin" />
          <p className="text-slate-600">Processing images...</p>
        </div>
      ) : (
        <div className="flex flex-col items-center gap-4">
          <div className={`
            w-16 h-16 rounded-full flex items-center justify-center
            ${isDragActive ? 'bg-primary-500 text-white' : 'bg-slate-100 text-slate-400'}
            transition-colors duration-200
          `}>
            {isDragActive ? (
              <ImageIcon className="w-8 h-8" />
            ) : (
              <Upload className="w-8 h-8" />
            )}
          </div>

          <div className="text-center">
            <p className="text-lg font-medium text-slate-700 dark:text-slate-200">
              {isDragActive ? 'Drop your images here!' : 'Drag & drop your images'}
            </p>
            <p className="text-sm text-slate-500 mt-1">
              or <span className="text-primary-500 cursor-pointer hover:underline">browse files</span>
            </p>
          </div>

          <div className="flex flex-wrap gap-2 justify-center mt-2">
            <span className="px-3 py-1 bg-slate-100 dark:bg-slate-700 rounded-full text-xs text-slate-600 dark:text-slate-300">
              JPEG
            </span>
            <span className="px-3 py-1 bg-slate-100 dark:bg-slate-700 rounded-full text-xs text-slate-600 dark:text-slate-300">
              PNG
            </span>
            <span className="px-3 py-1 bg-slate-100 dark:bg-slate-700 rounded-full text-xs text-slate-600 dark:text-slate-300">
              WebP
            </span>
            <span className="px-3 py-1 bg-amber-100 dark:bg-amber-900/30 rounded-full text-xs text-amber-700 dark:text-amber-300">
              RAW (.ARW, .CR2, .NEF)
            </span>
          </div>

          <p className="text-xs text-slate-400 mt-2">
            Supports batch upload • Max 50MB per file
          </p>
        </div>
      )}
    </div>
  )
}
