import { Platform, VideoStatus, PublicationStatus } from '@prisma/client'

export type { Platform, VideoStatus, PublicationStatus }

export interface VideoProcessingRequest {
  url: string
  userId: string
}

export interface VideoProcessingResponse {
  videoId: string
  status: VideoStatus
  message: string
}

export interface CaptionGenerationRequest {
  videoPath: string
  duration: number
  title?: string
}

export interface CaptionGenerationResponse {
  caption: string
  hashtags: string[]
}

export interface PlatformFormatConfig {
  platform: Platform
  maxDuration: number // seconds
  aspectRatio: string
  maxFileSize: number // bytes
  videoCodec: string
  audioCodec: string
  resolution: {
    width: number
    height: number
  }
}

export const PLATFORM_CONFIGS: Record<Platform, PlatformFormatConfig> = {
  INSTAGRAM: {
    platform: 'INSTAGRAM',
    maxDuration: 90,
    aspectRatio: '9:16',
    maxFileSize: 100 * 1024 * 1024, // 100MB
    videoCodec: 'libx264',
    audioCodec: 'aac',
    resolution: { width: 1080, height: 1920 }
  },
  TIKTOK: {
    platform: 'TIKTOK',
    maxDuration: 180,
    aspectRatio: '9:16',
    maxFileSize: 287 * 1024 * 1024, // 287MB
    videoCodec: 'libx264',
    audioCodec: 'aac',
    resolution: { width: 1080, height: 1920 }
  },
  YOUTUBE: {
    platform: 'YOUTUBE',
    maxDuration: 900,
    aspectRatio: '16:9',
    maxFileSize: 256 * 1024 * 1024, // 256MB
    videoCodec: 'libx264',
    audioCodec: 'aac',
    resolution: { width: 1920, height: 1080 }
  },
  FACEBOOK: {
    platform: 'FACEBOOK',
    maxDuration: 240,
    aspectRatio: '16:9',
    maxFileSize: 200 * 1024 * 1024, // 200MB
    videoCodec: 'libx264',
    audioCodec: 'aac',
    resolution: { width: 1920, height: 1080 }
  },
  TWITTER: {
    platform: 'TWITTER',
    maxDuration: 140,
    aspectRatio: '16:9',
    maxFileSize: 512 * 1024 * 1024, // 512MB
    videoCodec: 'libx264',
    audioCodec: 'aac',
    resolution: { width: 1280, height: 720 }
  }
}

export interface PublishRequest {
  videoId: string
  platforms: Platform[]
  caption?: string
  scheduledAt?: Date
}

export interface PublishResponse {
  success: boolean
  publications: Array<{
    platform: Platform
    status: PublicationStatus
    url?: string
    error?: string
  }>
}
