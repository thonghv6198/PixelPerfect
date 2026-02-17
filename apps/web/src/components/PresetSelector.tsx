'use client'

import { useState } from 'react'
import { PRESETS, Platform, ImagePreset } from '@pixelperfect/shared'
import { Smartphone, Instagram, MessageCircle, Facebook } from 'lucide-react'

interface PresetSelectorProps {
  selectedPreset: string
  onPresetChange: (presetId: string) => void
}

const PLATFORMS: { id: Platform; name: string; icon: React.ReactNode; color: string }[] = [
  { id: 'instagram', name: 'Instagram', icon: <Instagram className="w-5 h-5" />, color: 'from-purple-500 to-pink-500' },
  { id: 'facebook', name: 'Facebook', icon: <Facebook className="w-5 h-5" />, color: 'from-blue-600 to-blue-500' },
  { id: 'threads', name: 'Threads', icon: <MessageCircle className="w-5 h-5" />, color: 'from-slate-700 to-slate-600' },
]

const TYPE_LABELS: Record<string, { label: string; emoji: string }> = {
  'feed-landscape': { label: 'Landscape', emoji: '🖼️' },
  'feed-square': { label: 'Square', emoji: '⬜' },
  'feed-portrait': { label: 'Portrait', emoji: '📱' },
  'story': { label: 'Story/Reels', emoji: '↕️' },
}

export default function PresetSelector({ selectedPreset, onPresetChange }: PresetSelectorProps) {
  const [activePlatform, setActivePlatform] = useState<Platform>('instagram')
  const presets = PRESETS.filter((p) => p.platform === activePlatform)

  return (
    <div className="space-y-4">
      {/* Platform Tabs */}
      <div className="flex gap-2">
        {PLATFORMS.map((platform) => (
          <button
            key={platform.id}
            onClick={() => setActivePlatform(platform.id)}
            className={`
              flex items-center gap-2 px-4 py-2 rounded-lg font-medium transition-all duration-200
              ${activePlatform === platform.id
                ? `bg-gradient-to-r ${platform.color} text-white shadow-md`
                : 'bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-700 border border-slate-200 dark:border-slate-700'
              }
            `}
          >
            {platform.icon}
            <span>{platform.name}</span>
          </button>
        ))}
      </div>

      {/* Preset Cards */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
        {presets.map((preset) => (
          <button
            key={preset.id}
            onClick={() => onPresetChange(preset.id)}
            className={`
              p-4 rounded-xl text-left transition-all duration-200
              ${selectedPreset === preset.id
                ? 'bg-primary-500 text-white shadow-lg ring-2 ring-primary-300 ring-offset-2'
                : 'bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-700 border border-slate-200 dark:border-slate-700'
              }
            `}
          >
            <div className="flex items-center gap-2 mb-2">
              <span className="text-lg">{TYPE_LABELS[preset.type]?.emoji}</span>
              <span className="font-medium text-sm">{TYPE_LABELS[preset.type]?.label}</span>
            </div>
            <div className={`text-xs ${selectedPreset === preset.id ? 'text-primary-100' : 'text-slate-500'}`}>
              {preset.width} × {preset.height}
            </div>
            <div className={`text-xs mt-1 ${selectedPreset === preset.id ? 'text-primary-100' : 'text-slate-400'}`}>
              {preset.aspectRatio}
            </div>
          </button>
        ))}
      </div>

      {/* Selected Preset Info */}
      <div className="bg-slate-50 dark:bg-slate-800/50 rounded-lg p-3 text-sm text-slate-600 dark:text-slate-300">
        <strong>Selected:</strong> {PRESETS.find(p => p.id === selectedPreset)?.name}
        <span className="ml-2 text-slate-400">
          • Max {((PRESETS.find(p => p.id === selectedPreset)?.maxFileSize || 0) / 1024 / 1024)}MB
          • Quality {PRESETS.find(p => p.id === selectedPreset)?.quality}%
        </span>
      </div>
    </div>
  )
}
