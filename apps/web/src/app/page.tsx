'use client'

import { useState, useCallback } from 'react'
import { ImageDown, Zap, Settings2, Download } from 'lucide-react'
import ImageUploader from '@/components/ImageUploader'
import ImagePreview from '@/components/ImagePreview'
import PresetSelector from '@/components/PresetSelector'
import ProcessingQueue from '@/components/ProcessingQueue'
import { ImageFile, ProcessingOptions, ProcessedImage } from '@pixelperfect/shared'

export default function Home() {
  const [images, setImages] = useState<ImageFile[]>([])
  const [selectedPreset, setSelectedPreset] = useState<string>('instagram-feed-portrait')
  const [processedImages, setProcessedImages] = useState<ProcessedImage[]>([])
  const [isProcessing, setIsProcessing] = useState(false)

  const handleImagesAdded = useCallback((newImages: ImageFile[]) => {
    setImages((prev) => [...prev, ...newImages])
  }, [])

  const handleRemoveImage = useCallback((id: string) => {
    setImages((prev) => prev.filter((img) => img.id !== id))
  }, [])

  const handleProcess = async () => {
    if (images.length === 0) return
    setIsProcessing(true)
    // Processing logic will be implemented
    setTimeout(() => {
      setIsProcessing(false)
    }, 2000)
  }

  const handleDownloadAll = async () => {
    // Download logic will be implemented
  }

  return (
    <main className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50 dark:from-slate-900 dark:to-slate-800">
      {/* Header */}
      <header className="border-b bg-white/80 backdrop-blur-sm dark:bg-slate-900/80 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-gradient-to-br from-primary-500 to-blue-600 rounded-xl flex items-center justify-center">
              <ImageDown className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-xl font-bold text-slate-800 dark:text-white">PixelPerfect</h1>
              <p className="text-xs text-slate-500 dark:text-slate-400">Perfect pixels for social media</p>
            </div>
          </div>
          <div className="flex items-center gap-2 text-sm text-slate-500">
            <Zap className="w-4 h-4 text-yellow-500" />
            <span>Optimized for speed</span>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 py-8">
        {/* Step 1: Upload */}
        <section className="mb-8">
          <div className="flex items-center gap-2 mb-4">
            <span className="w-8 h-8 bg-primary-500 text-white rounded-full flex items-center justify-center text-sm font-bold">1</span>
            <h2 className="text-lg font-semibold text-slate-700 dark:text-slate-200">Upload Images</h2>
          </div>
          <ImageUploader onImagesAdded={handleImagesAdded} />
        </section>

        {/* Step 2: Select Preset */}
        {images.length > 0 && (
          <section className="mb-8">
            <div className="flex items-center gap-2 mb-4">
              <span className="w-8 h-8 bg-primary-500 text-white rounded-full flex items-center justify-center text-sm font-bold">2</span>
              <h2 className="text-lg font-semibold text-slate-700 dark:text-slate-200">Select Output Format</h2>
            </div>
            <PresetSelector
              selectedPreset={selectedPreset}
              onPresetChange={setSelectedPreset}
            />
          </section>
        )}

        {/* Step 3: Preview & Adjust */}
        {images.length > 0 && (
          <section className="mb-8">
            <div className="flex items-center gap-2 mb-4">
              <span className="w-8 h-8 bg-primary-500 text-white rounded-full flex items-center justify-center text-sm font-bold">3</span>
              <h2 className="text-lg font-semibold text-slate-700 dark:text-slate-200">Preview & Adjust ({images.length} images)</h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {images.map((image) => (
                <ImagePreview
                  key={image.id}
                  image={image}
                  presetId={selectedPreset}
                  onRemove={() => handleRemoveImage(image.id)}
                />
              ))}
            </div>
          </section>
        )}

        {/* Step 4: Process & Download */}
        {images.length > 0 && (
          <section className="mb-8">
            <div className="flex items-center gap-2 mb-4">
              <span className="w-8 h-8 bg-primary-500 text-white rounded-full flex items-center justify-center text-sm font-bold">4</span>
              <h2 className="text-lg font-semibold text-slate-700 dark:text-slate-200">Process & Download</h2>
            </div>
            <div className="bg-white dark:bg-slate-800 rounded-xl p-6 shadow-sm border border-slate-200 dark:border-slate-700">
              <ProcessingQueue
                images={images}
                processedImages={processedImages}
                isProcessing={isProcessing}
                selectedPreset={selectedPreset}
                onProcess={handleProcess}
                onDownloadAll={handleDownloadAll}
              />
            </div>
          </section>
        )}
      </div>

      {/* Footer */}
      <footer className="border-t bg-white/80 backdrop-blur-sm dark:bg-slate-900/80 py-6 mt-auto">
        <div className="max-w-7xl mx-auto px-4 text-center text-sm text-slate-500">
          <p>Made with love for photographers. No more compressed uploads!</p>
        </div>
      </footer>
    </main>
  )
}
