'use client'

import { useState } from 'react'
import { Send, CheckCircle, AlertCircle } from 'lucide-react'
import { Platform } from '@/types'

interface PublishButtonProps {
  videoId: string
  platforms: Platform[]
  disabled?: boolean
}

export function PublishButton({ videoId, platforms, disabled }: PublishButtonProps) {
  const [isPublishing, setIsPublishing] = useState(false)
  const [publishStatus, setPublishStatus] = useState<'idle' | 'success' | 'error'>('idle')

  const handlePublish = async () => {
    setIsPublishing(true)
    setPublishStatus('idle')

    try {
      // Simulate publishing to platforms
      await new Promise((resolve) => setTimeout(resolve, 3000))

      // In production, this would call the API:
      // const response = await fetch('/api/publish', {
      //   method: 'POST',
      //   body: JSON.stringify({ videoId, platforms }),
      // })

      setPublishStatus('success')
    } catch (error) {
      setPublishStatus('error')
    } finally {
      setIsPublishing(false)
    }
  }

  if (publishStatus === 'success') {
    return (
      <div className="card bg-green-50 dark:bg-green-900/20 border-green-200 dark:border-green-800">
        <div className="flex items-center gap-3">
          <CheckCircle className="w-8 h-8 text-green-600" />
          <div>
            <h3 className="font-semibold text-green-900 dark:text-green-100">
              Published Successfully!
            </h3>
            <p className="text-sm text-green-700 dark:text-green-300">
              Your video is now live on {platforms.length} platform{platforms.length > 1 ? 's' : ''}
            </p>
          </div>
        </div>
        <button
          onClick={() => setPublishStatus('idle')}
          className="btn-secondary w-full mt-4"
        >
          Publish Another Video
        </button>
      </div>
    )
  }

  if (publishStatus === 'error') {
    return (
      <div className="card bg-red-50 dark:bg-red-900/20 border-red-200 dark:border-red-800">
        <div className="flex items-center gap-3">
          <AlertCircle className="w-8 h-8 text-red-600" />
          <div>
            <h3 className="font-semibold text-red-900 dark:text-red-100">
              Publishing Failed
            </h3>
            <p className="text-sm text-red-700 dark:text-red-300">
              There was an error publishing your video. Please try again.
            </p>
          </div>
        </div>
        <button
          onClick={() => setPublishStatus('idle')}
          className="btn-secondary w-full mt-4"
        >
          Try Again
        </button>
      </div>
    )
  }

  return (
    <div className="card">
      <button
        onClick={handlePublish}
        disabled={disabled || isPublishing}
        className="btn-primary w-full text-lg py-4 flex items-center justify-center gap-2"
      >
        {isPublishing ? (
          <>
            <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
            Publishing...
          </>
        ) : (
          <>
            <Send className="w-5 h-5" />
            Publish to {platforms.length} Platform{platforms.length !== 1 ? 's' : ''}
          </>
        )}
      </button>

      <div className="mt-4 text-center text-sm text-gray-600 dark:text-gray-400">
        <p>
          Your video will be published with optimized formatting and captions
        </p>
      </div>
    </div>
  )
}
