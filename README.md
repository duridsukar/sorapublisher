# 🎬 Sora Publisher

**The fastest way to turn your AI-generated videos into social media content.**

Sora Publisher is a content distribution platform specifically designed for Sora-generated videos. It handles all the technical pain points so you can focus on creating and publishing amazing content.

## ✨ Features

- **🎯 One-Click Publishing** - Distribute to Instagram, TikTok, YouTube, Facebook, and Twitter simultaneously
- **🔄 Automatic Watermark Removal** - AI-powered detection and removal of Sora watermarks
- **💬 AI Caption Generation** - GPT-4 powered captions tailored to your content and platform
- **📱 Multi-Platform Formatting** - Automatically optimizes videos for each platform's requirements
- **👀 Preview & Approve** - Review everything before it goes live
- **⚡ Lightning Fast** - Process and publish videos in under 60 seconds

## 🚀 Quick Start

### Prerequisites

- Node.js 18+ and npm/yarn
- PostgreSQL database
- FFmpeg installed
- OpenAI API key
- Social media platform API credentials (optional for testing)

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/yourusername/sora-publisher.git
   cd sora-publisher
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**
   ```bash
   cp .env.example .env
   ```

   Edit `.env` and add your credentials:
   ```env
   DATABASE_URL="postgresql://user:password@localhost:5432/sorapublisher"
   OPENAI_API_KEY="sk-..."
   # Add your social media API credentials
   ```

4. **Set up the database**
   ```bash
   npm run db:push
   ```

5. **Run the development server**
   ```bash
   npm run dev
   ```

