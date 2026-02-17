'use client'

import { useState } from 'react'
import { Play, Download, CheckCircle2, Loader2, Package } from 'lucide-react'
import { ImageFile, ProcessedImage, getPresetById } from '@pixelperfect/shared'

interface ProcessingQueueProps {
  images: ImageFile[]
  processedImages: ProcessedImage[]
  isProcessing: boolean
  selectedPreset: string
  onProcess: () => void
  onDownloadAll: () => void
}

// Format file size
const formatSize = (bytes: number): string => {
  if (bytes === 0) return '0 Bytes'
  const k = 1024
  const sizes = ['Bytes', 'KB', 'MB', 'GB']
  const i = Math.floor(Math.log(bytes) / Math.log(k))
  return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i]
}

export default function ProcessingQueue({
  images,
  processedImages,
  isProcessing,
  selectedPreset,
  onProcess,
  onDownloadAll,
}: ProcessingQueueProps) {
  const preset = getPresetById(selectedPreset)
  const totalSize = images.reduce((acc, img) => acc + img.size, 0)
  const processedCount = processedImages.length
  const allProcessed = processedCount === images.length && images.length > 0

  return (
    <div className="space-y-4">
      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="bg-slate-50 dark:bg-slate-700/50 rounded-lg p-3">
          <p className="text-xs text-slate-500 dark:text-slate-400">Images</p>
          <p className="text-2xl font-bold text-slate-700 dark:text-slate-200">{images.length}</p>
        </div>
        <div className="bg-slate-50 dark:bg-slate-700/50 rounded-lg p-3">
          <p className="text-xs text-slate-500 dark:text-slate-400">Total Size</p>
          <p className="text-2xl font-bold text-slate-700 dark:text-slate-200">{formatSize(totalSize)}</p>
        </div>
        <div className="bg-slate-50 dark:bg-slate-700/50 rounded-lg p-3">
          <p className="text-xs text-slate-500 dark:text-slate-400">Output</p>
          <p className="text-2xl font-bold text-slate-700 dark:text-slate-200">{preset?.width}×{preset?.height}</p>
        </div>
        <div className="bg-slate-50 dark:bg-slate-700/50 rounded-lg p-3">
          <p className="text-xs text-slate-500 dark:text-slate-400">Quality</p>
          <p className="text-2xl font-bold text-slate-700 dark:text-slate-200">{preset?.quality}%</p>
        </div>
      </div>

      {/* Processing Progress */}
      {isProcessing && (
        <div className="bg-primary-50 dark:bg-primary-900/20 rounded-lg p-4">
          <div className="flex items-center gap-3">
            <Loader2 className="w-5 h-5 text-primary-500 animate-spin" />
            <div>
              <p className="font-medium text-primary-700 dark:text-primary-300">Processing images...</p>
              <p className="text-sm text-primary-600 dark:text-primary-400">
                This may take a moment for RAW files
              </p>
            </div>
          </div>
          <div className="mt-3 h-2 bg-primary-200 dark:bg-primary-800 rounded-full overflow-hidden">
            <div
              className="h-full bg-primary-500 rounded-full transition-all duration-300"
              style={{ width: `${(processedCount / images.length) * 100}%` }}
            />
          </div>
        </div>
      )}

      {/* Completed */}
      {allProcessed && !isProcessing && (
        <div className="bg-green-50 dark:bg-green-900/20 rounded-lg p-4">
          <div className="flex items-center gap-3">
            <CheckCircle2 className="w-5 h-5 text-green-500" />
            <div>
              <p className="font-medium text-green-700 dark:text-green-300">All images processed!</p>
              <p className="text-sm text-green-600 dark:text-green-400">
                Ready to download
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Action Buttons */}
      <div className="flex flex-wrap gap-3">
        <button
          onClick={onProcess}
          disabled={isProcessing || images.length === 0}
          className={`
            flex items-center gap-2 px-6 py-3 rounded-xl font-medium transition-all duration-200
            ${isProcessing || images.length === 0
              ? 'bg-slate-200 text-slate-400 cursor-not-allowed'
              : 'bg-gradient-to-r from-primary-500 to-blue-500 text-white hover:shadow-lg hover:scale-105'
            }
          `}
        >
          {isProcessing ? (
            <>
              <Loader2 className="w-5 h-5 animate-spin" />
              Processing...
            </>
          ) : (
            <>
              <Play className="w-5 h-5" />
              Process {images.length} Image{images.length !== 1 ? 's' : ''}
            </>
          )}
        </button>

        {allProcessed && (
          <>
            <button
              onClick={onDownloadAll}
              className="flex items-center gap-2 px-6 py-3 bg-green-500 hover:bg-green-600 text-white rounded-xl font-medium transition-all duration-200 hover:shadow-lg hover:scale-105"
            >
              <Download className="w-5 h-5" />
              Download All
            </button>

            {images.length > 1 && (
              <button
                onClick={onDownloadAll}
                className="flex items-center gap-2 px-6 py-3 bg-slate-700 hover:bg-slate-800 text-white rounded-xl font-medium transition-all duration-200 hover:shadow-lg hover:scale-105"
              >
                <Package className="w-5 h-5" />
                Download as ZIP
              </button>
            )}
          </>
        )}
      </div>

      {/* RAW Files Notice */}
      {images.some(img => img.isRaw) && (
        <div className="bg-amber-50 dark:bg-amber-900/20 rounded-lg p-3 text-sm">
          <p className="text-amber-700 dark:text-amber-300">
            <strong>Note:</strong> RAW files will be processed on the server for best quality.
            This may take a bit longer than JPEG processing.
          </p>
        </div>
      )}
    </div>
  )
}
