import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { 
  Brain, 
  TrendingUp, 
  Users, 
  Activity, 
  Calendar, 
  ArrowRight, 
  AlertCircle, 
  CheckCircle2, 
  BarChart3,
  Stethoscope,
  MessageSquare,
  FileText,
  Clock,
  Heart,
  Shield,
  Target,
  Zap,
  Eye,
  Upload,
  Download
} from 'lucide-react';
import { useAssessment } from '../contexts/AssessmentContext';
import TestAnalytics from '../components/analytics/TestAnalytics';
import AIInsightsComponent from '../components/ai/AIInsights';
import DoctorSuggestionSystem from '../components/medical/DoctorSuggestionSystem';

const assessmentTypes = [
  {
    id: 'cognitive',
    name: 'Thinking & Memory',
    icon: Brain,
    description: 'Evaluate recall, concentration, and mental agility',
    duration: '15-20 minutes',
    color: 'blue',
    riskFactors: ['Memory loss', 'Attention deficits', 'Processing speed issues']
  },
  {
    id: 'motor',
    name: 'Movement Analysis',
    icon: Activity,
    description: 'Identify tremor patterns and assess coordination',
    duration: '10-15 minutes',
    color: 'green',
    riskFactors: ['Tremors', 'Coordination problems', 'Balance issues']
  },
  {
    id: 'speech',
    name: 'Voice & Language',
    icon: MessageSquare,
    description: 'Measure speech rhythm, clarity, and vocal patterns',
    duration: '5-10 minutes',
    color: 'purple',
    riskFactors: ['Speech difficulties', 'Voice changes', 'Communication issues']
  },
  {
    id: 'behavioral',
    name: 'Mood & Behavior',
    icon: Users,
    description: 'Assess emotional wellbeing and behavioral trends',
    duration: '20-25 minutes',
    color: 'orange',
    riskFactors: ['Mood changes', 'Behavioral shifts', 'Personality changes']
  }
];

