import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import { Platform } from '@/types'
import { VideoFormatter } from '@/lib/services/video-formatter'
import {
  publishToInstagram,
  publishToTikTok,
  publishToYouTube,
  publishToFacebook,
  publishToTwitter
} from '@/lib/services/publishers'

export async function POST(request: NextRequest) {
  try {
    const { videoId, platforms, caption, scheduledAt } = await request.json()

    if (!videoId || !platforms || platforms.length === 0) {
      return NextResponse.json(
        { error: 'Missing required fields' },
        { status: 400 }
      )
    }

    // Get video
    const video = await prisma.video.findUnique({
      where: { id: videoId },
    })

    if (!video) {
      return NextResponse.json({ error: 'Video not found' }, { status: 404 })
    }

    if (video.status !== 'READY') {
      return NextResponse.json(
        { error: 'Video is not ready for publishing' },
        { status: 400 }
      )
    }

    // Update video status
    await prisma.video.update({
      where: { id: videoId },
      data: { status: 'PUBLISHING' },
    })

    // Format and publish to each platform
    const formatter = new VideoFormatter()
    const results = []

    for (const platform of platforms) {
      try {
        // Format video for platform
        const formattedPath = await formatter.formatForPlatform(
          video.processedPath!,
          platform as Platform,
          videoId
        )

        // Create publication record
        const publication = await prisma.publication.create({
          data: {
            videoId,
            platform: platform as Platform,
            status: 'PUBLISHING',
          },
        })

        // Publish to platform
        const result = await publishToPlatform(
          platform as Platform,
          formattedPath,
          caption || video.aiCaption || '',
          video.userId
        )

        // Update publication record
        await prisma.publication.update({
          where: { id: publication.id },
          data: {
            status: result.success ? 'PUBLISHED' : 'FAILED',
            platformPostId: result.postId,
            platformUrl: result.url,
            error: result.error,
            publishedAt: result.success ? new Date() : null,
          },
        })

        results.push({
          platform,
          status: result.success ? 'PUBLISHED' : 'FAILED',
          url: result.url,
          error: result.error,
        })
      } catch (error) {
        console.error(`Error publishing to ${platform}:`, error)
        results.push({
          platform,
          status: 'FAILED',
          error: error instanceof Error ? error.message : 'Unknown error',
        })
      }
    }

    // Update video status
    const allSuccessful = results.every((r) => r.status === 'PUBLISHED')
    await prisma.video.update({
      where: { id: videoId },
      data: { status: allSuccessful ? 'PUBLISHED' : 'READY' },
    })

    return NextResponse.json({
      success: allSuccessful,
      publications: results,
    })
  } catch (error) {
    console.error('Error publishing video:', error)
    return NextResponse.json(
      { error: 'Failed to publish video' },
      { status: 500 }
    )
  }
}

async function publishToPlatform(
  platform: Platform,
  videoPath: string,
  caption: string,
  userId: string
): Promise<{ success: boolean; postId?: string; url?: string; error?: string }> {
  try {
    switch (platform) {
      case 'INSTAGRAM':
        return await publishToInstagram(videoPath, caption, userId)
      case 'TIKTOK':
        return await publishToTikTok(videoPath, caption, userId)
      case 'YOUTUBE':
        return await publishToYouTube(videoPath, caption, userId)
      case 'FACEBOOK':
        return await publishToFacebook(videoPath, caption, userId)
      case 'TWITTER':
        return await publishToTwitter(videoPath, caption, userId)
      default:
        throw new Error(`Unsupported platform: ${platform}`)
    }
  } catch (error) {
    console.error(`Error publishing to ${platform}:`, error)
    return {
      success: false,
      error: error instanceof Error ? error.message : 'Unknown error',
    }
  }
}
