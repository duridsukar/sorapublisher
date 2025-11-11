import OpenAI from 'openai'
import { CaptionGenerationRequest, CaptionGenerationResponse } from '@/types'

export class CaptionGenerator {
  private openai: OpenAI

  constructor(apiKey?: string) {
    this.openai = new OpenAI({
      apiKey: apiKey || process.env.OPENAI_API_KEY,
    })
  }

  /**
   * Generate AI captions for video content
   * Uses OpenAI GPT-4 to create engaging social media captions
   */
  async generate(request: CaptionGenerationRequest): Promise<CaptionGenerationResponse> {
    try {
      const prompt = this.buildPrompt(request)

      const completion = await this.openai.chat.completions.create({
        model: 'gpt-4-turbo-preview',
        messages: [
          {
            role: 'system',
            content: `You are a social media expert specializing in creating viral, engaging captions for AI-generated videos.
            Your captions should be concise, attention-grabbing, and optimized for maximum engagement across platforms like Instagram, TikTok, and YouTube.`,
          },
          {
            role: 'user',
            content: prompt,
          },
        ],
        temperature: 0.8,
        max_tokens: 500,
      })

      const response = completion.choices[0]?.message?.content || ''
      return this.parseResponse(response)
    } catch (error) {
      console.error('Error generating caption:', error)
      throw new Error(`Failed to generate caption: ${error instanceof Error ? error.message : 'Unknown error'}`)
    }
  }

  /**
   * Generate platform-specific captions
   */
  async generateForPlatform(
    request: CaptionGenerationRequest,
    platform: 'instagram' | 'tiktok' | 'youtube' | 'facebook' | 'twitter'
  ): Promise<CaptionGenerationResponse> {
    const platformGuidelines = {
      instagram: 'Instagram Reels format: Hook in first 3 words, emojis encouraged, 3-5 relevant hashtags',
      tiktok: 'TikTok format: Trendy, conversational, use popular sounds/trends references, 2-3 hashtags max',
      youtube: 'YouTube Shorts format: Question or bold statement, encourage comments, 1-2 hashtags',
      facebook: 'Facebook format: Conversational, community-focused, ask questions, 1-2 hashtags',
      twitter: 'Twitter format: Concise, witty, under 280 chars, 1-2 hashtags',
    }

    const prompt = `${this.buildPrompt(request)}\n\nPlatform: ${platform}\nGuidelines: ${platformGuidelines[platform]}`

    const completion = await this.openai.chat.completions.create({
      model: 'gpt-4-turbo-preview',
      messages: [
        {
          role: 'system',
          content: 'You are a social media expert. Create platform-optimized captions.',
        },
        {
          role: 'user',
          content: prompt,
        },
      ],
      temperature: 0.8,
      max_tokens: 300,
    })

    const response = completion.choices[0]?.message?.content || ''
    return this.parseResponse(response)
  }

  /**
   * Generate multiple caption variations
   */
  async generateVariations(request: CaptionGenerationRequest, count: number = 3): Promise<CaptionGenerationResponse[]> {
    const promises = Array.from({ length: count }, () => this.generate(request))
    return Promise.all(promises)
  }

  private buildPrompt(request: CaptionGenerationRequest): string {
    let prompt = `Create an engaging social media caption for an AI-generated video with the following details:\n\n`

    if (request.title) {
      prompt += `Video Title: ${request.title}\n`
    }

    prompt += `Duration: ${request.duration} seconds\n\n`
    prompt += `Requirements:
- Create a hook that grabs attention in the first sentence
- Keep it concise and engaging
- Include relevant emojis where appropriate
- Suggest 3-5 trending hashtags that would maximize reach
- Make it suitable for multiple platforms (Instagram, TikTok, YouTube Shorts)
- Focus on the innovative AI-generated aspect

Format your response as:
CAPTION: [Your caption here]
HASHTAGS: [Comma-separated hashtags]`

    return prompt
  }

  private parseResponse(response: string): CaptionGenerationResponse {
    const lines = response.split('\n')
    let caption = ''
    let hashtags: string[] = []

    for (const line of lines) {
      if (line.startsWith('CAPTION:')) {
        caption = line.replace('CAPTION:', '').trim()
      } else if (line.startsWith('HASHTAGS:')) {
        const hashtagLine = line.replace('HASHTAGS:', '').trim()
        hashtags = hashtagLine
          .split(',')
          .map((tag) => tag.trim())
          .filter((tag) => tag.length > 0)
          .map((tag) => (tag.startsWith('#') ? tag : `#${tag}`))
      }
    }

    // Fallback if parsing fails
    if (!caption) {
      caption = response
      hashtags = ['#AIVideo', '#SoraAI', '#AIGenerated']
    }

    return { caption, hashtags }
  }

  /**
   * Analyze video content using vision API (for enhanced captions)
   */
  async analyzeVideoContent(videoPath: string): Promise<string> {
    // This would extract frames and analyze with GPT-4 Vision
    // For now, returning placeholder
    return 'AI-generated video content analysis'
  }
}
