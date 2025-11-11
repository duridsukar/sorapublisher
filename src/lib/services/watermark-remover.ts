import ffmpeg from 'fluent-ffmpeg'
import path from 'path'
import fs from 'fs'

export interface WatermarkConfig {
  x: number
  y: number
  width: number
  height: number
}

export class WatermarkRemover {
  private tempDir: string

  constructor(tempDir: string = '/tmp/sora-publisher') {
    this.tempDir = tempDir
  }

  /**
   * Remove watermark from video using FFmpeg delogo filter
   * This attempts to detect and remove common watermark positions
   */
  async remove(inputPath: string, videoId: string): Promise<string> {
    const outputFileName = `${videoId}_no_watermark.mp4`
    const outputPath = path.join(this.tempDir, outputFileName)

    return new Promise((resolve, reject) => {
      // Sora watermarks are typically in the bottom-right corner
      // This is a configurable detection approach
      const watermarkConfig = this.detectWatermarkPosition()

      ffmpeg(inputPath)
        .videoFilters([
          {
            filter: 'delogo',
            options: {
              x: watermarkConfig.x,
              y: watermarkConfig.y,
              w: watermarkConfig.width,
              h: watermarkConfig.height,
            },
          },
        ])
        .outputOptions([
          '-c:v libx264',
          '-preset medium',
          '-crf 23',
          '-c:a copy',
        ])
        .output(outputPath)
        .on('end', () => {
          console.log('Watermark removal completed')
          resolve(outputPath)
        })
        .on('error', (err) => {
          console.error('Error removing watermark:', err)
          reject(new Error(`Failed to remove watermark: ${err.message}`))
        })
        .on('progress', (progress) => {
          console.log(`Processing: ${progress.percent}% done`)
        })
        .run()
    })
  }

  /**
   * Advanced watermark removal using multiple techniques
   */
  async removeAdvanced(inputPath: string, videoId: string): Promise<string> {
    const outputFileName = `${videoId}_processed.mp4`
    const outputPath = path.join(this.tempDir, outputFileName)

    return new Promise((resolve, reject) => {
      // Use multiple filters for better watermark removal
      ffmpeg(inputPath)
        .videoFilters([
          // Delogo filter for watermark area
          'delogo=x=1650:y=950:w=250:h=100',
          // Optional: Add slight blur to blend the area
          'boxblur=2:1',
        ])
        .outputOptions([
          '-c:v libx264',
          '-preset slow', // Better quality
          '-crf 20', // High quality
          '-c:a aac',
          '-b:a 192k',
          '-movflags +faststart', // Web optimization
        ])
        .output(outputPath)
        .on('end', () => resolve(outputPath))
        .on('error', (err) => reject(err))
        .run()
    })
  }

  /**
   * Detect watermark position (can be enhanced with ML)
   */
  private detectWatermarkPosition(): WatermarkConfig {
    // Default Sora watermark position (bottom-right)
    // In production, this could use ML to detect actual position
    return {
      x: 1650,
      y: 950,
      width: 250,
      height: 100,
    }
  }

  /**
   * Crop video to remove watermark (alternative method)
   */
  async cropWatermark(inputPath: string, videoId: string): Promise<string> {
    const outputFileName = `${videoId}_cropped.mp4`
    const outputPath = path.join(this.tempDir, outputFileName)

    return new Promise((resolve, reject) => {
      ffmpeg(inputPath)
        .videoFilters('crop=1920:980:0:0') // Crop bottom 100px
        .outputOptions(['-c:v libx264', '-preset medium', '-c:a copy'])
        .output(outputPath)
        .on('end', () => resolve(outputPath))
        .on('error', (err) => reject(err))
        .run()
    })
  }
}
