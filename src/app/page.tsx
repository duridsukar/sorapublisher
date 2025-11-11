'use client'

import { useState } from 'react'
import { VideoUploader } from '@/components/VideoUploader'
import { VideoPreview } from '@/components/VideoPreview'
import { PlatformSelector } from '@/components/PlatformSelector'
import { PublishButton } from '@/components/PublishButton'
import { ProcessingStatus } from '@/components/ProcessingStatus'
import { Platform } from '@/types'
import { Sparkles, Zap, CheckCircle } from 'lucide-react'

export default function Home() {
  const [videoId, setVideoId] = useState<string | null>(null)
  const [isProcessing, setIsProcessing] = useState(false)
  const [selectedPlatforms, setSelectedPlatforms] = useState<Platform[]>([])
  const [processingStage, setProcessingStage] = useState<string>('')

  return (
    <main className="container mx-auto px-4 py-8 max-w-7xl">
      {/* Header */}
      <header className="text-center mb-12">
        <div className="flex items-center justify-center gap-3 mb-4">
          <Sparkles className="w-12 h-12 text-primary-600" />
          <h1 className="text-5xl font-bold bg-gradient-to-r from-primary-600 to-purple-600 bg-clip-text text-transparent">
            Sora Publisher
          </h1>
        </div>
        <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
          The fastest way to turn your AI-generated videos into social media content.
          Paste your Sora video URL and publish everywhere with one click.
        </p>
      </header>

      {/* Features Banner */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-12">
        <div className="card text-center">
          <Zap className="w-8 h-8 text-primary-600 mx-auto mb-2" />
          <h3 className="font-semibold mb-1">Auto Watermark Removal</h3>
          <p className="text-sm text-gray-600 dark:text-gray-400">
            AI-powered watermark detection and removal
          </p>
        </div>
        <div className="card text-center">
          <Sparkles className="w-8 h-8 text-purple-600 mx-auto mb-2" />
          <h3 className="font-semibold mb-1">AI Captions</h3>
          <p className="text-sm text-gray-600 dark:text-gray-400">
            Professional captions tailored to your content
          </p>
        </div>
        <div className="card text-center">
          <CheckCircle className="w-8 h-8 text-green-600 mx-auto mb-2" />
          <h3 className="font-semibold mb-1">Multi-Platform Publishing</h3>
          <p className="text-sm text-gray-600 dark:text-gray-400">
            Instagram, TikTok, YouTube, Facebook & more
          </p>
        </div>
      </div>

      {/* Main Content */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Left Column - Input & Controls */}
        <div className="space-y-6">
          <VideoUploader
            onVideoSubmit={(url) => {
              setIsProcessing(true)
              setProcessingStage('Downloading video...')
              // Simulate processing
              setTimeout(() => setProcessingStage('Removing watermark...'), 2000)
              setTimeout(() => setProcessingStage('Generating captions...'), 4000)
              setTimeout(() => setProcessingStage('Formatting for platforms...'), 6000)
              setTimeout(() => {
                setVideoId('demo-video-id')
                setIsProcessing(false)
                setProcessingStage('Ready to publish!')
              }, 8000)
            }}
            disabled={isProcessing}
          />

          {isProcessing && (
            <ProcessingStatus stage={processingStage} progress={0} />
          )}

          {videoId && !isProcessing && (
            <>
              <PlatformSelector
                selectedPlatforms={selectedPlatforms}
                onChange={setSelectedPlatforms}
              />

              <PublishButton
                videoId={videoId}
                platforms={selectedPlatforms}
                disabled={selectedPlatforms.length === 0}
              />
            </>
          )}
        </div>

        {/* Right Column - Preview */}
        <div>
          {videoId && !isProcessing && (
            <VideoPreview
              videoId={videoId}
              caption="🎬 Amazing AI-generated content! Watch how Sora brings imagination to life with stunning visuals and seamless motion. #SoraAI #AIVideo #GenerativeAI"
              platforms={selectedPlatforms}
            />
          )}

          {!videoId && !isProcessing && (
            <div className="card h-full flex flex-col items-center justify-center text-center p-12">
              <div className="w-24 h-24 bg-gray-100 dark:bg-gray-700 rounded-full flex items-center justify-center mb-4">
                <Sparkles className="w-12 h-12 text-gray-400" />
              </div>
              <h3 className="text-xl font-semibold mb-2">No video yet</h3>
              <p className="text-gray-600 dark:text-gray-400">
                Paste your Sora video URL to get started
              </p>
            </div>
          )}
        </div>
      </div>

      {/* Footer */}
      <footer className="mt-16 text-center text-sm text-gray-500">
        <p>
          Supported platforms: Instagram Reels • TikTok • YouTube Shorts • Facebook • Twitter
        </p>
        <p className="mt-2">
          Made with ❤️ for AI content creators
        </p>
      </footer>
    </main>
  )
}
