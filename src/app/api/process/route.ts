import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import { VideoDownloader } from '@/lib/services/video-downloader'
import { WatermarkRemover } from '@/lib/services/watermark-remover'
import { CaptionGenerator } from '@/lib/services/caption-generator'
import { VideoFormatter } from '@/lib/services/video-formatter'

export async function POST(request: NextRequest) {
  try {
    const { url, userId } = await request.json()

    if (!url || !userId) {
      return NextResponse.json(
        { error: 'Missing required fields' },
        { status: 400 }
      )
    }

    // Create video record
    const video = await prisma.video.create({
      data: {
        userId,
        originalUrl: url,
        status: 'DOWNLOADING',
      },
    })

    // Start processing in the background
    processVideo(video.id, url).catch(console.error)

    return NextResponse.json({
      videoId: video.id,
      status: 'PROCESSING',
      message: 'Video processing started',
    })
  } catch (error) {
    console.error('Error processing video:', error)
    return NextResponse.json(
      { error: 'Failed to process video' },
      { status: 500 }
    )
  }
}

async function processVideo(videoId: string, url: string) {
  try {
    const downloader = new VideoDownloader()
    const watermarkRemover = new WatermarkRemover()
    const captionGenerator = new CaptionGenerator()
    const formatter = new VideoFormatter()

    // Step 1: Download video
    await prisma.video.update({
      where: { id: videoId },
      data: { status: 'DOWNLOADING' },
    })

    const downloadedPath = await downloader.download(url, videoId)
    const metadata = await downloader.getVideoMetadata(downloadedPath)

    await prisma.video.update({
      where: { id: videoId },
      data: {
        downloadedPath,
        duration: metadata.duration,
        width: metadata.width,
        height: metadata.height,
        fileSize: metadata.fileSize,
        status: 'REMOVING_WATERMARK',
      },
    })

    // Step 2: Remove watermark
    const processedPath = await watermarkRemover.remove(downloadedPath, videoId)

    await prisma.video.update({
      where: { id: videoId },
      data: {
        processedPath,
        status: 'GENERATING_CAPTIONS',
      },
    })

    // Step 3: Generate captions
    const captionResult = await captionGenerator.generate({
      videoPath: processedPath,
      duration: metadata.duration,
    })

    await prisma.video.update({
      where: { id: videoId },
      data: {
        aiCaption: captionResult.caption,
        aiHashtags: captionResult.hashtags,
        status: 'FORMATTING',
      },
    })

    // Step 4: Generate thumbnail
    const thumbnailPath = await formatter.generateThumbnail(processedPath, videoId)

    await prisma.video.update({
      where: { id: videoId },
      data: {
        thumbnailPath,
        status: 'READY',
      },
    })

    console.log(`Video ${videoId} processed successfully`)
  } catch (error) {
    console.error(`Error processing video ${videoId}:`, error)
    await prisma.video.update({
      where: { id: videoId },
      data: {
        status: 'FAILED',
      },
    })
  }
}

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url)
  const videoId = searchParams.get('videoId')

  if (!videoId) {
    return NextResponse.json({ error: 'Missing videoId' }, { status: 400 })
  }

  try {
    const video = await prisma.video.findUnique({
      where: { id: videoId },
      include: {
        publishedTo: true,
      },
    })

    if (!video) {
      return NextResponse.json({ error: 'Video not found' }, { status: 404 })
    }

    return NextResponse.json(video)
  } catch (error) {
    console.error('Error fetching video:', error)
    return NextResponse.json(
      { error: 'Failed to fetch video' },
      { status: 500 }
    )
  }
}