6. **Open your browser**
   Navigate to [http://localhost:3000](http://localhost:3000)

## 📖 How It Works

1. **Paste Your Sora Video URL** - Simply paste the URL of your Sora-generated video
2. **Automatic Processing** - We download, remove watermarks, and generate captions
3. **Select Platforms** - Choose which platforms you want to publish to
4. **Preview & Approve** - Review the video and AI-generated caption
5. **Publish** - Click publish and watch your content go live everywhere

## 🎨 Platform Support

| Platform | Max Duration | Aspect Ratio | Max File Size | Status |
|----------|--------------|--------------|---------------|--------|
| Instagram Reels | 90s | 9:16 | 100MB | ✅ Supported |
| TikTok | 3min | 9:16 | 287MB | ✅ Supported |
| YouTube Shorts | 15min | 9:16 | 256MB | ✅ Supported |
| Facebook | 4min | 16:9 | 200MB | ✅ Supported |
| Twitter/X | 2:20 | 16:9 | 512MB | ✅ Supported |

## 🏗️ Architecture

### Tech Stack

- **Frontend**: Next.js 14, React, TypeScript, Tailwind CSS
- **Backend**: Next.js API Routes, Node.js
- **Database**: PostgreSQL with Prisma ORM
- **Video Processing**: FFmpeg
- **AI**: OpenAI GPT-4 for caption generation
- **Storage**: Local file system (can be configured for S3/cloud storage)

### Project Structure

```
sora-publisher/
├── src/
│   ├── app/                    # Next.js App Router
│   │   ├── api/               # API routes
│   │   │   ├── process/       # Video processing endpoint
│   │   │   └── publish/       # Publishing endpoint
│   │   ├── globals.css        # Global styles
│   │   ├── layout.tsx         # Root layout
│   │   └── page.tsx           # Main page
│   ├── components/            # React components
│   │   ├── VideoUploader.tsx
│   │   ├── VideoPreview.tsx
│   │   ├── PlatformSelector.tsx
│   │   ├── PublishButton.tsx
│   │   └── ProcessingStatus.tsx
│   ├── lib/
│   │   ├── services/          # Core services
│   │   │   ├── video-downloader.ts
│   │   │   ├── watermark-remover.ts
│   │   │   ├── caption-generator.ts
│   │   │   ├── video-formatter.ts
│   │   │   └── publishers/    # Platform publishers
│   │   ├── prisma.ts          # Database client
│   │   └── utils.ts           # Utility functions
│   └── types/                 # TypeScript types
├── prisma/
│   └── schema.prisma          # Database schema
└── public/                    # Static assets
```

## 🔧 Configuration

### Video Processing

The watermark removal algorithm can be configured in `src/lib/services/watermark-remover.ts`:

```typescript
// Adjust watermark position detection
private detectWatermarkPosition(): WatermarkConfig {
  return {
    x: 1650,    // X position
    y: 950,     // Y position
    width: 250, // Width
    height: 100 // Height
  }
}
```

### Platform Formats

Platform-specific video requirements are defined in `src/types/index.ts`:

```typescript
export const PLATFORM_CONFIGS: Record<Platform, PlatformFormatConfig>
```

### AI Captions

Caption generation can be customized in `src/lib/services/caption-generator.ts`:

```typescript
// Adjust the AI model or temperature
const completion = await this.openai.chat.completions.create({
  model: 'gpt-4-turbo-preview',
  temperature: 0.8, // Creativity level
})
```

## 🔌 API Reference

### Process Video

**POST** `/api/process`

Process a Sora video URL and prepare it for publishing.

```typescript
// Request
{
  "url": "https://sora.com/video/...",
  "userId": "user_123"
}

// Response
{
  "videoId": "video_abc123",
  "status": "PROCESSING",
  "message": "Video processing started"
}
```

### Publish Video

**POST** `/api/publish`

Publish a processed video to selected platforms.

```typescript
// Request
{
  "videoId": "video_abc123",
  "platforms": ["INSTAGRAM", "TIKTOK"],
  "caption": "Optional custom caption"
}

// Response
{
  "success": true,
  "publications": [
    {
      "platform": "INSTAGRAM",
      "status": "PUBLISHED",
      "url": "https://instagram.com/p/..."
    }
  ]
}
```

## 🔐 Social Media API Setup

### Instagram

1. Create a Facebook Developer account
2. Create an app and add Instagram Graph API
3. Get user access token with `instagram_basic` and `instagram_content_publish` permissions
4. Add credentials to `.env`

### TikTok

1. Register for TikTok for Developers
2. Create an app and get API keys
3. Implement OAuth flow for user authentication
4. Add credentials to `.env`

### YouTube

1. Create a Google Cloud project
2. Enable YouTube Data API v3
3. Create OAuth 2.0 credentials
4. Add credentials to `.env`

### Facebook

1. Use the same Facebook Developer account as Instagram
2. Add Facebook Graph API permissions
3. Add credentials to `.env`

### Twitter/X

1. Apply for Twitter Developer account
2. Create an app and get API keys
3. Implement OAuth 2.0 for user authentication
4. Add credentials to `.env`

## 🚢 Deployment

### Vercel (Recommended)

1. Push your code to GitHub
2. Import the project in Vercel
3. Add environment variables
4. Deploy!

**Note**: You'll need to configure a PostgreSQL database and ensure FFmpeg is available in your deployment environment.

### Docker

```bash
# Build the Docker image
docker build -t sora-publisher .

# Run the container
docker run -p 3000:3000 --env-file .env sora-publisher
```

### Manual Deployment

1. Build the application:
   ```bash
   npm run build
   ```

2. Start the production server:
   ```bash
   npm start
   ```

## 🧪 Development

### Run Tests

```bash
npm test
```

### Lint Code

```bash
npm run lint
```

### Database Management

```bash
# Generate Prisma Client
npm run db:generate

# Push schema changes
npm run db:push

# Open Prisma Studio
npm run db:studio
```

## 📊 Database Schema

The application uses PostgreSQL with the following main tables:

- **User** - User accounts
- **Video** - Video processing records
- **ConnectedPlatform** - Social media account connections
- **Publication** - Publishing history

See `prisma/schema.prisma` for the complete schema.

## 🤝 Contributing

Contributions are welcome! Please follow these steps:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📝 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- OpenAI for Sora and GPT-4
- FFmpeg for video processing
- Next.js team for the amazing framework
- All the social media platforms for their APIs

## 📧 Support

For support, email support@sorapublisher.com or join our Discord community.

## 🗺️ Roadmap

- [ ] Add support for more platforms (LinkedIn, Pinterest, Snapchat)
- [ ] Implement video analytics and insights
- [ ] Add batch processing for multiple videos
- [ ] Create mobile app (iOS/Android)
- [ ] Add video editing features (trim, crop, filters)
- [ ] Implement scheduling and content calendar
- [ ] Add team collaboration features
- [ ] Build Chrome extension for one-click publishing

---

Made with ❤️ for AI content creators
