import React from 'react';
import { Link } from 'react-router-dom';
import { Brain, ShieldCheck, Activity, Mic, BarChart3, ArrowRight, AlertTriangle, Sparkles, ClipboardList, LineChart, UserCheck } from 'lucide-react';

export default function HomePage() {
  return (
    <div className="min-h-screen">
      {/* Hero Section — left-aligned with illustration area */}
      <div className="bg-gradient-to-br from-indigo-950 via-indigo-900 to-slate-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-28">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <div className="inline-flex items-center space-x-2 bg-indigo-800/50 border border-indigo-700/50 rounded-full px-4 py-1.5 mb-6">
                <Sparkles className="h-3.5 w-3.5 text-cyan-400" />
                <span className="text-xs font-medium text-indigo-200 tracking-wide">AI-Powered Neurological Screening</span>
              </div>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 leading-tight">
                Know Your Brain.
                <span className="text-cyan-400 block">Protect Your Future.</span>
              </h1>
              <p className="text-lg text-indigo-200 mb-8 leading-relaxed max-w-xl">
                NeuroScan helps you detect early markers of cognitive decline, movement irregularities,
                and cerebrovascular risk through guided, at-home screenings.
              </p>
              <div className="flex flex-col sm:flex-row gap-3 mb-8">
                <Link
                  to="/register"
                  className="inline-flex items-center justify-center bg-cyan-500 text-white px-7 py-3.5 rounded-lg font-semibold hover:bg-cyan-600 transition-colors"
                >
                  Start Free Screening
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
                <Link
                  to="/doctor-login"
                  className="inline-flex items-center justify-center border border-indigo-500 text-indigo-100 px-7 py-3.5 rounded-lg font-medium hover:bg-indigo-800/50 transition-colors"
                >
                  Clinician Access
                </Link>
              </div>
              <p className="text-indigo-400 text-sm">No cost · No credit card · End-to-end encrypted</p>
            </div>

            {/* Right side — stats grid */}
            <div className="hidden lg:grid grid-cols-2 gap-4">
              <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-6">
                <div className="text-3xl font-bold text-cyan-400 mb-1">4</div>
                <div className="text-sm text-indigo-300">Screening Modules</div>
                <p className="text-xs text-indigo-400 mt-2">Cognitive, motor, speech & behavioral</p>
              </div>
              <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-6">
                <div className="text-3xl font-bold text-cyan-400 mb-1">~15 min</div>
                <div className="text-sm text-indigo-300">Per Screening</div>
                <p className="text-xs text-indigo-400 mt-2">Quick yet comprehensive analysis</p>
              </div>
              <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-6">
                <div className="text-3xl font-bold text-cyan-400 mb-1">Instant</div>
                <div className="text-sm text-indigo-300">Results & Insights</div>
                <p className="text-xs text-indigo-400 mt-2">AI-generated report immediately</p>
              </div>
              <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-6">
                <div className="text-3xl font-bold text-cyan-400 mb-1">100%</div>
                <div className="text-sm text-indigo-300">Private & Secure</div>
                <p className="text-xs text-indigo-400 mt-2">Your data stays yours</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Disclaimer bar */}
      <div className="bg-amber-50 border-b border-amber-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3">
          <div className="flex items-center space-x-3">
            <AlertTriangle className="h-4 w-4 text-amber-600 flex-shrink-0" />
            <p className="text-amber-800 text-xs">
              <strong>Notice:</strong> NeuroScan is a screening tool for informational purposes only. It does not provide a clinical diagnosis. Consult a licensed healthcare professional for medical concerns.
            </p>
          </div>
        </div>
      </div>

      {/* How It Works — 3-step horizontal flow */}
      <div className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <h2 className="text-3xl font-bold text-slate-900 mb-3">
              How NeuroScan Works
            </h2>
            <p className="text-slate-500 max-w-2xl mx-auto">
              Three simple steps to understanding your neurological health
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="relative text-center">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-indigo-100 rounded-2xl mb-5">
                <ClipboardList className="h-8 w-8 text-indigo-600" />
              </div>
              <div className="absolute top-8 left-[60%] w-[80%] h-px bg-slate-200 hidden md:block"></div>
              <h3 className="text-lg font-semibold text-slate-900 mb-2">1. Pick a Module</h3>
              <p className="text-slate-500 text-sm leading-relaxed">
                Choose from cognitive, movement, voice, or mood screenings based on your concern
              </p>
            </div>

            <div className="relative text-center">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-cyan-100 rounded-2xl mb-5">
                <Brain className="h-8 w-8 text-cyan-600" />
              </div>
              <div className="absolute top-8 left-[60%] w-[80%] h-px bg-slate-200 hidden md:block"></div>
              <h3 className="text-lg font-semibold text-slate-900 mb-2">2. Complete Tasks</h3>
              <p className="text-slate-500 text-sm leading-relaxed">
                Follow guided exercises — memory games, motor tests, speech recordings, and questionnaires
              </p>
            </div>

            <div className="text-center">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-emerald-100 rounded-2xl mb-5">
                <LineChart className="h-8 w-8 text-emerald-600" />
              </div>
              <h3 className="text-lg font-semibold text-slate-900 mb-2">3. Get Your Report</h3>
              <p className="text-slate-500 text-sm leading-relaxed">
                Receive an instant risk assessment with personalized recommendations and next steps
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Screening Modules — 2x2 grid with left descriptions */}
      <div className="py-20 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <h2 className="text-3xl font-bold text-slate-900 mb-3">
              What We Screen For
            </h2>
            <p className="text-slate-500 max-w-2xl mx-auto">
              Each module is built on validated clinical methodologies and targets a distinct neurological domain
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            <div className="bg-white p-7 rounded-xl border border-slate-200 hover:shadow-md transition-shadow flex items-start space-x-5">
              <div className="flex-shrink-0 w-12 h-12 bg-indigo-100 rounded-xl flex items-center justify-center">
                <Brain className="h-6 w-6 text-indigo-600" />
              </div>
              <div>
                <h3 className="text-lg font-semibold text-slate-900 mb-1">Thinking & Memory</h3>
                <p className="text-slate-500 text-sm leading-relaxed">
                  Interactive exercises that measure recall, concentration, pattern recognition, and mental agility to flag early cognitive shifts.
                </p>
              </div>
            </div>

            <div className="bg-white p-7 rounded-xl border border-slate-200 hover:shadow-md transition-shadow flex items-start space-x-5">
              <div className="flex-shrink-0 w-12 h-12 bg-cyan-100 rounded-xl flex items-center justify-center">
                <Activity className="h-6 w-6 text-cyan-600" />
              </div>
              <div>
                <h3 className="text-lg font-semibold text-slate-900 mb-1">Movement & Coordination</h3>
                <p className="text-slate-500 text-sm leading-relaxed">
                  Sensor-based tests detect tremors, tap-speed irregularities, and drawing precision to assess motor function.
                </p>
              </div>
            </div>

            <div className="bg-white p-7 rounded-xl border border-slate-200 hover:shadow-md transition-shadow flex items-start space-x-5">
              <div className="flex-shrink-0 w-12 h-12 bg-sky-100 rounded-xl flex items-center justify-center">
                <Mic className="h-6 w-6 text-sky-600" />
              </div>
              <div>
                <h3 className="text-lg font-semibold text-slate-900 mb-1">Voice & Language</h3>
                <p className="text-slate-500 text-sm leading-relaxed">
                  Audio analysis evaluates speech clarity, rhythm, naming speed, and vocal quality for neurological warning signs.
                </p>
              </div>
            </div>

            <div className="bg-white p-7 rounded-xl border border-slate-200 hover:shadow-md transition-shadow flex items-start space-x-5">
              <div className="flex-shrink-0 w-12 h-12 bg-amber-100 rounded-xl flex items-center justify-center">
                <BarChart3 className="h-6 w-6 text-amber-600" />
              </div>
              <div>
                <h3 className="text-lg font-semibold text-slate-900 mb-1">Mood & Behavior</h3>
                <p className="text-slate-500 text-sm leading-relaxed">
                  Validated questionnaires assess emotional wellbeing, anxiety levels, sleep quality, and behavioral trends.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Trust Section — horizontal cards */}
      <div className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center p-6">
              <div className="inline-flex items-center justify-center w-12 h-12 bg-emerald-100 rounded-full mb-4">
                <ShieldCheck className="h-6 w-6 text-emerald-600" />
              </div>
              <h3 className="font-semibold text-slate-900 mb-2">Grounded in Research</h3>
              <p className="text-slate-500 text-sm">
                Built on peer-reviewed neurological research and standardized clinical screening protocols
              </p>
            </div>
            <div className="text-center p-6">
              <div className="inline-flex items-center justify-center w-12 h-12 bg-indigo-100 rounded-full mb-4">
                <UserCheck className="h-6 w-6 text-indigo-600" />
              </div>
              <h3 className="font-semibold text-slate-900 mb-2">Designed for Everyone</h3>
              <p className="text-slate-500 text-sm">
                Accessible at-home screenings — no clinic visits, no specialist waitlists, no barriers
              </p>
            </div>
            <div className="text-center p-6">
              <div className="inline-flex items-center justify-center w-12 h-12 bg-cyan-100 rounded-full mb-4">
                <LineChart className="h-6 w-6 text-cyan-600" />
              </div>
              <h3 className="font-semibold text-slate-900 mb-2">Track Over Time</h3>
              <p className="text-slate-500 text-sm">
                Monitor trends with repeated screenings and share progress reports with your care team
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* CTA Section */}
      <div className="bg-gradient-to-r from-indigo-900 to-slate-900 py-16">
        <div className="max-w-3xl mx-auto text-center px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-white mb-4">
            Take the First Step Today
          </h2>
          <p className="text-indigo-200 mb-8 leading-relaxed">
            A 15-minute screening can give you valuable insight into your brain health.
            No risk, no cost — just answers.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Link
              to="/register"
              className="inline-flex items-center justify-center bg-cyan-500 text-white px-8 py-3.5 rounded-lg font-semibold hover:bg-cyan-600 transition-colors"
            >
              Create Free Account
              <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
            <Link
              to="/education"
              className="inline-flex items-center justify-center border border-indigo-500 text-indigo-200 px-8 py-3.5 rounded-lg font-medium hover:bg-indigo-800/50 transition-colors"
            >
              Browse Resources
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
