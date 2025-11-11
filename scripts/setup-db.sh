#!/bin/bash

# Sora Publisher Database Setup Script

echo "🎬 Sora Publisher - Database Setup"
echo "=================================="

# Check if PostgreSQL is installed
if ! command -v psql &> /dev/null; then
    echo "❌ PostgreSQL is not installed"
    echo "Please install PostgreSQL first:"
    echo "  macOS: brew install postgresql@14"
    echo "  Ubuntu: sudo apt-get install postgresql"
    exit 1
fi

echo "✅ PostgreSQL is installed"

# Check if .env exists
if [ ! -f .env ]; then
    echo "📝 Creating .env file from .env.example..."
    cp .env.example .env
    echo "⚠️  Please edit .env and add your API keys"
fi

# Database configuration
DB_NAME="sorapublisher"
DB_USER="sorauser"
DB_PASSWORD="sorapass"

echo ""
echo "Creating database..."

# Create database and user
psql postgres << EOF
-- Create user
CREATE USER $DB_USER WITH PASSWORD '$DB_PASSWORD';

-- Create database
CREATE DATABASE $DB_NAME;

-- Grant privileges
GRANT ALL PRIVILEGES ON DATABASE $DB_NAME TO $DB_USER;

\q
EOF

if [ $? -eq 0 ]; then
    echo "✅ Database created successfully"
else
    echo "⚠️  Database might already exist, continuing..."
fi

# Update .env with database URL
echo ""
echo "Updating .env file..."
sed -i.bak "s|DATABASE_URL=.*|DATABASE_URL=\"postgresql://$DB_USER:$DB_PASSWORD@localhost:5432/$DB_NAME\"|" .env

echo "✅ .env file updated"

# Run Prisma migrations
echo ""
echo "Running database migrations..."
npm run db:push

if [ $? -eq 0 ]; then
    echo "✅ Database migrations completed"
else
    echo "❌ Migration failed"
    exit 1
fi

# Generate Prisma client
echo ""
echo "Generating Prisma client..."
npm run db:generate

if [ $? -eq 0 ]; then
    echo "✅ Prisma client generated"
else
    echo "❌ Client generation failed"
    exit 1
fi

echo ""
echo "🎉 Database setup complete!"
echo ""
echo "Next steps:"
echo "1. Edit .env and add your API keys (especially OPENAI_API_KEY)"
echo "2. Run 'npm run dev' to start the development server"
echo "3. Visit http://localhost:3000"
