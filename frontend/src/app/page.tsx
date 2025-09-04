'use client'

import { useState } from 'react'
import { Brain, FileText, BarChart3, Bot, Code, Zap, Shield, Globe } from 'lucide-react'
import ResumeAnalyzer from '@/components/ResumeAnalyzer'
import SentimentAnalysis from '@/components/SentimentAnalysis'
import AIChat from '@/components/AIChat'

export default function Home() {
  const [activeTab, setActiveTab] = useState('resume')

  const tabs = [
    { id: 'resume', name: 'Document Intelligence', icon: FileText, description: 'AI-powered document analysis and insights' },
    { id: 'sentiment', name: 'Sentiment Analysis', icon: BarChart3, description: 'Real-time sentiment intelligence platform' },
    { id: 'chat', name: 'AI Assistant', icon: Bot, description: 'Intelligent conversation and recommendations' },
    { id: 'code', name: 'Code Intelligence', icon: Code, description: 'Automated code analysis and optimization' }
  ]

  const renderTabContent = () => {
    switch (activeTab) {
      case 'resume':
        return <ResumeAnalyzer />
      case 'sentiment':
        return <SentimentAnalysis />
      case 'chat':
        return <AIChat />
      case 'code':
        return (
          <div className="text-center py-20">
            <div className="bg-gradient-to-r from-purple-100 to-blue-100 rounded-full p-8 w-32 h-32 mx-auto mb-6 flex items-center justify-center">
              <Code className="h-16 w-16 text-purple-600" />
            </div>
            <h3 className="text-2xl font-semibold text-gray-800 mb-4">Code Intelligence Platform</h3>
            <p className="text-gray-600 max-w-md mx-auto leading-relaxed">
              Advanced code analysis with security scanning, performance optimization, and best practices recommendations.
            </p>
            <div className="mt-8 bg-blue-50 border border-blue-200 rounded-lg p-4 max-w-sm mx-auto">
              <p className="text-blue-800 font-medium">Coming Soon</p>
            </div>
          </div>
        )
      default:
        return null
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b backdrop-blur-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <div className="bg-gradient-to-r from-blue-600 via-purple-600 to-indigo-600 p-3 rounded-xl shadow-lg">
                <Brain className="h-8 w-8 text-white" />
              </div>
              <div>
                <h1 className="text-3xl font-bold bg-gradient-to-r from-gray-900 to-gray-700 bg-clip-text text-transparent">
                  AI Intelligence Platform
                </h1>
                <p className="text-gray-600 mt-1">Advanced AI solutions for enterprise productivity</p>
              </div>
            </div>
            
            <div className="hidden md:flex items-center space-x-6 text-sm">
              <div className="flex items-center space-x-2">
                <Zap className="h-4 w-4 text-green-500" />
                <span className="text-gray-600">Real-time Processing</span>
              </div>
              <div className="flex items-center space-x-2">
                <Shield className="h-4 w-4 text-blue-500" />
                <span className="text-gray-600">Enterprise Security</span>
              </div>
              <div className="flex items-center space-x-2">
                <Globe className="h-4 w-4 text-purple-500" />
                <span className="text-gray-600">Global Scale</span>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Navigation Tabs */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="bg-white rounded-xl shadow-sm border p-2 backdrop-blur-sm">
          <nav className="flex space-x-2">
            {tabs.map((tab) => {
              const Icon = tab.icon
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex-1 flex items-center justify-center px-6 py-4 rounded-lg text-sm font-medium transition-all duration-200 ${
                    activeTab === tab.id
                      ? 'bg-gradient-to-r from-blue-600 to-purple-600 text-white shadow-lg transform scale-105'
                      : 'text-gray-600 hover:text-gray-800 hover:bg-gray-50'
                  }`}
                >
                  <Icon className="h-5 w-5 mr-2" />
                  <span className="hidden sm:inline">{tab.name}</span>
                  <span className="sm:hidden">{tab.name.split(' ')[0]}</span>
                </button>
              )
            })}
          </nav>
        </div>

        {/* Tab Description */}
        <div className="mt-6 text-center">
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            {tabs.find(tab => tab.id === activeTab)?.description}
          </p>
        </div>
      </div>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-12">
        <div className="bg-white rounded-xl shadow-sm border overflow-hidden">
          {renderTabContent()}
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-gray-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="text-center">
            <div className="flex justify-center mb-6">
              <div className="bg-gradient-to-r from-blue-600 to-purple-600 p-3 rounded-xl">
                <Brain className="h-8 w-8 text-white" />
              </div>
            </div>
            
            <h3 className="text-2xl font-bold mb-4">Enterprise AI Solutions</h3>
            <p className="text-gray-400 mb-8 max-w-2xl mx-auto">
              Leveraging cutting-edge artificial intelligence to deliver scalable, secure, and intelligent solutions 
              for modern enterprise challenges.
            </p>
            
            <div className="grid md:grid-cols-4 gap-8 text-center">
              <div>
                <div className="text-3xl font-bold text-blue-400 mb-2">99.9%</div>
                <div className="text-gray-400">Uptime SLA</div>
              </div>
              <div>
                <div className="text-3xl font-bold text-purple-400 mb-2">10k+</div>
                <div className="text-gray-400">Processed Daily</div>
              </div>
              <div>
                <div className="text-3xl font-bold text-green-400 mb-2">&lt;200ms</div>
                <div className="text-gray-400">Response Time</div>
              </div>
              <div>
                <div className="text-3xl font-bold text-indigo-400 mb-2">24/7</div>
                <div className="text-gray-400">Support</div>
              </div>
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}
