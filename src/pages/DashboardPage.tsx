import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Brain, TrendingUp, Users, Activity, Calendar, ArrowRight, AlertCircle, CheckCircle2, BarChart3 } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import { useAssessment } from '../contexts/AssessmentContext';
import TestAnalytics from '../components/analytics/TestAnalytics';
import AIInsightsComponent from '../components/ai/AIInsights';

const assessmentTypes = [
  {
    id: 'cognitive',
    name: 'Thinking & Memory',
    icon: Brain,
    description: 'Evaluate recall, concentration, and mental agility',
    duration: '15-20 minutes',
    color: 'blue',
    conditions: ['Alzheimer\'s', 'Dementia']
  },
  {
    id: 'motor',
    name: 'Movement Analysis',
    icon: Activity,
    description: 'Identify tremor patterns and assess coordination',
    duration: '10-15 minutes',
    color: 'teal',
    conditions: ['Parkinson\'s', 'Movement Disorders']
  },
  {
    id: 'speech',
    name: 'Voice & Language',
    icon: Users,
    description: 'Measure speech rhythm, clarity, and articulation',
    duration: '5-10 minutes',
    color: 'green',
    conditions: ['Various neurological conditions']
  },
  {
    id: 'behavioral',
    name: 'Mood & Behavior',
    icon: TrendingUp,
    description: 'Assess emotional wellbeing and behavioral trends',
    duration: '10-12 minutes',
    color: 'purple',
    conditions: ['Depression', 'Anxiety', 'Behavioral changes']
  }
];

