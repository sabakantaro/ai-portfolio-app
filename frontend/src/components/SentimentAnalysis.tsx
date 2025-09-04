'use client'

import { useState } from 'react'
import { BarChart3, TrendingUp, TrendingDown, MessageCircle, Send } from 'lucide-react'

interface SentimentResult {
  text: string
  sentiment: 'positive' | 'negative' | 'neutral'
  confidence: number
  emotions: { name: string; score: number }[]
}

export default function SentimentAnalysis() {
  const [inputText, setInputText] = useState('')
  const [analyzing, setAnalyzing] = useState(false)
  const [results, setResults] = useState<SentimentResult[]>([])

  const analyzeSentiment = async () => {
    if (!inputText.trim()) return

    setAnalyzing(true)
    
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1500))

    const sentiments = ['positive', 'negative', 'neutral'] as const
    const emotions = [
      { name: 'Joy', score: Math.random() * 0.8 },
      { name: 'Sadness', score: Math.random() * 0.6 },
      { name: 'Anger', score: Math.random() * 0.4 },
      { name: 'Fear', score: Math.random() * 0.3 },
      { name: 'Surprise', score: Math.random() * 0.5 },
    ]

    const mockResult: SentimentResult = {
      text: inputText,
      sentiment: sentiments[Math.floor(Math.random() * sentiments.length)],
      confidence: Math.random() * 0.4 + 0.6, // 60-100%
      emotions: emotions.sort((a, b) => b.score - a.score)
    }

    setResults([mockResult, ...results.slice(0, 4)]) // Keep last 5 results
    setInputText('')
    setAnalyzing(false)
  }

  const getSentimentColor = (sentiment: string) => {
    switch (sentiment) {
      case 'positive': return 'text-green-600'
      case 'negative': return 'text-red-600'
      case 'neutral': return 'text-gray-600'
      default: return 'text-gray-600'
    }
  }

  const getSentimentBg = (sentiment: string) => {
    switch (sentiment) {
      case 'positive': return 'bg-green-100 border-green-200'
      case 'negative': return 'bg-red-100 border-red-200'
      case 'neutral': return 'bg-gray-100 border-gray-200'
      default: return 'bg-gray-100 border-gray-200'
    }
  }

  const getSentimentIcon = (sentiment: string) => {
    switch (sentiment) {
      case 'positive': return <TrendingUp className="h-5 w-5 text-green-600" />
      case 'negative': return <TrendingDown className="h-5 w-5 text-red-600" />
      case 'neutral': return <MessageCircle className="h-5 w-5 text-gray-600" />
      default: return <MessageCircle className="h-5 w-5 text-gray-600" />
    }
  }

  return (
    <div className="p-8">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="bg-gradient-to-r from-purple-100 to-blue-100 rounded-full p-6 w-24 h-24 mx-auto mb-4 flex items-center justify-center">
            <BarChart3 className="h-12 w-12 text-purple-600" />
          </div>
          <h2 className="text-2xl font-bold text-gray-800 mb-2">Sentiment Intelligence Platform</h2>
          <p className="text-gray-600 max-w-lg mx-auto">
            Advanced natural language processing for real-time sentiment analysis and emotional intelligence.
          </p>
        </div>

        {/* Input Section */}
        <div className="bg-white border rounded-xl p-6 mb-8">
          <div className="flex space-x-4">
            <div className="flex-1">
              <textarea
                value={inputText}
                onChange={(e) => setInputText(e.target.value)}
                placeholder="Enter text to analyze sentiment... (e.g., 'I love this new AI platform, it's incredibly powerful!')"
                className="w-full h-24 p-4 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none"
                disabled={analyzing}
              />
            </div>
            <button
              onClick={analyzeSentiment}
              disabled={!inputText.trim() || analyzing}
              className="px-6 py-4 bg-gradient-to-r from-purple-600 to-blue-600 text-white rounded-lg hover:from-purple-700 hover:to-blue-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center"
            >
              {analyzing ? (
                <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
              ) : (
                <Send className="h-5 w-5" />
              )}
            </button>
          </div>
          
          <div className="mt-4 flex items-center justify-between text-sm">
            <span className="text-gray-500">{inputText.length}/500 characters</span>
            <div className="flex space-x-4 text-xs text-gray-400">
              <span>✓ Multi-language support</span>
              <span>✓ Real-time processing</span>
              <span>✓ Emotion detection</span>
            </div>
          </div>
        </div>

        {/* Results */}
        {results.length > 0 && (
          <div className="space-y-6">
            <h3 className="text-xl font-semibold text-gray-800">Analysis Results</h3>
            
            {results.map((result, index) => (
              <div key={index} className="bg-white border rounded-xl p-6">
                <div className="flex items-start justify-between mb-4">
                  <div className="flex-1">
                    <p className="text-gray-800 mb-3 leading-relaxed">"{result.text}"</p>
                    
                    <div className="flex items-center space-x-4">
                      <div className={`flex items-center space-x-2 px-3 py-1 rounded-full border ${getSentimentBg(result.sentiment)}`}>
                        {getSentimentIcon(result.sentiment)}
                        <span className={`font-medium capitalize ${getSentimentColor(result.sentiment)}`}>
                          {result.sentiment}
                        </span>
                      </div>
                      <div className="text-sm text-gray-600">
                        Confidence: {(result.confidence * 100).toFixed(1)}%
                      </div>
                    </div>
                  </div>
                </div>

                {/* Emotions Breakdown */}
                <div className="border-t pt-4">
                  <h4 className="font-medium text-gray-800 mb-3">Emotional Breakdown</h4>
                  <div className="grid md:grid-cols-5 gap-3">
                    {result.emotions.map((emotion) => (
                      <div key={emotion.name} className="text-center">
                        <div className="text-xs font-medium text-gray-600 mb-1">{emotion.name}</div>
                        <div className="bg-gray-200 rounded-full h-2 mb-1">
                          <div
                            className="bg-gradient-to-r from-purple-500 to-blue-500 h-2 rounded-full transition-all duration-500"
                            style={{ width: `${emotion.score * 100}%` }}
                          ></div>
                        </div>
                        <div className="text-xs text-gray-500">{(emotion.score * 100).toFixed(0)}%</div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Empty State */}
        {results.length === 0 && (
          <div className="text-center py-12">
            <div className="bg-gradient-to-r from-purple-100 to-blue-100 rounded-full p-8 w-32 h-32 mx-auto mb-6 flex items-center justify-center">
              <MessageCircle className="h-16 w-16 text-purple-600" />
            </div>
            <h3 className="text-xl font-semibold text-gray-800 mb-3">Ready to Analyze</h3>
            <p className="text-gray-600 mb-6 max-w-md mx-auto">
              Enter text above to see detailed sentiment analysis with confidence scores and emotional breakdowns.
            </p>
            
            {/* Sample Texts */}
            <div className="max-w-2xl mx-auto">
              <p className="text-sm font-medium text-gray-700 mb-3">Try these examples:</p>
              <div className="grid md:grid-cols-2 gap-3">
                <button
                  onClick={() => setInputText("I'm absolutely thrilled with this new AI technology! It's revolutionary.")}
                  className="text-left p-3 bg-green-50 border border-green-200 rounded-lg hover:bg-green-100 transition-colors"
                >
                  <span className="text-sm text-green-700">"I'm absolutely thrilled with this new AI technology! It's revolutionary."</span>
                </button>
                <button
                  onClick={() => setInputText("I'm concerned about the potential risks and uncertain outcomes of this approach.")}
                  className="text-left p-3 bg-red-50 border border-red-200 rounded-lg hover:bg-red-100 transition-colors"
                >
                  <span className="text-sm text-red-700">"I'm concerned about the potential risks and uncertain outcomes..."</span>
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Statistics */}
        {results.length > 0 && (
          <div className="mt-8 bg-gray-50 rounded-xl p-6">
            <h4 className="font-semibold text-gray-800 mb-4">Session Statistics</h4>
            <div className="grid md:grid-cols-4 gap-4 text-center">
              <div>
                <div className="text-2xl font-bold text-blue-600">{results.length}</div>
                <div className="text-sm text-gray-600">Analyses</div>
              </div>
              <div>
                <div className="text-2xl font-bold text-green-600">
                  {results.filter(r => r.sentiment === 'positive').length}
                </div>
                <div className="text-sm text-gray-600">Positive</div>
              </div>
              <div>
                <div className="text-2xl font-bold text-red-600">
                  {results.filter(r => r.sentiment === 'negative').length}
                </div>
                <div className="text-sm text-gray-600">Negative</div>
              </div>
              <div>
                <div className="text-2xl font-bold text-gray-600">
                  {(results.reduce((acc, r) => acc + r.confidence, 0) / results.length * 100).toFixed(1)}%
                </div>
                <div className="text-sm text-gray-600">Avg. Confidence</div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
