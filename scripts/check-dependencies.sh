#!/bin/bash

# Sora Publisher Dependency Checker

echo "🔍 Checking Sora Publisher Dependencies"
echo "========================================"
echo ""

MISSING_DEPS=0

# Check Node.js
echo -n "Checking Node.js... "
if command -v node &> /dev/null; then
    NODE_VERSION=$(node --version)
    echo "✅ $NODE_VERSION"

    # Check if version is 18 or higher
    NODE_MAJOR=$(echo $NODE_VERSION | cut -d'v' -f2 | cut -d'.' -f1)
    if [ "$NODE_MAJOR" -lt 18 ]; then
        echo "⚠️  Warning: Node.js 18 or higher is recommended"
        MISSING_DEPS=1
    fi
else
    echo "❌ Not installed"
    echo "   Install from: https://nodejs.org"
    MISSING_DEPS=1
fi

# Check npm
echo -n "Checking npm... "
if command -v npm &> /dev/null; then
    NPM_VERSION=$(npm --version)
    echo "✅ v$NPM_VERSION"
else
    echo "❌ Not installed"
    MISSING_DEPS=1
fi

# Check PostgreSQL
echo -n "Checking PostgreSQL... "
if command -v psql &> /dev/null; then
    PG_VERSION=$(psql --version | awk '{print $3}')
    echo "✅ $PG_VERSION"
else
    echo "❌ Not installed"
    echo "   macOS: brew install postgresql@14"
    echo "   Ubuntu: sudo apt-get install postgresql"
    MISSING_DEPS=1
fi

# Check FFmpeg
echo -n "Checking FFmpeg... "
if command -v ffmpeg &> /dev/null; then
    FFMPEG_VERSION=$(ffmpeg -version | head -n1 | awk '{print $3}')
    echo "✅ $FFMPEG_VERSION"
else
    echo "❌ Not installed"
    echo "   macOS: brew install ffmpeg"
    echo "   Ubuntu: sudo apt-get install ffmpeg"
    echo "   Windows: choco install ffmpeg"
    MISSING_DEPS=1
fi

# Check if .env exists
echo -n "Checking .env file... "
if [ -f .env ]; then
    echo "✅ Found"

    # Check for important env variables
    if grep -q "OPENAI_API_KEY=\"sk-" .env; then
        echo "   ✅ OpenAI API key configured"
    else
        echo "   ⚠️  OpenAI API key not configured"
        MISSING_DEPS=1
    fi

    if grep -q "DATABASE_URL=" .env; then
        echo "   ✅ Database URL configured"
    else
        echo "   ⚠️  Database URL not configured"
        MISSING_DEPS=1
    fi
else
    echo "❌ Not found"
    echo "   Run: cp .env.example .env"
    MISSING_DEPS=1
fi

# Check if node_modules exists
echo -n "Checking node_modules... "
if [ -d "node_modules" ]; then
    echo "✅ Installed"
else
    echo "⚠️  Not installed"
    echo "   Run: npm install"
    MISSING_DEPS=1
fi

# Check if Prisma client is generated
echo -n "Checking Prisma client... "
if [ -d "node_modules/.prisma/client" ]; then
    echo "✅ Generated"
else
    echo "⚠️  Not generated"
    echo "   Run: npm run db:generate"
    MISSING_DEPS=1
fi

echo ""
echo "========================================"

if [ $MISSING_DEPS -eq 0 ]; then
    echo "✅ All dependencies are installed!"
    echo ""
    echo "You're ready to run:"
    echo "  npm run dev"
else
    echo "⚠️  Some dependencies are missing or not configured"
    echo ""
    echo "Setup steps:"
    echo "  1. Install missing system dependencies"
    echo "  2. Run: npm install"
    echo "  3. Run: cp .env.example .env"
    echo "  4. Edit .env and add your API keys"
    echo "  5. Run: npm run db:push"
    echo "  6. Run: npm run dev"
fi

echo ""

exit $MISSING_DEPS
