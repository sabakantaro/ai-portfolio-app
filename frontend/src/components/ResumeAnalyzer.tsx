'use client'

import { useState, useCallback } from 'react'
import { useDropzone } from 'react-dropzone'
import { FileText, Upload, Zap, Star, TrendingUp, Shield, CheckCircle, AlertCircle } from 'lucide-react'

interface AnalysisResult {
  score: number
  strengths: string[]
  improvements: string[]
  keywords: string[]
  skills: { name: string; level: number }[]
  sections: { name: string; status: 'excellent' | 'good' | 'needs_work' }[]
}

export default function ResumeAnalyzer() {
  const [file, setFile] = useState<File | null>(null)
  const [analyzing, setAnalyzing] = useState(false)
  const [result, setResult] = useState<AnalysisResult | null>(null)

  const onDrop = useCallback((acceptedFiles: File[]) => {
    const file = acceptedFiles[0]
    if (file && file.type === 'application/pdf') {
      setFile(file)
      analyzeResume(file)
    }
  }, [])

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: {
      'application/pdf': ['.pdf']
    },
    multiple: false
  })

  const analyzeResume = async (file: File) => {
    setAnalyzing(true)
    
    // Simulate AI analysis with realistic delay
    await new Promise(resolve => setTimeout(resolve, 3000))
    
    // Mock analysis result - in real app, this would call your AI API
    const mockResult: AnalysisResult = {
      score: Math.floor(Math.random() * 20) + 75, // 75-95 range
      strengths: [
        'Strong technical skills alignment',
        'Well-structured experience section',
        'Clear project descriptions',
        'Relevant certifications included'
      ],
      improvements: [
        'Add more quantifiable achievements',
        'Include cloud architecture projects',
        'Expand on leadership experience',
        'Add industry-specific keywords'
      ],
      keywords: ['Python', 'AWS', 'React', 'Node.js', 'Docker', 'Kubernetes', 'CI/CD', 'Microservices'],
      skills: [
        { name: 'Programming', level: 85 },
        { name: 'Cloud Services', level: 78 },
        { name: 'System Design', level: 82 },
        { name: 'DevOps', level: 75 },
        { name: 'Database', level: 80 }
      ],
      sections: [
        { name: 'Contact Information', status: 'excellent' },
        { name: 'Professional Summary', status: 'good' },
        { name: 'Technical Skills', status: 'excellent' },
        { name: 'Work Experience', status: 'good' },
        { name: 'Education', status: 'good' },
        { name: 'Projects', status: 'needs_work' }
      ]
    }
    
    setResult(mockResult)
    setAnalyzing(false)
  }

  const getScoreColor = (score: number) => {
    if (score >= 90) return 'text-green-600'
    if (score >= 80) return 'text-blue-600'
    if (score >= 70) return 'text-yellow-600'
    return 'text-red-600'
  }

  const getScoreBackground = (score: number) => {
    if (score >= 90) return 'bg-green-100 border-green-200'
    if (score >= 80) return 'bg-blue-100 border-blue-200'
    if (score >= 70) return 'bg-yellow-100 border-yellow-200'
    return 'bg-red-100 border-red-200'
  }

  const getSectionIcon = (status: string) => {
    switch (status) {
      case 'excellent':
        return <CheckCircle className="h-5 w-5 text-green-500" />
      case 'good':
        return <CheckCircle className="h-5 w-5 text-blue-500" />
      case 'needs_work':
        return <AlertCircle className="h-5 w-5 text-yellow-500" />
      default:
        return null
    }
  }

  if (!file && !result) {
    return (
      <div className="p-8">
        <div className="text-center mb-8">
          <div className="bg-gradient-to-r from-blue-100 to-purple-100 rounded-full p-6 w-24 h-24 mx-auto mb-4 flex items-center justify-center">
            <FileText className="h-12 w-12 text-blue-600" />
          </div>
          <h2 className="text-2xl font-bold text-gray-800 mb-2">Document Intelligence Analyzer</h2>
          <p className="text-gray-600 max-w-lg mx-auto">
            Upload your resume for comprehensive AI-powered analysis including skills assessment, 
            optimization suggestions, and industry alignment scoring.
          </p>
        </div>

        <div
          {...getRootProps()}
          className={`border-2 border-dashed rounded-xl p-12 text-center transition-all cursor-pointer ${
            isDragActive
              ? 'border-blue-500 bg-blue-50'
              : 'border-gray-300 hover:border-gray-400 hover:bg-gray-50'
          }`}
        >
          <input {...getInputProps()} />
          <Upload className="h-12 w-12 text-gray-400 mx-auto mb-4" />
          <h3 className="text-lg font-semibold text-gray-700 mb-2">
            {isDragActive ? 'Drop your resume here' : 'Upload Resume'}
          </h3>
          <p className="text-gray-500 mb-4">
            Drag and drop your PDF resume, or click to browse
          </p>
          <div className="bg-gray-100 rounded-lg p-4 max-w-md mx-auto">
            <p className="text-sm text-gray-600">
              <strong>Supported:</strong> PDF files up to 10MB
            </p>
          </div>
        </div>

        <div className="mt-8 grid md:grid-cols-3 gap-6">
          <div className="text-center">
            <div className="bg-blue-100 rounded-lg p-4 mb-3">
              <Zap className="h-8 w-8 text-blue-600 mx-auto" />
            </div>
            <h4 className="font-semibold text-gray-800">Instant Analysis</h4>
            <p className="text-sm text-gray-600">Get comprehensive insights in seconds</p>
          </div>
          <div className="text-center">
            <div className="bg-green-100 rounded-lg p-4 mb-3">
              <Star className="h-8 w-8 text-green-600 mx-auto" />
            </div>
            <h4 className="font-semibold text-gray-800">Skills Matching</h4>
            <p className="text-sm text-gray-600">AI-powered skill relevance scoring</p>
          </div>
          <div className="text-center">
            <div className="bg-purple-100 rounded-lg p-4 mb-3">
              <TrendingUp className="h-8 w-8 text-purple-600 mx-auto" />
            </div>
            <h4 className="font-semibold text-gray-800">Optimization Tips</h4>
            <p className="text-sm text-gray-600">Actionable improvement suggestions</p>
          </div>
        </div>
      </div>
    )
  }

  if (analyzing) {
    return (
      <div className="p-8 text-center">
        <div className="max-w-md mx-auto">
          <div className="bg-gradient-to-r from-blue-100 to-purple-100 rounded-full p-6 w-24 h-24 mx-auto mb-6 flex items-center justify-center animate-pulse">
            <FileText className="h-12 w-12 text-blue-600" />
          </div>
          <h3 className="text-xl font-semibold text-gray-800 mb-4">Analyzing Your Resume</h3>
          <div className="bg-gray-200 rounded-full h-2 mb-4 overflow-hidden">
            <div className="bg-gradient-to-r from-blue-500 to-purple-500 h-full rounded-full animate-pulse" style={{ width: '70%' }}></div>
          </div>
          <p className="text-gray-600 mb-2">Processing document structure...</p>
          <p className="text-sm text-gray-500">This usually takes 15-30 seconds</p>
        </div>
      </div>
    )
  }

  return (
    <div className="p-8">
      {/* Header with Score */}
      <div className="flex items-center justify-between mb-8">
        <div>
          <h2 className="text-2xl font-bold text-gray-800 mb-2">Analysis Complete</h2>
          <p className="text-gray-600">Comprehensive resume analysis for: <strong>{file?.name}</strong></p>
        </div>
        <div className={`rounded-xl border-2 p-6 text-center ${getScoreBackground(result!.score)}`}>
          <div className={`text-3xl font-bold ${getScoreColor(result!.score)} mb-1`}>
            {result!.score}/100
          </div>
          <div className="text-sm font-medium text-gray-600">Overall Score</div>
        </div>
      </div>

      <div className="grid lg:grid-cols-2 gap-8">
        {/* Left Column */}
        <div className="space-y-6">
          {/* Strengths */}
          <div className="bg-green-50 border border-green-200 rounded-lg p-6">
            <h3 className="text-lg font-semibold text-green-800 mb-4 flex items-center">
              <CheckCircle className="h-5 w-5 mr-2" />
              Key Strengths
            </h3>
            <ul className="space-y-2">
              {result!.strengths.map((strength, index) => (
                <li key={index} className="flex items-start">
                  <div className="w-2 h-2 bg-green-500 rounded-full mt-2 mr-3 flex-shrink-0"></div>
                  <span className="text-green-700">{strength}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Section Analysis */}
          <div className="bg-white border rounded-lg p-6">
            <h3 className="text-lg font-semibold text-gray-800 mb-4 flex items-center">
              <Shield className="h-5 w-5 mr-2" />
              Section Analysis
            </h3>
            <div className="space-y-3">
              {result!.sections.map((section, index) => (
                <div key={index} className="flex items-center justify-between">
                  <span className="text-gray-700">{section.name}</span>
                  <div className="flex items-center">
                    {getSectionIcon(section.status)}
                    <span className="ml-2 text-sm capitalize text-gray-600">{section.status.replace('_', ' ')}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right Column */}
        <div className="space-y-6">
          {/* Improvements */}
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-6">
            <h3 className="text-lg font-semibold text-blue-800 mb-4 flex items-center">
              <TrendingUp className="h-5 w-5 mr-2" />
              Improvement Opportunities
            </h3>
            <ul className="space-y-2">
              {result!.improvements.map((improvement, index) => (
                <li key={index} className="flex items-start">
                  <div className="w-2 h-2 bg-blue-500 rounded-full mt-2 mr-3 flex-shrink-0"></div>
                  <span className="text-blue-700">{improvement}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Skills Analysis */}
          <div className="bg-white border rounded-lg p-6">
            <h3 className="text-lg font-semibold text-gray-800 mb-4">Skills Assessment</h3>
            <div className="space-y-4">
              {result!.skills.map((skill, index) => (
                <div key={index}>
                  <div className="flex justify-between mb-2">
                    <span className="text-gray-700 font-medium">{skill.name}</span>
                    <span className="text-gray-600">{skill.level}%</span>
                  </div>
                  <div className="bg-gray-200 rounded-full h-2">
                    <div 
                      className="bg-gradient-to-r from-blue-500 to-purple-500 h-2 rounded-full transition-all duration-500"
                      style={{ width: `${skill.level}%` }}
                    ></div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Keywords Section */}
      <div className="mt-8 bg-white border rounded-lg p-6">
        <h3 className="text-lg font-semibold text-gray-800 mb-4">Detected Keywords</h3>
        <div className="flex flex-wrap gap-2">
          {result!.keywords.map((keyword, index) => (
            <span 
              key={index}
              className="bg-gradient-to-r from-blue-100 to-purple-100 text-gray-700 px-3 py-1 rounded-full text-sm font-medium"
            >
              {keyword}
            </span>
          ))}
        </div>
      </div>

      {/* Action Buttons */}
      <div className="mt-8 flex justify-center space-x-4">
        <button
          onClick={() => {
            setFile(null)
            setResult(null)
          }}
          className="px-6 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50 transition-colors"
        >
          Analyze Another Resume
        </button>
        <button className="px-6 py-2 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-lg hover:from-blue-700 hover:to-purple-700 transition-colors">
          Download Report
        </button>
      </div>
    </div>
  )
}
