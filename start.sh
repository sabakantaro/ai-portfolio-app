#!/bin/bash

echo "Starting AI Intelligence Platform Development Server..."

# Check if Node.js is installed
if ! command -v node &> /dev/null; then
    echo "Node.js is not installed. Please install Node.js 18+ first."
    exit 1
fi

# Navigate to frontend directory
cd frontend

# Check if dependencies are installed
if [ ! -d "node_modules" ]; then
    echo "Installing dependencies..."
    npm install
fi

echo "Starting development server on http://localhost:3000"
echo "Features available:"
echo "   • Document Intelligence Analyzer"
echo "   • Real-time Sentiment Analysis"
echo "   • AI Assistant Chat"
echo "   • Code Intelligence (Coming Soon)"
echo ""
echo "Press Ctrl+C to stop the server"
echo ""

npm run dev
