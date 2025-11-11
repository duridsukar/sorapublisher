# Setup Guide for Sora Publisher

This guide will walk you through setting up Sora Publisher on your local machine.

## Prerequisites

### Required Software

1. **Node.js (v18 or higher)**
   ```bash
   # Check your version
   node --version

   # Download from https://nodejs.org if needed
   ```

2. **PostgreSQL (v14 or higher)**
   ```bash
   # macOS with Homebrew
   brew install postgresql@14
   brew services start postgresql@14

   # Ubuntu/Debian
   sudo apt-get install postgresql postgresql-contrib

   # Windows
   # Download from https://www.postgresql.org/download/windows/
   ```

3. **FFmpeg**
   ```bash
   # macOS with Homebrew
   brew install ffmpeg

   # Ubuntu/Debian
   sudo apt-get install ffmpeg

   # Windows with Chocolatey
   choco install ffmpeg

   # Or download from https://ffmpeg.org/download.html
   ```

## Step 1: Clone and Install

```bash
# Clone the repository
git clone https://github.com/yourusername/sora-publisher.git
cd sora-publisher

# Install dependencies
npm install
```

## Step 2: Database Setup

### Create Database

```bash
# Connect to PostgreSQL
psql postgres

# Create database
CREATE DATABASE sorapublisher;

# Create user (optional)
CREATE USER sorauser WITH PASSWORD 'your_password';
GRANT ALL PRIVILEGES ON DATABASE sorapublisher TO sorauser;

# Exit psql
\q
```

### Configure Database URL

Edit `.env` file:
```env
DATABASE_URL="postgresql://sorauser:your_password@localhost:5432/sorapublisher"
```

### Run Migrations

```bash
# Generate Prisma Client
npm run db:generate

# Push schema to database
npm run db:push
```

## Step 3: API Keys Setup

### OpenAI API Key (Required)

1. Go to https://platform.openai.com/api-keys
2. Create a new API key
3. Add to `.env`:
   ```env
   OPENAI_API_KEY="sk-..."
   ```

### Social Media APIs (Optional for Development)

You can test the app without these initially. The app will work in "demo mode" without actual publishing.

#### Instagram API Setup

1. Go to https://developers.facebook.com
2. Create a new app
3. Add Instagram Graph API product
4. Get test credentials
5. Add to `.env`:
   ```env
   INSTAGRAM_CLIENT_ID="your_client_id"
   INSTAGRAM_CLIENT_SECRET="your_client_secret"
   ```

#### TikTok API Setup

1. Go to https://developers.tiktok.com
2. Register your app
3. Get API credentials
4. Add to `.env`:
   ```env
   TIKTOK_CLIENT_KEY="your_client_key"
   TIKTOK_CLIENT_SECRET="your_client_secret"
   ```

#### YouTube API Setup

1. Go to https://console.cloud.google.com
2. Create a new project
3. Enable YouTube Data API v3
4. Create OAuth 2.0 credentials
5. Add to `.env`:
   ```env
   YOUTUBE_CLIENT_ID="your_client_id"
   YOUTUBE_CLIENT_SECRET="your_client_secret"
   ```

#### Facebook API Setup

1. Use same Facebook Developer account as Instagram
2. Add Facebook Login and Graph API
3. Add to `.env`:
   ```env
   FACEBOOK_APP_ID="your_app_id"
   FACEBOOK_APP_SECRET="your_app_secret"
   ```

## Step 4: Additional Configuration

### NextAuth (for authentication)

Generate a secret:
```bash
# Generate a random secret
openssl rand -base64 32
```

Add to `.env`:
```env
NEXTAUTH_URL="http://localhost:3000"
NEXTAUTH_SECRET="your_generated_secret"
```

### Temporary Storage

Create directories for temporary files:
```bash
mkdir -p /tmp/sora-publisher
```

Or configure a custom path in your services.

## Step 5: Run the Application

### Development Mode

```bash
npm run dev
```

Visit http://localhost:3000

### Production Mode

```bash
# Build the application
npm run build

# Start production server
npm start
```

## Step 6: Verify Installation

### Check Database Connection

```bash
# Open Prisma Studio
npm run db:studio
```

This will open a browser with your database GUI at http://localhost:5555

### Test Video Processing

1. Go to http://localhost:3000
2. Paste any video URL (for testing, any valid video URL works)
3. The app should start processing

### Check FFmpeg

```bash
# Verify FFmpeg is installed
ffmpeg -version
```

## Troubleshooting

### Database Connection Issues

**Error**: "Can't reach database server"
```bash
# Check if PostgreSQL is running
brew services list  # macOS
sudo systemctl status postgresql  # Linux

# Start PostgreSQL if needed
brew services start postgresql@14  # macOS
sudo systemctl start postgresql  # Linux
```

### FFmpeg Not Found

**Error**: "FFmpeg/avconv not found!"
```bash
# Verify installation
which ffmpeg

# If not found, reinstall FFmpeg
brew install ffmpeg  # macOS
sudo apt-get install ffmpeg  # Linux
```

### Port Already in Use

**Error**: "Port 3000 is already in use"
```bash
# Find process using port 3000
lsof -i :3000  # macOS/Linux
netstat -ano | findstr :3000  # Windows

# Kill the process or use a different port
PORT=3001 npm run dev
```

### OpenAI API Errors

**Error**: "Incorrect API key provided"
- Verify your API key in `.env`
- Check you have credits in your OpenAI account
- Ensure the key starts with "sk-"

### Module Not Found Errors

```bash
# Clear node_modules and reinstall
rm -rf node_modules package-lock.json
npm install
```

## Development Tips

### Hot Reload

Next.js automatically reloads when you make changes to:
- Components in `src/components/`
- Pages in `src/app/`
- API routes in `src/app/api/`

### Database Changes

After modifying `prisma/schema.prisma`:
```bash
npm run db:push
npm run db:generate
```

### Environment Variables

After changing `.env`, restart the dev server:
```bash
# Stop with Ctrl+C
# Restart
npm run dev
```

### Debugging

Enable debug logs:
```env
# Add to .env
DEBUG=*
NODE_ENV=development
```

## Next Steps

1. **Test the basic flow**
   - Upload a video URL
   - Check processing status
   - Preview the result

2. **Connect social media accounts**
   - Set up OAuth flows
   - Test actual publishing

3. **Customize settings**
   - Adjust watermark detection
   - Modify caption generation
   - Configure platform formats

4. **Deploy to production**
   - See DEPLOYMENT.md for deployment guides

## Getting Help

- Check the [README.md](README.md) for general documentation
- Open an issue on GitHub
- Join our Discord community
- Email: support@sorapublisher.com

Happy publishing! 🎬
