'use client'

import { Loader2 } from 'lucide-react'

interface ProcessingStatusProps {
  stage: string
  progress?: number
}

export function ProcessingStatus({ stage, progress = 0 }: ProcessingStatusProps) {
  return (
    <div className="card">
      <div className="flex items-center gap-4">
        <Loader2 className="w-8 h-8 text-primary-600 animate-spin" />
        <div className="flex-1">
          <h3 className="font-semibold mb-1">{stage}</h3>
          {progress > 0 && (
            <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
              <div
                className="bg-primary-600 h-2 rounded-full transition-all duration-300"
                style={{ width: `${progress}%` }}
              />
            </div>
          )}
        </div>
      </div>

      <div className="mt-4 space-y-2 text-sm text-gray-600 dark:text-gray-400">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 bg-primary-600 rounded-full animate-pulse" />
          <span>This usually takes 30-60 seconds</span>
        </div>
      </div>
    </div>
  )
}
