import ffmpeg from 'fluent-ffmpeg'
import path from 'path'
import { Platform, PLATFORM_CONFIGS } from '@/types'

export class VideoFormatter {
  private tempDir: string

  constructor(tempDir: string = '/tmp/sora-publisher') {
    this.tempDir = tempDir
  }

  /**
   * Format video for specific platform requirements
   */
  async formatForPlatform(inputPath: string, platform: Platform, videoId: string): Promise<string> {
    const config = PLATFORM_CONFIGS[platform]
    const outputFileName = `${videoId}_${platform.toLowerCase()}.mp4`
    const outputPath = path.join(this.tempDir, outputFileName)

    return new Promise((resolve, reject) => {
      const aspectRatioParts = config.aspectRatio.split(':')
      const aspectRatioValue = parseInt(aspectRatioParts[0]) / parseInt(aspectRatioParts[1])

      let videoFilter = `scale=${config.resolution.width}:${config.resolution.height}:force_original_aspect_ratio=decrease,pad=${config.resolution.width}:${config.resolution.height}:(ow-iw)/2:(oh-ih)/2`

      // Add platform-specific optimizations
      if (platform === 'TIKTOK' || platform === 'INSTAGRAM') {
        // Vertical video optimization
        videoFilter += ',setsar=1'
      }

      ffmpeg(inputPath)
        .videoFilters(videoFilter)
        .videoCodec(config.videoCodec)
        .audioCodec(config.audioCodec)
        .outputOptions([
          `-preset medium`,
          `-crf 23`,
          `-maxrate 5M`,
          `-bufsize 10M`,
          `-movflags +faststart`, // Web optimization
          `-pix_fmt yuv420p`, // Compatibility
        ])
        .duration(config.maxDuration) // Trim if too long
        .output(outputPath)
        .on('end', () => {
          console.log(`Formatted for ${platform}`)
          resolve(outputPath)
        })
        .on('error', (err) => {
          console.error(`Error formatting for ${platform}:`, err)
          reject(new Error(`Failed to format video: ${err.message}`))
        })
        .on('progress', (progress) => {
          console.log(`Formatting ${platform}: ${progress.percent}% done`)
        })
        .run()
    })
  }

  /**
   * Format video for all requested platforms
   */
  async formatForMultiplePlatforms(
    inputPath: string,
    platforms: Platform[],
    videoId: string
  ): Promise<Map<Platform, string>> {
    const results = new Map<Platform, string>()

    for (const platform of platforms) {
      try {
        const outputPath = await this.formatForPlatform(inputPath, platform, videoId)
        results.set(platform, outputPath)
      } catch (error) {
        console.error(`Failed to format for ${platform}:`, error)
        throw error
      }
    }

    return results
  }

  /**
   * Add captions/subtitles to video
   */
  async addCaptions(inputPath: string, captionText: string, videoId: string): Promise<string> {
    const outputFileName = `${videoId}_captioned.mp4`
    const outputPath = path.join(this.tempDir, outputFileName)

    // Create SRT file for captions
    const srtPath = await this.createSrtFile(captionText, videoId)

    return new Promise((resolve, reject) => {
      ffmpeg(inputPath)
        .outputOptions([
          `-vf subtitles=${srtPath}:force_style='FontSize=24,PrimaryColour=&H00FFFFFF,OutlineColour=&H00000000,BorderStyle=3,Outline=2'`,
          '-c:v libx264',
          '-preset medium',
          '-crf 23',
          '-c:a copy',
        ])
        .output(outputPath)
        .on('end', () => resolve(outputPath))
        .on('error', (err) => reject(err))
        .run()
    })
  }

  /**
   * Create SRT subtitle file
   */
  private async createSrtFile(text: string, videoId: string): Promise<string> {
    const fs = require('fs').promises
    const srtPath = path.join(this.tempDir, `${videoId}.srt`)

    // Simple SRT format - shows caption for first 5 seconds
    const srtContent = `1
00:00:00,000 --> 00:00:05,000
${text}
`

    await fs.writeFile(srtPath, srtContent)
    return srtPath
  }

  /**
   * Generate thumbnail from video
   */
  async generateThumbnail(inputPath: string, videoId: string, timestamp: string = '00:00:01'): Promise<string> {
    const outputFileName = `${videoId}_thumbnail.jpg`
    const outputPath = path.join(this.tempDir, outputFileName)

    return new Promise((resolve, reject) => {
      ffmpeg(inputPath)
        .screenshots({
          timestamps: [timestamp],
          filename: outputFileName,
          folder: this.tempDir,
          size: '1920x1080',
        })
        .on('end', () => resolve(outputPath))
        .on('error', (err) => reject(err))
    })
  }

  /**
   * Get video information
   */
  async getVideoInfo(inputPath: string): Promise<any> {
    return new Promise((resolve, reject) => {
      ffmpeg.ffprobe(inputPath, (err, metadata) => {
        if (err) {
          reject(err)
        } else {
          resolve(metadata)
        }
      })
    })
  }

  /**
   * Compress video to meet platform size limits
   */
  async compressVideo(inputPath: string, targetSizeMB: number, videoId: string): Promise<string> {
    const outputFileName = `${videoId}_compressed.mp4`
    const outputPath = path.join(this.tempDir, outputFileName)

    // Calculate target bitrate based on video duration and target size
    const info = await this.getVideoInfo(inputPath)
    const duration = info.format.duration
    const targetBitrate = Math.floor((targetSizeMB * 8192) / duration) // kbps

    return new Promise((resolve, reject) => {
      ffmpeg(inputPath)
        .videoBitrate(targetBitrate)
        .outputOptions(['-c:v libx264', '-preset slow', '-c:a aac', '-b:a 128k'])
        .output(outputPath)
        .on('end', () => resolve(outputPath))
        .on('error', (err) => reject(err))
        .run()
    })
  }
}
