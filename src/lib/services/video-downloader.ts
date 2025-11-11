import axios from 'axios'
import fs from 'fs'
import path from 'path'
import { promisify } from 'util'
import { pipeline } from 'stream'

const streamPipeline = promisify(pipeline)

export class VideoDownloader {
  private tempDir: string

  constructor(tempDir: string = '/tmp/sora-publisher') {
    this.tempDir = tempDir
    this.ensureTempDir()
  }

  private ensureTempDir() {
    if (!fs.existsSync(this.tempDir)) {
      fs.mkdirSync(this.tempDir, { recursive: true })
    }
  }

  async download(url: string, videoId: string): Promise<string> {
    try {
      const fileName = `${videoId}_original.mp4`
      const filePath = path.join(this.tempDir, fileName)

      const response = await axios({
        method: 'GET',
        url: url,
        responseType: 'stream',
        timeout: 300000, // 5 minutes
      })

      await streamPipeline(response.data, fs.createWriteStream(filePath))

      return filePath
    } catch (error) {
      console.error('Error downloading video:', error)
      throw new Error(`Failed to download video: ${error instanceof Error ? error.message : 'Unknown error'}`)
    }
  }

  async getVideoMetadata(filePath: string): Promise<{
    duration: number
    width: number
    height: number
    fileSize: number
  }> {
    const stats = fs.statSync(filePath)

    // This would use FFmpeg to get actual metadata
    // For now, returning mock data
    return {
      duration: 30,
      width: 1920,
      height: 1080,
      fileSize: stats.size
    }
  }

  cleanup(filePath: string): void {
    try {
      if (fs.existsSync(filePath)) {
        fs.unlinkSync(filePath)
      }
    } catch (error) {
      console.error('Error cleaning up file:', error)
    }
  }
}
