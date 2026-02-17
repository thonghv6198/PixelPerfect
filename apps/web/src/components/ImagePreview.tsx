'use client'

import { useState, useEffect } from 'react'
import { X, ZoomIn, ImageIcon, Info } from 'lucide-react'
import { ImageFile, getPresetById } from '@pixelperfect/shared'

interface ImagePreviewProps {
  image: ImageFile
  presetId: string
  onRemove: () => void
}

// Format file size
const formatSize = (bytes: number): string => {
  if (bytes === 0) return '0 Bytes'
  const k = 1024
  const sizes = ['Bytes', 'KB', 'MB', 'GB']
  const i = Math.floor(Math.log(bytes) / Math.log(k))
  return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i]
}

export default function ImagePreview({ image, presetId, onRemove }: ImagePreviewProps) {
  const [showInfo, setShowInfo] = useState(false)
  const preset = getPresetById(presetId)

  // Calculate resize info
  const resizeInfo = preset && image.width > 0 ? {
    from: `${image.width} × ${image.height}`,
    to: `${preset.width} × ${preset.height}`,
    ratio: `${((image.width * image.height) / (preset.width * preset.height) * 100).toFixed(0)}%`,
  } : null

  return (
    <div className="relative group bg-white dark:bg-slate-800 rounded-xl overflow-hidden shadow-sm border border-slate-200 dark:border-slate-700">
      {/* Preview Image */}
      <div className="aspect-square relative bg-slate-100 dark:bg-slate-700">
        {image.preview ? (
          <img
            src={image.preview}
            alt={image.name}
            className="w-full h-full object-cover"
          />
        ) : image.isRaw ? (
          <div className="w-full h-full flex flex-col items-center justify-center gap-2 text-slate-400">
            <ImageIcon className="w-12 h-12" />
            <span className="text-xs">RAW File</span>
            <span className="text-xs bg-amber-100 dark:bg-amber-900/30 text-amber-700 dark:text-amber-300 px-2 py-1 rounded">
              Server processing required
            </span>
          </div>
        ) : (
          <div className="w-full h-full flex items-center justify-center">
            <div className="w-8 h-8 border-4 border-primary-500 border-t-transparent rounded-full animate-spin" />
          </div>
        )}

        {/* Overlay on hover */}
        <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity duration-200 flex items-center justify-center gap-2">
          <button
            className="p-2 bg-white/20 hover:bg-white/30 rounded-full text-white transition-colors"
            onClick={() => setShowInfo(!showInfo)}
          >
            <Info className="w-5 h-5" />
          </button>
          <button
            className="p-2 bg-white/20 hover:bg-white/30 rounded-full text-white transition-colors"
          >
            <ZoomIn className="w-5 h-5" />
          </button>
        </div>

        {/* Remove button */}
        <button
          onClick={onRemove}
          className="absolute top-2 right-2 p-1.5 bg-red-500 hover:bg-red-600 rounded-full text-white opacity-0 group-hover:opacity-100 transition-opacity duration-200"
        >
          <X className="w-4 h-4" />
        </button>

        {/* RAW badge */}
        {image.isRaw && (
          <span className="absolute top-2 left-2 px-2 py-1 bg-amber-500 text-white text-xs font-medium rounded">
            RAW
          </span>
        )}
      </div>

      {/* Info Panel */}
      <div className="p-3">
        <p className="text-sm font-medium text-slate-700 dark:text-slate-200 truncate" title={image.name}>
          {image.name}
        </p>

        <div className="flex items-center justify-between mt-1">
          <span className="text-xs text-slate-500">{formatSize(image.size)}</span>
          {resizeInfo && (
            <span className="text-xs text-green-600 dark:text-green-400">
              ↓ {resizeInfo.ratio}
            </span>
          )}
        </div>

        {/* Size info on expand */}
        {showInfo && resizeInfo && (
          <div className="mt-2 pt-2 border-t border-slate-200 dark:border-slate-700 text-xs space-y-1">
            <div className="flex justify-between text-slate-500">
              <span>Original:</span>
              <span>{resizeInfo.from}</span>
            </div>
            <div className="flex justify-between text-slate-500">
              <span>Output:</span>
              <span>{resizeInfo.to}</span>
            </div>
            <div className="flex justify-between text-slate-500">
              <span>Format:</span>
              <span>{preset?.aspectRatio}</span>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
