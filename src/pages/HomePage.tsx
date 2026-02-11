import React from 'react';
import { Link } from 'react-router-dom';
import { Brain, Shield, Users, TrendingUp, ArrowRight, CheckCircle, AlertTriangle } from 'lucide-react';

export default function HomePage() {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <div className="bg-gradient-to-br from-indigo-950 via-indigo-900 to-indigo-800 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
          <div className="text-center">
            <h1 className="text-4xl md:text-6xl font-light mb-6 tracking-tight">
              Early Detection for
              <span className="font-semibold block mt-2">Neurological Health</span>
            </h1>
            <p className="text-lg md:text-xl mb-10 text-indigo-200 max-w-3xl mx-auto leading-relaxed font-light">
              AI-powered assessments to identify early signs of Alzheimer's, Parkinson's,
              Epilepsy, and Stroke through accessible, scientifically-backed screening tools.
            </p>

            {/* Medical Disclaimer */}
            <div className="bg-amber-500/10 border border-amber-400/30 rounded-lg p-5 mb-10 max-w-3xl mx-auto">
              <div className="flex items-start space-x-3">
                <AlertTriangle className="h-5 w-5 text-amber-300 mt-0.5 flex-shrink-0" />
                <div className="text-left">
                  <h3 className="font-medium text-amber-200 mb-1 text-sm">Medical Disclaimer</h3>
                  <p className="text-amber-200/80 text-sm leading-relaxed">
                    This platform is for educational and screening purposes only. It does not provide medical diagnosis
                    or replace professional medical advice. Always consult qualified healthcare providers for medical concerns.
                  </p>
                </div>
              </div>
            </div>

            <div className="space-y-4 sm:space-y-0 sm:space-x-4 sm:flex sm:justify-center">
              <Link
                to="/patient-login"
                className="inline-flex items-center bg-white text-indigo-900 px-8 py-3.5 rounded-lg font-semibold hover:bg-indigo-50 transition-colors"
              >
                Patient Login
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
              <Link
                to="/doctor-login"
                className="inline-flex items-center bg-cyan-500 text-white px-8 py-3.5 rounded-lg font-semibold hover:bg-cyan-600 transition-colors"
              >
                Doctor Portal
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
              <Link
                to="/education"
                className="inline-flex items-center border border-indigo-400 text-indigo-100 px-8 py-3.5 rounded-lg font-medium hover:bg-indigo-800 transition-colors"
              >
                Learn More
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Features Section */}
      <div className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-semibold text-slate-900 mb-4">
              Comprehensive Neurological Screening
            </h2>
            <p className="text-lg text-slate-500 max-w-3xl mx-auto">
              Multi-modal assessments designed for accessibility and clinical accuracy
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="text-center p-8 rounded-xl border border-slate-200 hover:border-indigo-200 hover:shadow-md transition-all">
              <div className="inline-flex items-center justify-center w-14 h-14 bg-indigo-50 rounded-xl mb-5">
                <Brain className="h-7 w-7 text-indigo-600" />
              </div>
              <h3 className="text-lg font-semibold text-slate-900 mb-2">Cognitive Assessment</h3>
              <p className="text-slate-500 text-sm leading-relaxed">
                Memory, attention, and processing speed tests designed for early detection
              </p>
            </div>

            <div className="text-center p-8 rounded-xl border border-slate-200 hover:border-cyan-200 hover:shadow-md transition-all">
              <div className="inline-flex items-center justify-center w-14 h-14 bg-cyan-50 rounded-xl mb-5">
                <TrendingUp className="h-7 w-7 text-cyan-600" />
              </div>
              <h3 className="text-lg font-semibold text-slate-900 mb-2">Motor Function</h3>
              <p className="text-slate-500 text-sm leading-relaxed">
                Tremor detection and coordination analysis using device sensors
              </p>
            </div>

            <div className="text-center p-8 rounded-xl border border-slate-200 hover:border-sky-200 hover:shadow-md transition-all">
              <div className="inline-flex items-center justify-center w-14 h-14 bg-sky-50 rounded-xl mb-5">
                <Users className="h-7 w-7 text-sky-600" />
              </div>
              <h3 className="text-lg font-semibold text-slate-900 mb-2">Speech Analysis</h3>
              <p className="text-slate-500 text-sm leading-relaxed">
                Voice pattern recognition for early neurological indicators
              </p>
            </div>

            <div className="text-center p-8 rounded-xl border border-slate-200 hover:border-emerald-200 hover:shadow-md transition-all">
              <div className="inline-flex items-center justify-center w-14 h-14 bg-emerald-50 rounded-xl mb-5">
                <Shield className="h-7 w-7 text-emerald-600" />
              </div>
              <h3 className="text-lg font-semibold text-slate-900 mb-2">Secure & Private</h3>
              <p className="text-slate-500 text-sm leading-relaxed">
                HIPAA-compliant data protection with encrypted health information
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Benefits Section */}
      <div className="py-24 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-semibold text-slate-900 mb-8">
                Why Early Detection Matters
              </h2>
              <div className="space-y-6">
                <div className="flex items-start space-x-4">
                  <CheckCircle className="h-5 w-5 text-emerald-600 mt-1 flex-shrink-0" />
                  <div>
                    <h3 className="text-lg font-medium text-slate-900 mb-1">Better Outcomes</h3>
                    <p className="text-slate-500 text-sm">Early intervention can significantly slow disease progression and improve quality of life</p>
                  </div>
                </div>
                <div className="flex items-start space-x-4">
                  <CheckCircle className="h-5 w-5 text-emerald-600 mt-1 flex-shrink-0" />
                  <div>
                    <h3 className="text-lg font-medium text-slate-900 mb-1">Accessible Testing</h3>
                    <p className="text-slate-500 text-sm">Convenient at-home assessments eliminate barriers to neurological screening</p>
                  </div>
                </div>
                <div className="flex items-start space-x-4">
                  <CheckCircle className="h-5 w-5 text-emerald-600 mt-1 flex-shrink-0" />
                  <div>
                    <h3 className="text-lg font-medium text-slate-900 mb-1">Evidence-Based</h3>
                    <p className="text-slate-500 text-sm">AI models trained on clinical research and validated assessment protocols</p>
                  </div>
                </div>
                <div className="flex items-start space-x-4">
                  <CheckCircle className="h-5 w-5 text-emerald-600 mt-1 flex-shrink-0" />
                  <div>
                    <h3 className="text-lg font-medium text-slate-900 mb-1">Family Peace of Mind</h3>
                    <p className="text-slate-500 text-sm">Monitor loved ones' neurological health with regular, objective assessments</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-200">
              <h3 className="text-xl font-semibold text-slate-900 mb-6">Conditions We Screen For</h3>
              <div className="space-y-3">
                <div className="flex items-center space-x-3 p-4 bg-indigo-50 rounded-lg border border-indigo-100">
                  <div className="w-2.5 h-2.5 bg-indigo-600 rounded-full"></div>
                  <span className="font-medium text-slate-800">Alzheimer's Disease</span>
                </div>
                <div className="flex items-center space-x-3 p-4 bg-cyan-50 rounded-lg border border-cyan-100">
                  <div className="w-2.5 h-2.5 bg-cyan-600 rounded-full"></div>
                  <span className="font-medium text-slate-800">Parkinson's Disease</span>
                </div>
                <div className="flex items-center space-x-3 p-4 bg-emerald-50 rounded-lg border border-emerald-100">
                  <div className="w-2.5 h-2.5 bg-emerald-600 rounded-full"></div>
                  <span className="font-medium text-slate-800">Epilepsy</span>
                </div>
                <div className="flex items-center space-x-3 p-4 bg-rose-50 rounded-lg border border-rose-100">
                  <div className="w-2.5 h-2.5 bg-rose-600 rounded-full"></div>
                  <span className="font-medium text-slate-800">Stroke Risk</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* CTA Section */}
      <div className="py-24 bg-indigo-900">
        <div className="max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl md:text-4xl font-semibold text-white mb-6">
            Take Control of Your Neurological Health
          </h2>
          <p className="text-lg text-indigo-200 mb-10 leading-relaxed font-light">
            Proactively monitor your brain health with our AI-powered screening platform.
          </p>
          <div className="space-y-4 sm:space-y-0 sm:space-x-4 sm:flex sm:justify-center">
            <Link
              to="/patient-login"
              className="inline-flex items-center bg-white text-indigo-900 px-8 py-3.5 rounded-lg font-semibold hover:bg-indigo-50 transition-colors"
            >
              Patient Portal
              <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
            <Link
              to="/doctor-login"
              className="inline-flex items-center bg-cyan-500 text-white px-8 py-3.5 rounded-lg font-semibold hover:bg-cyan-600 transition-colors"
            >
              Doctor Portal
              <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </div>
          <p className="text-indigo-300 mt-6 text-sm">
            Free to start · No credit card required · HIPAA compliant
          </p>
        </div>
      </div>
    </div>
  );
}
