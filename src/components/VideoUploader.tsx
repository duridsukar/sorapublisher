'use client'

import { useState } from 'react'
import { Upload, Link as LinkIcon } from 'lucide-react'
import { isValidSoraUrl } from '@/lib/utils'

interface VideoUploaderProps {
  onVideoSubmit: (url: string) => void
  disabled?: boolean
}

export function VideoUploader({ onVideoSubmit, disabled }: VideoUploaderProps) {
  const [url, setUrl] = useState('')
  const [error, setError] = useState('')

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setError('')

    if (!url.trim()) {
      setError('Please enter a video URL')
      return
    }

    if (!isValidSoraUrl(url)) {
      setError('Please enter a valid URL')
      return
    }

    onVideoSubmit(url)
  }

  return (
    <div className="card">
      <div className="flex items-center gap-2 mb-4">
        <Upload className="w-5 h-5 text-primary-600" />
        <h2 className="text-xl font-semibold">Upload Your Sora Video</h2>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label htmlFor="video-url" className="block text-sm font-medium mb-2">
            Video URL
          </label>
          <div className="relative">
            <LinkIcon className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
            <input
              id="video-url"
              type="url"
              value={url}
              onChange={(e) => setUrl(e.target.value)}
              placeholder="https://sora.com/video/..."
              className="input pl-10"
              disabled={disabled}
            />
          </div>
          {error && <p className="text-red-500 text-sm mt-1">{error}</p>}
        </div>

        <button
          type="submit"
          className="btn-primary w-full"
          disabled={disabled}
        >
          {disabled ? 'Processing...' : 'Process Video'}
        </button>
      </form>

      <div className="mt-4 p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
        <p className="text-sm text-blue-800 dark:text-blue-200">
          <strong>Pro Tip:</strong> We automatically detect and remove watermarks, generate engaging captions, and format your video for each platform's requirements.
        </p>
      </div>
    </div>
  )
}
