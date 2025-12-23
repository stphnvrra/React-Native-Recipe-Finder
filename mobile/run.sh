#!/bin/bash

# Recipe Finder Frontend Startup Script

echo "📱 Starting Recipe Finder Frontend..."

# Check if node_modules exists
if [ ! -d "node_modules" ]; then
    echo "Installing dependencies..."
    npm install
fi

# Start Expo
echo "Starting Expo development server..."
npm start

