'use client'

import { Platform } from '@/types'
import { Instagram, Youtube, Facebook, Twitter } from 'lucide-react'

interface PlatformSelectorProps {
  selectedPlatforms: Platform[]
  onChange: (platforms: Platform[]) => void
}

const platforms = [
  {
    id: 'INSTAGRAM' as Platform,
    name: 'Instagram Reels',
    icon: Instagram,
    color: 'from-purple-500 to-pink-500',
    description: '90s max • 9:16 • 100MB',
  },
  {
    id: 'TIKTOK' as Platform,
    name: 'TikTok',
    icon: Instagram, // Using Instagram icon as placeholder
    color: 'from-black to-cyan-500',
    description: '3min max • 9:16 • 287MB',
  },
  {
    id: 'YOUTUBE' as Platform,
    name: 'YouTube Shorts',
    icon: Youtube,
    color: 'from-red-500 to-red-600',
    description: '15min max • 9:16 • 256MB',
  },
  {
    id: 'FACEBOOK' as Platform,
    name: 'Facebook',
    icon: Facebook,
    color: 'from-blue-600 to-blue-700',
    description: '4min max • 16:9 • 200MB',
  },
  {
    id: 'TWITTER' as Platform,
    name: 'Twitter/X',
    icon: Twitter,
    color: 'from-blue-400 to-blue-500',
    description: '2:20 max • 16:9 • 512MB',
  },
]

export function PlatformSelector({ selectedPlatforms, onChange }: PlatformSelectorProps) {
  const togglePlatform = (platform: Platform) => {
    if (selectedPlatforms.includes(platform)) {
      onChange(selectedPlatforms.filter((p) => p !== platform))
    } else {
      onChange([...selectedPlatforms, platform])
    }
  }

  const selectAll = () => {
    onChange(platforms.map((p) => p.id))
  }

  const clearAll = () => {
    onChange([])
  }

  return (
    <div className="card">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-xl font-semibold">Select Platforms</h2>
        <div className="flex gap-2">
          <button
            onClick={selectAll}
            className="text-sm text-primary-600 hover:text-primary-700"
          >
            Select All
          </button>
          <span className="text-gray-300">|</span>
          <button
            onClick={clearAll}
            className="text-sm text-gray-600 hover:text-gray-700"
          >
            Clear
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
        {platforms.map((platform) => {
          const Icon = platform.icon
          const isSelected = selectedPlatforms.includes(platform.id)

          return (
            <button
              key={platform.id}
              onClick={() => togglePlatform(platform.id)}
              className={`
                p-4 rounded-lg border-2 transition-all text-left
                ${
                  isSelected
                    ? 'border-primary-500 bg-primary-50 dark:bg-primary-900/20'
                    : 'border-gray-200 dark:border-gray-700 hover:border-gray-300'
                }
              `}
            >
              <div className="flex items-start gap-3">
                <div
                  className={`
                    w-10 h-10 rounded-lg flex items-center justify-center
                    bg-gradient-to-br ${platform.color} text-white
                  `}
                >
                  <Icon className="w-5 h-5" />
                </div>
                <div className="flex-1">
                  <div className="flex items-center justify-between">
                    <h3 className="font-semibold">{platform.name}</h3>
                    {isSelected && (
                      <div className="w-5 h-5 bg-primary-600 rounded-full flex items-center justify-center">
                        <svg
                          className="w-3 h-3 text-white"
                          fill="none"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth="2"
                          viewBox="0 0 24 24"
                          stroke="currentColor"
                        >
                          <path d="M5 13l4 4L19 7"></path>
                        </svg>
                      </div>
                    )}
                  </div>
                  <p className="text-xs text-gray-600 dark:text-gray-400 mt-1">
                    {platform.description}
                  </p>
                </div>
              </div>
            </button>
          )
        })}
      </div>

      {selectedPlatforms.length > 0 && (
        <div className="mt-4 p-3 bg-green-50 dark:bg-green-900/20 rounded-lg">
          <p className="text-sm text-green-800 dark:text-green-200">
            ✓ Your video will be automatically optimized for {selectedPlatforms.length} platform
            {selectedPlatforms.length > 1 ? 's' : ''}
          </p>
        </div>
      )}
    </div>
  )
}
