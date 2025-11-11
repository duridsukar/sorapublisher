'use client'

import { useState } from 'react'
import { Play, Edit2, Copy, Check } from 'lucide-react'
import { Platform } from '@/types'

interface VideoPreviewProps {
  videoId: string
  caption: string
  platforms: Platform[]
}

export function VideoPreview({ videoId, caption, platforms }: VideoPreviewProps) {
  const [isEditing, setIsEditing] = useState(false)
  const [editedCaption, setEditedCaption] = useState(caption)
  const [copied, setCopied] = useState(false)

  const handleCopyCaption = () => {
    navigator.clipboard.writeText(editedCaption)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <div className="card space-y-4">
      <h2 className="text-xl font-semibold">Preview</h2>

      {/* Video Player */}
      <div className="relative aspect-video bg-gray-900 rounded-lg overflow-hidden">
        <div className="absolute inset-0 flex items-center justify-center">
          <Play className="w-16 h-16 text-white opacity-80 hover:opacity-100 cursor-pointer transition-opacity" />
        </div>
        <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/60 to-transparent p-4">
          <p className="text-white text-sm">Video Preview</p>
        </div>
      </div>

      {/* Caption Editor */}
      <div>
        <div className="flex items-center justify-between mb-2">
          <label className="block text-sm font-medium">AI-Generated Caption</label>
          <button
            onClick={() => setIsEditing(!isEditing)}
            className="text-sm text-primary-600 hover:text-primary-700 flex items-center gap-1"
          >
            <Edit2 className="w-4 h-4" />
            {isEditing ? 'Save' : 'Edit'}
          </button>
        </div>

        {isEditing ? (
          <textarea
            value={editedCaption}
            onChange={(e) => setEditedCaption(e.target.value)}
            className="input min-h-[100px] font-normal"
            placeholder="Edit your caption..."
          />
        ) : (
          <div className="p-4 bg-gray-50 dark:bg-gray-700 rounded-lg relative">
            <p className="text-sm whitespace-pre-wrap">{editedCaption}</p>
            <button
              onClick={handleCopyCaption}
              className="absolute top-2 right-2 p-2 hover:bg-gray-200 dark:hover:bg-gray-600 rounded"
              title="Copy caption"
            >
              {copied ? (
                <Check className="w-4 h-4 text-green-600" />
              ) : (
                <Copy className="w-4 h-4 text-gray-600 dark:text-gray-400" />
              )}
            </button>
          </div>
        )}
      </div>

      {/* Platform Previews */}
      {platforms.length > 0 && (
        <div>
          <label className="block text-sm font-medium mb-2">
            Publishing to {platforms.length} platform{platforms.length > 1 ? 's' : ''}
          </label>
          <div className="flex flex-wrap gap-2">
            {platforms.map((platform) => (
              <span
                key={platform}
                className="px-3 py-1 bg-primary-100 dark:bg-primary-900 text-primary-700 dark:text-primary-300 rounded-full text-sm font-medium"
              >
                {platform}
              </span>
            ))}
          </div>
        </div>
      )}

      {/* Video Stats */}
      <div className="grid grid-cols-3 gap-4 pt-4 border-t border-gray-200 dark:border-gray-700">
        <div className="text-center">
          <p className="text-2xl font-bold text-primary-600">30s</p>
          <p className="text-sm text-gray-600 dark:text-gray-400">Duration</p>
        </div>
        <div className="text-center">
          <p className="text-2xl font-bold text-primary-600">1080p</p>
          <p className="text-sm text-gray-600 dark:text-gray-400">Quality</p>
        </div>
        <div className="text-center">
          <p className="text-2xl font-bold text-primary-600">45MB</p>
          <p className="text-sm text-gray-600 dark:text-gray-400">Size</p>
        </div>
      </div>
    </div>
  )
}
