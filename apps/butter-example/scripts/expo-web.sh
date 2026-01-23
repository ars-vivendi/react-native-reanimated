#!/bin/bash

# Expo Web Start Script for butter-example
# Usage: ./expo-web.sh [--install] [--clear] [--check]

set -e

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
APP_DIR="$(dirname "$SCRIPT_DIR")"

cd "$APP_DIR"

# Parse arguments
INSTALL=false
CLEAR=false
CHECK=false

for arg in "$@"; do
  case $arg in
    --install)
      INSTALL=true
      ;;
    --clear)
      CLEAR=true
      ;;
    --check)
      CHECK=true
      ;;
  esac
done

# Check if server is already running
if [ "$CHECK" = true ]; then
  if lsof -i :8081 > /dev/null 2>&1; then
    echo "✅ Expo server is running on port 8081"
    exit 0
  else
    echo "❌ Expo server is not running"
    exit 1
  fi
fi

# Install dependencies if requested or if node_modules doesn't exist
if [ "$INSTALL" = true ] || [ ! -d "node_modules" ]; then
  echo "📦 Installing dependencies..."
  npm install
fi

# Build command
CMD="npx expo start --web"

if [ "$CLEAR" = true ]; then
  CMD="$CMD --clear"
fi

echo "🚀 Starting Expo for Web..."
echo "📍 App directory: $APP_DIR"
echo "🌐 URL: http://localhost:8081"
echo ""

exec $CMD