export default function PatientDashboard() {
  const { results, getLatestResult } = useAssessment();
  const [showAnalytics, setShowAnalytics] = useState(false);
  const [showAIInsights, setShowAIInsights] = useState(false);
  const [showDoctorConsultation, setShowDoctorConsultation] = useState(false);
  const [uploadedScans, setUploadedScans] = useState<any[]>([]);

  const getColorClasses = (color: string) => {
    const colors = {
      blue: 'bg-indigo-50 border-indigo-200 text-indigo-800 hover:bg-indigo-100',
      green: 'bg-cyan-50 border-cyan-200 text-cyan-800 hover:bg-cyan-100',
      purple: 'bg-sky-50 border-sky-200 text-sky-800 hover:bg-sky-100',
      orange: 'bg-amber-50 border-amber-200 text-amber-800 hover:bg-amber-100'
    };
    return colors[color as keyof typeof colors] || colors.blue;
  };

  const getRiskLevelColor = (riskLevel: string) => {
    switch (riskLevel) {
      case 'high': return 'text-rose-600 bg-rose-50 border-rose-200';
      case 'moderate': return 'text-amber-600 bg-amber-50 border-amber-200';
      case 'low': return 'text-emerald-600 bg-emerald-50 border-emerald-200';
      default: return 'text-slate-600 bg-slate-50 border-slate-200';
    }
  };

  const handleScanUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const files = event.target.files;
    if (files) {
      const newScans = Array.from(files).map(file => ({
        id: Date.now() + Math.random(),
        name: file.name,
        type: file.type,
        size: file.size,
        uploadDate: new Date().toISOString(),
        file: file
      }));
      setUploadedScans(prev => [...prev, ...newScans]);
    }
  };

  const latestResult = getLatestResult();

  return (
    <div className="min-h-screen bg-slate-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Welcome Header */}
        <div className="mb-8">
          <div className="flex justify-between items-start">
            <div>
              <h1 className="text-3xl md:text-4xl font-semibold text-slate-900 mb-2">
                Your Brain Wellness Dashboard
              </h1>
              <p className="text-xl text-slate-500">
                Track your brain wellness with intelligent screening tools
              </p>
            </div>
            <div className="flex space-x-2">
              <button
                onClick={() => setShowAnalytics(!showAnalytics)}
                className="flex items-center px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors"
              >
                <BarChart3 className="h-4 w-4 mr-2" />
                {showAnalytics ? 'Hide Analytics' : 'Show Analytics'}
              </button>
              <button
                onClick={() => setShowAIInsights(!showAIInsights)}
                className="flex items-center px-4 py-2 bg-cyan-600 text-white rounded-lg hover:bg-cyan-700 transition-colors"
              >
                <Brain className="h-4 w-4 mr-2" />
                {showAIInsights ? 'Hide AI Insights' : 'Show AI Insights'}
              </button>
            </div>
          </div>
        </div>

        {/* Analytics Section */}
        {showAnalytics && (
          <div className="mb-8">
            <TestAnalytics results={results} />
          </div>
        )}

        {/* AI Insights Section */}
        {showAIInsights && (
          <div className="mb-8">
            <AIInsightsComponent results={results} />
          </div>
        )}

        {/* Quick Stats */}
        {results.length > 0 && (
          <div className="grid md:grid-cols-3 gap-6 mb-8">
            <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-slate-500">Latest Screening</p>
                  <p className="text-2xl font-semibold text-slate-900">
                    {latestResult?.type?.charAt(0).toUpperCase() + latestResult?.type?.slice(1)}
                  </p>
                </div>
                <div className={`p-3 rounded-full ${getRiskLevelColor(latestResult?.riskLevel || 'low')}`}>
                  <Target className="h-6 w-6" />
                </div>
              </div>
              <div className="mt-4">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-slate-500">Risk Level</span>
                  <span className={`font-medium px-2 py-1 rounded-full text-xs ${
                    latestResult?.riskLevel === 'high' ? 'bg-rose-100 text-rose-800' :
                    latestResult?.riskLevel === 'moderate' ? 'bg-amber-100 text-amber-800' :
                    'bg-emerald-100 text-emerald-800'
                  }`}>
                    {latestResult?.riskLevel?.toUpperCase()}
                  </span>
                </div>
              </div>
            </div>

            <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-slate-500">Total Screenings</p>
                  <p className="text-2xl font-semibold text-slate-900">{results.length}</p>
                </div>
                <div className="p-3 rounded-full bg-indigo-50 text-indigo-600">
                  <FileText className="h-6 w-6" />
                </div>
              </div>
              <div className="mt-4">
                <div className="flex items-center text-sm text-slate-500">
                  <Calendar className="h-4 w-4 mr-1" />
                  <span>Last taken: {new Date(latestResult?.completedAt || '').toLocaleDateString()}</span>
                </div>
              </div>
            </div>

            <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-slate-500">Overall Score</p>
                  <p className="text-2xl font-semibold text-slate-900">{latestResult?.score || 0}/100</p>
                </div>
                <div className="p-3 rounded-full bg-emerald-50 text-emerald-600">
                  <TrendingUp className="h-6 w-6" />
                </div>
              </div>
              <div className="mt-4">
                <div className="w-full bg-slate-200 rounded-full h-2">
                  <div 
                    className="bg-emerald-600 h-2 rounded-full" 
                    style={{ width: `${latestResult?.score || 0}%` }}
                  ></div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Assessment Types */}
        <div className="mb-8">
          <h2 className="text-2xl font-semibold text-slate-900 mb-6">Screening Modules</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {assessmentTypes.map((assessment) => (
              <Link
                key={assessment.id}
                to={`/assessment/${assessment.id}`}
                className={`group p-6 rounded-xl border-2 transition-all duration-200 hover:shadow-md ${getColorClasses(assessment.color)}`}
              >
                <div className="flex items-center justify-between mb-4">
                  <assessment.icon className="h-8 w-8" />
                  <ArrowRight className="h-5 w-5 group-hover:translate-x-1 transition-transform" />
                </div>
                <h3 className="text-lg font-semibold mb-2">{assessment.name}</h3>
                <p className="text-sm mb-3 opacity-80">{assessment.description}</p>
                <div className="flex items-center text-xs opacity-70">
                  <Clock className="h-4 w-4 mr-1" />
                  <span>{assessment.duration}</span>
                </div>
              </Link>
            ))}
          </div>
        </div>

        {/* Medical Scans Upload */}
        <div className="mb-8">
          <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200">
            <h2 className="text-2xl font-semibold text-slate-900 mb-4">Submit Diagnostic Imagery</h2>
            <p className="text-slate-500 mb-6">
              Share your MRI, CT, EEG, or other diagnostic images for intelligent analysis and specialist review.
            </p>
            
            <div className="border-2 border-dashed border-indigo-300 rounded-lg p-8 text-center">
              <Upload className="h-12 w-12 text-slate-300 mx-auto mb-4" />
              <p className="text-lg font-medium text-slate-900 mb-2">Submit Diagnostic Imagery</p>
              <p className="text-slate-500 mb-4">Compatible with MRI, CT, EEG, X-Ray, and other clinical imaging formats</p>
              <input
                type="file"
                multiple
                accept="image/*,.dcm,.nii,.nii.gz"
                onChange={handleScanUpload}
                className="hidden"
                id="scan-upload"
              />
              <label
                htmlFor="scan-upload"
                className="inline-flex items-center px-6 py-3 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 cursor-pointer transition-colors"
              >
                <Upload className="h-5 w-5 mr-2" />
                Choose Files
              </label>
            </div>

            {/* Uploaded Scans */}
            {uploadedScans.length > 0 && (
              <div className="mt-6">
                <h3 className="text-lg font-semibold text-slate-900 mb-4">Submitted Images</h3>
                <div className="space-y-3">
                  {uploadedScans.map((scan) => (
                    <div key={scan.id} className="flex items-center justify-between p-4 bg-slate-50 rounded-lg">
                      <div className="flex items-center space-x-3">
                        <FileText className="h-5 w-5 text-slate-400" />
                        <div>
                          <p className="font-medium text-slate-900">{scan.name}</p>
                          <p className="text-sm text-slate-500">
                            {(scan.size / 1024 / 1024).toFixed(2)} MB • {new Date(scan.uploadDate).toLocaleDateString()}
                          </p>
                        </div>
                      </div>
                      <div className="flex space-x-2">
                        <button className="text-indigo-600 hover:text-indigo-700">
                          <Eye className="h-5 w-5" />
                        </button>
                        <button className="text-slate-500 hover:text-slate-700">
                          <Download className="h-5 w-5" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Doctor Consultation Section */}
        <div className="mb-8">
          <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200">
            <div className="flex justify-between items-center mb-6">
              <div>
                <h2 className="text-2xl font-semibold text-slate-900">Specialist Guidance</h2>
                <p className="text-slate-500">Receive expert medical guidance based on your screening results and imagery</p>
              </div>
              <button
                onClick={() => setShowDoctorConsultation(!showDoctorConsultation)}
                className="flex items-center px-4 py-2 bg-emerald-600 text-white rounded-lg hover:bg-emerald-700 transition-colors"
              >
                <Stethoscope className="h-4 w-4 mr-2" />
                {showDoctorConsultation ? 'Hide Guidance' : 'Get Specialist Advice'}
              </button>
            </div>

            {showDoctorConsultation && (
              <div className="border-t pt-6">
                <DoctorSuggestionSystem 
                  patientResults={results}
                  uploadedScans={uploadedScans}
                />
              </div>
            )}
          </div>
        </div>

        {/* Health Tips */}
        <div className="bg-gradient-to-r from-slate-50 to-cyan-50/30 p-6 rounded-xl border border-slate-200">
          <h2 className="text-2xl font-semibold text-slate-900 mb-4">Brain Health Insights</h2>
          <div className="grid md:grid-cols-2 gap-6">
            <div className="flex items-start space-x-3">
              <div className="p-2 bg-indigo-50 rounded-lg">
                <Heart className="h-6 w-6 text-indigo-600" />
              </div>
              <div>
                <h3 className="font-semibold text-slate-900 mb-1">Stay Physically Active</h3>
                <p className="text-slate-500 text-sm">
                  Consistent movement supports cognitive function and lowers the likelihood of neurodegenerative issues.
                </p>
              </div>
            </div>
            <div className="flex items-start space-x-3">
              <div className="p-2 bg-cyan-50 rounded-lg">
                <Shield className="h-6 w-6 text-cyan-600" />
              </div>
              <div>
                <h3 className="font-semibold text-slate-900 mb-1">Challenge Your Mind</h3>
                <p className="text-slate-500 text-sm">
                  Engage your brain regularly through problem-solving, reading, and picking up new hobbies.
                </p>
              </div>
            </div>
            <div className="flex items-start space-x-3">
              <div className="p-2 bg-sky-50 rounded-lg">
                <Zap className="h-6 w-6 text-sky-600" />
              </div>
              <div>
                <h3 className="font-semibold text-slate-900 mb-1">Prioritize Rest</h3>
                <p className="text-slate-500 text-sm">
                  Target 7-9 hours of nightly sleep to strengthen neural pathways and enhance memory retention.
                </p>
              </div>
            </div>
            <div className="flex items-start space-x-3">
              <div className="p-2 bg-amber-50 rounded-lg">
                <Target className="h-6 w-6 text-amber-600" />
              </div>
              <div>
                <h3 className="font-semibold text-slate-900 mb-1">Consistent Check-Ins</h3>
                <p className="text-slate-500 text-sm">
                  Complete screenings on a routine basis to monitor trends and detect concerns at the earliest stage.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}