export default function DashboardPage() {
  const { user } = useAuth();
  const { results, getLatestResult } = useAssessment();
  const [showAnalytics, setShowAnalytics] = useState(false);
  const [showAIInsights, setShowAIInsights] = useState(false);

  const getColorClasses = (color: string) => {
    const colors = {
      blue: 'bg-indigo-50 border-indigo-200 text-indigo-800',
      teal: 'bg-cyan-50 border-cyan-200 text-cyan-800',
      green: 'bg-emerald-50 border-emerald-200 text-emerald-800',
      purple: 'bg-sky-50 border-sky-200 text-sky-800'
    };
    return colors[color as keyof typeof colors] || colors.blue;
  };

  const getRiskColor = (level: string) => {
    switch (level) {
      case 'low': return 'text-emerald-600 bg-emerald-100';
      case 'moderate': return 'text-amber-600 bg-amber-100';
      case 'high': return 'text-rose-600 bg-rose-100';
      default: return 'text-slate-600 bg-slate-100';
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Welcome Header */}
        <div className="mb-8">
          <div className="flex justify-between items-start">
            <div>
              <h1 className="text-3xl md:text-4xl font-semibold text-slate-900 mb-2">
                Welcome back, {user?.name}
              </h1>
              <p className="text-xl text-slate-500">
                Track your neurological wellness with our intelligent screening tools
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
                  <p className="text-sm font-medium text-slate-500">Total Screenings</p>
                  <p className="text-3xl font-bold text-slate-900">{results.length}</p>
                </div>
                <CheckCircle2 className="h-12 w-12 text-emerald-500" />
              </div>
            </div>

            <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-slate-500">Latest Score</p>
                  <p className="text-3xl font-bold text-slate-900">{results[0]?.score || 0}/100</p>
                </div>
                <TrendingUp className="h-12 w-12 text-indigo-500" />
              </div>
            </div>

            <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-slate-500">Risk Level</p>
                  <p className={`text-2xl font-bold capitalize ${getRiskColor(results[0]?.riskLevel || 'low').split(' ')[0]}`}>
                    {results[0]?.riskLevel || 'Low'}
                  </p>
                </div>
                <AlertCircle className="h-12 w-12 text-amber-500" />
              </div>
            </div>
          </div>
        )}

        {/* Assessment Cards */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-semibold text-slate-900">Screening Modules</h2>
            <div className="flex items-center space-x-2 text-sm text-slate-500">
              <Calendar className="h-4 w-4" />
              <span>Suggested: Screen once a week</span>
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            {assessmentTypes.map((assessment) => {
              const Icon = assessment.icon;
              const latestResult = getLatestResult(assessment.id);
              
              return (
                <div key={assessment.id} className="bg-white rounded-xl shadow-md border border-slate-200 hover:shadow-md transition-shadow">
                  <div className="p-6">
                    <div className="flex items-start justify-between mb-4">
                      <div className="flex items-center space-x-3">
                        <div className={`p-3 rounded-lg ${getColorClasses(assessment.color)}`}>
                          <Icon className="h-6 w-6" />
                        </div>
                        <div>
                          <h3 className="text-xl font-semibold text-slate-900">{assessment.name}</h3>
                          <p className="text-sm text-slate-500">{assessment.duration}</p>
                        </div>
                      </div>
                      {latestResult && (
                        <div className={`px-3 py-1 rounded-full text-xs font-medium ${getRiskColor(latestResult.riskLevel)}`}>
                          {latestResult.riskLevel} risk
                        </div>
                      )}
                    </div>

                    <p className="text-slate-500 mb-4">{assessment.description}</p>

                    <div className="mb-4">
                      <p className="text-sm font-medium text-slate-600 mb-2">Screens for:</p>
                      <div className="flex flex-wrap gap-2">
                        {assessment.conditions.map((condition) => (
                          <span key={condition} className="px-2 py-1 bg-slate-100 text-slate-600 text-xs rounded-full">
                            {condition}
                          </span>
                        ))}
                      </div>
                    </div>

                    {latestResult && (
                      <div className="bg-slate-50 rounded-lg p-3 mb-4">
                        <div className="flex justify-between items-center">
                          <span className="text-sm text-slate-500">Last run:</span>
                          <span className="text-sm font-medium text-slate-900">
                            {new Date(latestResult.completedAt).toLocaleDateString()}
                          </span>
                        </div>
                        <div className="flex justify-between items-center">
                          <span className="text-sm text-slate-500">Score:</span>
                          <span className="text-sm font-medium text-slate-900">{latestResult.score}/100</span>
                        </div>
                      </div>
                    )}

                    <Link
                      to={`/assessment/${assessment.id}`}
                      className="w-full bg-gray-900 text-white py-3 px-4 rounded-lg font-medium hover:bg-gray-800 transition-colors flex items-center justify-center space-x-2"
                    >
                      <span>{latestResult ? 'Redo Screening' : 'Begin Screening'}</span>
                      <ArrowRight className="h-4 w-4" />
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Recent Results */}
        {results.length > 0 && (
          <div className="bg-white rounded-xl shadow-md border border-slate-200">
            <div className="p-6 border-b border-slate-200">
              <h2 className="text-2xl font-semibold text-slate-900">Recent Screening Reports</h2>
            </div>
            <div className="p-6">
              <div className="space-y-4">
                {results.slice(0, 5).map((result) => (
                  <div key={result.id} className="flex items-center justify-between p-4 bg-slate-50 rounded-lg">
                    <div className="flex items-center space-x-4">
                      <div className={`w-3 h-3 rounded-full ${
                        result.riskLevel === 'low' ? 'bg-emerald-500' :
                        result.riskLevel === 'moderate' ? 'bg-amber-500' : 'bg-rose-500'
                      }`}></div>
                      <div>
                        <h3 className="font-medium text-slate-900 capitalize">{result.type} Screening</h3>
                        <p className="text-sm text-slate-500">
                          {new Date(result.completedAt).toLocaleDateString()} • Score: {result.score}/100
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center space-x-4">
                      <span className={`px-3 py-1 rounded-full text-sm font-medium ${getRiskColor(result.riskLevel)}`}>
                        {result.riskLevel} risk
                      </span>
                      <Link
                        to={`/results/${result.id}`}
                        className="text-indigo-600 hover:text-indigo-700 font-medium"
                      >
                        See Report
                      </Link>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Educational Resources */}
        <div className="mt-8 bg-indigo-900 rounded-xl text-white p-8">
          <div className="text-center">
            <h2 className="text-2xl font-semibold mb-4">Ready to Check In on Your Brain Health?</h2>
            <p className="text-indigo-200 mb-6 max-w-2xl mx-auto">
              Browse curated articles, the latest findings, and specialist guidance on preserving cognitive wellness.
            </p>
            <Link
              to="/education"
              className="inline-flex items-center bg-white text-indigo-900 px-6 py-3 rounded-lg font-semibold hover:bg-indigo-50 transition-colors"
            >
              Explore Resources
              <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}