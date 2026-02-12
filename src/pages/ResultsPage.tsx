import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft, Brain, TrendingUp, AlertTriangle, CheckCircle2, Users, Activity } from 'lucide-react';
import { useAssessment } from '../contexts/AssessmentContext';

const assessmentIcons = {
  cognitive: Brain,
  motor: Activity,
  speech: Users,
  behavioral: TrendingUp
};

export default function ResultsPage() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { results } = useAssessment();

  const result = results.find(r => r.id === id);

  if (!result) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-semibold text-slate-900 mb-4">Report Not Available</h1>
          <button
            onClick={() => navigate('/dashboard')}
            className="bg-indigo-600 text-white px-6 py-3 rounded-lg hover:bg-indigo-700"
          >
            Back to Overview
          </button>
        </div>
      </div>
    );
  }

  const Icon = assessmentIcons[result.type as keyof typeof assessmentIcons] || Brain;

  const getRiskColor = (level: string) => {
    switch (level) {
      case 'low': return { bg: 'bg-emerald-50', text: 'text-emerald-800', border: 'border-emerald-200' };
      case 'moderate': return { bg: 'bg-amber-50', text: 'text-amber-800', border: 'border-amber-200' };
      case 'high': return { bg: 'bg-rose-50', text: 'text-rose-800', border: 'border-rose-200' };
      default: return { bg: 'bg-slate-50', text: 'text-slate-800', border: 'border-slate-200' };
    }
  };

  const riskColors = getRiskColor(result.riskLevel);

  const getScoreInterpretation = (score: number) => {
    if (score >= 85) return { level: 'Strong', description: 'Your results suggest well-maintained neurological function across tested areas.' };
    if (score >= 70) return { level: 'Typical', description: 'Your results fall within the expected range, with a few areas worth keeping an eye on.' };
    if (score >= 55) return { level: 'Borderline', description: 'Certain areas scored below typical ranges and may benefit from follow-up or lifestyle changes.' };
    return { level: 'Review Recommended', description: 'We suggest discussing these results with a qualified healthcare provider.' };
  };

  const scoreInterpretation = getScoreInterpretation(result.score);

  return (
    <div className="min-h-screen bg-slate-50 py-8">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-8">
          <button
            onClick={() => navigate('/dashboard')}
            className="flex items-center text-slate-500 hover:text-slate-700 mb-4"
          >
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back to Overview
          </button>

          <div className="flex items-center space-x-4">
            <div className="p-3 bg-indigo-50 rounded-lg">
              <Icon className="h-8 w-8 text-indigo-600" />
            </div>
            <div>
              <h1 className="text-3xl font-semibold text-slate-900 capitalize">
                {result.type} Screening Report
              </h1>
              <p className="text-slate-500">
                Completed on {new Date(result.completedAt).toLocaleDateString()} at{' '}
                {new Date(result.completedAt).toLocaleTimeString()}
              </p>
            </div>
          </div>
        </div>

        {/* Score Overview */}
        <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-8 mb-8">
          <div className="text-center mb-8">
            <div className="text-6xl font-semibold text-indigo-600 mb-2">{result.score}</div>
            <div className="text-lg text-slate-500 mb-4">out of 100</div>
            <div className={`inline-flex items-center px-5 py-2.5 rounded-full border ${riskColors.bg} ${riskColors.text} ${riskColors.border}`}>
              <div className="flex items-center space-x-2">
                {result.riskLevel === 'low' ? (
                  <CheckCircle2 className="h-5 w-5" />
                ) : (
                  <AlertTriangle className="h-5 w-5" />
                )}
                <span className="font-medium capitalize">{result.riskLevel} Risk Level</span>
              </div>
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            <div>
              <h3 className="text-lg font-medium text-slate-900 mb-4">What Your Score Means</h3>
              <div className="bg-slate-50 rounded-lg p-4">
                <div className="font-medium text-slate-900 mb-2">{scoreInterpretation.level}</div>
                <p className="text-slate-500 text-sm">{scoreInterpretation.description}</p>
              </div>
            </div>

            <div>
              <h3 className="text-lg font-medium text-slate-900 mb-4">Screening Summary</h3>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-slate-500">Screening Module:</span>
                  <span className="font-medium text-slate-900 capitalize">{result.type}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500">Questions Completed:</span>
                  <span className="font-medium text-slate-900">{Object.keys(result.responses).length}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500">Duration:</span>
                  <span className="font-medium text-slate-900">~15 minutes</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Recommendations */}
        <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-8 mb-8">
          <h2 className="text-xl font-semibold text-slate-900 mb-6">Suggested Next Steps</h2>
          <div className="space-y-3">
            {result.recommendations.map((recommendation, index) => (
              <div key={index} className="flex items-start space-x-3 p-4 bg-indigo-50 rounded-lg border border-indigo-100">
                <CheckCircle2 className="h-5 w-5 text-indigo-600 mt-0.5 flex-shrink-0" />
                <p className="text-slate-700 text-sm">{recommendation}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Risk-specific Information */}
        <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-8 mb-8">
          <h2 className="text-xl font-semibold text-slate-900 mb-6">Understanding Your Results</h2>

          {result.riskLevel === 'low' && (
            <div className="bg-emerald-50 border border-emerald-200 rounded-lg p-6">
              <h3 className="font-medium text-emerald-800 mb-3">Low Risk — Looking Good</h3>
              <p className="text-emerald-700 text-sm mb-4">
                Your screening shows strong performance across the tested domains with no notable red flags.
                Keep up your current habits and check back periodically.
              </p>
              <ul className="text-emerald-700 text-sm space-y-1">
                <li>• Stay active physically and mentally each day</li>
                <li>• Prioritize quality sleep and balanced nutrition</li>
                <li>• Re-screen every 6–12 months to track trends</li>
              </ul>
            </div>
          )}

          {result.riskLevel === 'moderate' && (
            <div className="bg-amber-50 border border-amber-200 rounded-lg p-6">
              <h3 className="font-medium text-amber-800 mb-3">Moderate Risk — Worth Monitoring</h3>
              <p className="text-amber-700 text-sm mb-4">
                Some areas in your screening fell slightly outside typical ranges. Small adjustments
                to your routine could make a meaningful difference over time.
              </p>
              <ul className="text-amber-700 text-sm space-y-1">
                <li>• Add regular brain-stimulating activities to your week</li>
                <li>• Share this report with your primary care provider</li>
                <li>• Re-screen in 3–6 months to measure progress</li>
              </ul>
            </div>
          )}

          {result.riskLevel === 'high' && (
            <div className="bg-rose-50 border border-rose-200 rounded-lg p-6">
              <h3 className="font-medium text-rose-800 mb-3">Elevated Risk — Professional Follow-Up Advised</h3>
              <p className="text-rose-700 text-sm mb-4">
                Your screening flagged areas that would benefit from a thorough clinical evaluation.
                We encourage you to connect with a healthcare professional soon.
              </p>
              <ul className="text-rose-700 text-sm space-y-1">
                <li>• Book a visit with your doctor or a neurologist</li>
                <li>• Share or print this report for your appointment</li>
                <li>• Ask about a comprehensive neurological workup</li>
              </ul>
            </div>
          )}
        </div>

        {/* Medical Disclaimer */}
        <div className="bg-amber-50 border border-amber-200 rounded-lg p-6">
          <div className="flex items-start space-x-3">
            <AlertTriangle className="h-5 w-5 text-amber-600 mt-0.5 flex-shrink-0" />
            <div>
              <h3 className="font-medium text-amber-800 mb-1 text-sm">Screening Disclaimer</h3>
              <p className="text-amber-700 text-xs leading-relaxed">
                This report is generated from a preliminary screening and is not a substitute for professional medical evaluation.
                It should not be interpreted as a diagnosis. For any concerns about your neurological health,
                please consult a licensed healthcare provider.
              </p>
            </div>
          </div>
        </div>

        {/* Actions */}
        <div className="flex flex-col sm:flex-row gap-4 mt-8">
          <button
            onClick={() => navigate(`/assessment/${result.type}`)}
            className="bg-indigo-600 text-white px-6 py-3 rounded-lg hover:bg-indigo-700 font-medium transition-colors"
          >
            Retake Screening
          </button>
          <button
            onClick={() => navigate('/education')}
            className="border border-slate-300 text-slate-700 px-6 py-3 rounded-lg hover:bg-slate-50 font-medium transition-colors"
          >
            Explore Resources
          </button>
        </div>
      </div>
    </div>
  );
}
