import React, { useState } from 'react';
import { Brain, Heart, Activity, BookOpen, Users, ArrowRight, ExternalLink } from 'lucide-react';

const conditions = [
  {
    id: 'alzheimers',
    name: "Alzheimer's Disease",
    icon: Brain,
    description: 'Progressive brain disorder affecting memory, thinking, and behavior',
    prevalence: '6.5 million Americans',
    color: 'indigo',
    symptoms: [
      'Memory loss that disrupts daily life',
      'Challenges in planning or solving problems',
      'Difficulty completing familiar tasks',
      'Confusion with time or place',
      'Changes in mood and personality'
    ],
    riskFactors: [
      'Age (65 and older)',
      'Family history',
      'Head trauma',
      'Cardiovascular disease',
      'Diabetes'
    ],
    prevention: [
      'Regular physical exercise',
      'Healthy diet (Mediterranean)',
      'Mental stimulation',
      'Quality sleep',
      'Social engagement'
    ]
  },
  {
    id: 'parkinsons',
    name: "Parkinson's Disease",
    icon: Activity,
    description: 'Progressive nervous system disorder affecting movement',
    prevalence: '1 million Americans',
    color: 'cyan',
    symptoms: [
      'Tremor, usually in hands',
      'Slowed movement (bradykinesia)',
      'Rigid muscles',
      'Impaired posture and balance',
      'Changes in speech and writing'
    ],
    riskFactors: [
      'Age (risk increases with age)',
      'Heredity (rare genetic mutations)',
      'Sex (men more likely)',
      'Exposure to toxins',
      'Head trauma'
    ],
    prevention: [
      'Regular aerobic exercise',
      'Caffeine consumption (moderate)',
      'Green tea consumption',
      'Avoiding pesticide exposure',
      'Maintaining healthy weight'
    ]
  },
  {
    id: 'stroke',
    name: 'Stroke',
    icon: Heart,
    description: 'Brain attack caused by interrupted blood supply',
    prevalence: '795,000 Americans annually',
    color: 'rose',
    symptoms: [
      'Sudden numbness or weakness',
      'Confusion or trouble speaking',
      'Vision problems',
      'Trouble walking or dizziness',
      'Severe headache'
    ],
    riskFactors: [
      'High blood pressure',
      'Smoking',
      'Diabetes',
      'High cholesterol',
      'Heart disease'
    ],
    prevention: [
      'Control blood pressure',
      'Quit smoking',
      'Manage diabetes',
      'Exercise regularly',
      'Healthy diet'
    ]
  },
  {
    id: 'epilepsy',
    name: 'Epilepsy',
    icon: Brain,
    description: 'Neurological disorder causing recurrent seizures',
    prevalence: '3.4 million Americans',
    color: 'sky',
    symptoms: [
      'Temporary confusion',
      'Staring spells',
      'Uncontrollable jerking',
      'Loss of consciousness',
      'Psychic symptoms'
    ],
    riskFactors: [
      'Age (young children and older adults)',
      'Family history',
      'Head trauma',
      'Stroke and vascular diseases',
      'Brain infections'
    ],
    prevention: [
      'Prevent head injuries',
      'Lower stroke and heart disease risk',
      'Get vaccinated',
      'Wash hands frequently',
      'Practice safe behaviors'
    ]
  }
];

const resources = [
  {
    title: 'Alzheimer\'s Association',
    description: 'Comprehensive resources for patients and families',
    url: 'https://www.alz.org',
    category: 'Organization'
  },
  {
    title: 'Parkinson\'s Foundation',
    description: 'Support and education for Parkinson\'s disease',
    url: 'https://www.parkinson.org',
    category: 'Organization'
  },
  {
    title: 'National Institute of Mental Health',
    description: 'Research and information on brain health',
    url: 'https://www.nimh.nih.gov',
    category: 'Research'
  },
  {
    title: 'Brain Health Initiative',
    description: 'Tips and strategies for maintaining brain health',
    url: 'https://www.brainhealthinitiative.org',
    category: 'Education'
  }
];

const tips = [
  {
    icon: Activity,
    title: 'Stay Physically Active',
    description: 'Regular exercise improves blood flow to the brain and promotes new brain cell growth.',
    tips: ['Aim for 150 minutes of moderate exercise weekly', 'Include both cardio and strength training', 'Try activities like walking, swimming, or dancing']
  },
  {
    icon: Brain,
    title: 'Keep Your Mind Active',
    description: 'Mental stimulation helps build brain reserves and may delay cognitive decline.',
    tips: ['Learn new skills or hobbies', 'Do puzzles, crosswords, or brain games', 'Read regularly and engage in discussions']
  },
  {
    icon: Users,
    title: 'Stay Socially Connected',
    description: 'Social interaction stimulates brain activity and reduces stress.',
    tips: ['Maintain relationships with family and friends', 'Join clubs or volunteer organizations', 'Participate in group activities']
  },
  {
    icon: Heart,
    title: 'Eat a Healthy Diet',
    description: 'Proper nutrition supports brain health and cognitive function.',
    tips: ['Follow a Mediterranean-style diet', 'Eat plenty of fruits and vegetables', 'Include omega-3 rich foods like fish']
  }
];

export default function EducationPage() {
  const [selectedCondition, setSelectedCondition] = useState(conditions[0]);
  const [activeTab, setActiveTab] = useState<'symptoms' | 'risk' | 'prevention'>('symptoms');

  const getColorClasses = (color: string) => {
    const colors = {
      indigo: 'border-indigo-200 bg-indigo-50 text-indigo-800',
      cyan: 'border-cyan-200 bg-cyan-50 text-cyan-800',
      rose: 'border-rose-200 bg-rose-50 text-rose-800',
      sky: 'border-sky-200 bg-sky-50 text-sky-800'
    };
    return colors[color as keyof typeof colors] || colors.indigo;
  };

  return (
    <div className="min-h-screen bg-slate-50 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="text-4xl font-semibold text-slate-900 mb-4">
            Neurological Health Education
          </h1>
          <p className="text-lg text-slate-500 max-w-3xl mx-auto">
            Learn about neurological conditions, symptoms, risk factors, and prevention strategies
            to make informed decisions about your brain health.
          </p>
        </div>

        {/* Brain Health Tips */}
        <div className="mb-20">
          <h2 className="text-2xl font-semibold text-slate-900 mb-8 text-center">
            Maintaining Brain Health
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {tips.map((tip, index) => {
              const Icon = tip.icon;
              return (
                <div key={index} className="bg-white rounded-xl shadow-sm border border-slate-200 p-6 hover:shadow-md transition-shadow">
                  <div className="text-center mb-4">
                    <div className="inline-flex items-center justify-center w-14 h-14 bg-indigo-50 rounded-xl mb-4">
                      <Icon className="h-7 w-7 text-indigo-600" />
                    </div>
                    <h3 className="text-lg font-medium text-slate-900 mb-2">{tip.title}</h3>
                    <p className="text-slate-500 text-sm">{tip.description}</p>
                  </div>
                  <ul className="space-y-2">
                    {tip.tips.map((tipItem, tipIndex) => (
                      <li key={tipIndex} className="text-sm text-slate-600 flex items-start">
                        <ArrowRight className="h-3 w-3 text-indigo-500 mt-1 mr-2 flex-shrink-0" />
                        {tipItem}
                      </li>
                    ))}
                  </ul>
                </div>
              );
            })}
          </div>
        </div>

        {/* Conditions Overview */}
        <div className="mb-20">
          <h2 className="text-2xl font-semibold text-slate-900 mb-8 text-center">
            Understanding Neurological Conditions
          </h2>

          {/* Condition Selector */}
          <div className="flex flex-wrap justify-center gap-3 mb-8">
            {conditions.map((condition) => {
              const Icon = condition.icon;
              return (
                <button
                  key={condition.id}
                  onClick={() => setSelectedCondition(condition)}
                  className={`flex items-center space-x-2 px-5 py-2.5 rounded-lg border transition-all ${
                    selectedCondition.id === condition.id
                      ? getColorClasses(condition.color)
                      : 'border-slate-200 bg-white text-slate-600 hover:border-slate-300'
                  }`}
                >
                  <Icon className="h-4 w-4" />
                  <span className="font-medium text-sm">{condition.name}</span>
                </button>
              );
            })}
          </div>

          {/* Selected Condition Details */}
          <div className="bg-white rounded-xl shadow-sm border border-slate-200">
            <div className="p-8 border-b border-slate-200">
              <div className="flex items-center space-x-4 mb-4">
                <div className={`p-3 rounded-lg ${getColorClasses(selectedCondition.color)}`}>
                  <selectedCondition.icon className="h-7 w-7" />
                </div>
                <div>
                  <h3 className="text-2xl font-semibold text-slate-900">{selectedCondition.name}</h3>
                  <p className="text-slate-500">{selectedCondition.description}</p>
                </div>
              </div>
              <p className="text-sm text-slate-500">
                <strong className="text-slate-700">Affects:</strong> {selectedCondition.prevalence}
              </p>
            </div>

            {/* Tabs */}
            <div className="border-b border-slate-200">
              <div className="flex space-x-8 px-8">
                {[
                  { key: 'symptoms', label: 'Symptoms' },
                  { key: 'risk', label: 'Risk Factors' },
                  { key: 'prevention', label: 'Prevention' }
                ].map((tab) => (
                  <button
                    key={tab.key}
                    onClick={() => setActiveTab(tab.key as typeof activeTab)}
                    className={`py-4 px-2 border-b-2 font-medium text-sm transition-colors ${
                      activeTab === tab.key
                        ? 'border-indigo-600 text-indigo-600'
                        : 'border-transparent text-slate-400 hover:text-slate-600'
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Tab Content */}
            <div className="p-8">
              {activeTab === 'symptoms' && (
                <div>
                  <h4 className="text-lg font-medium text-slate-900 mb-4">Common Symptoms</h4>
                  <ul className="space-y-3">
                    {selectedCondition.symptoms.map((symptom, index) => (
                      <li key={index} className="flex items-start space-x-3">
                        <ArrowRight className="h-4 w-4 text-indigo-500 mt-1 flex-shrink-0" />
                        <span className="text-slate-600 text-sm">{symptom}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {activeTab === 'risk' && (
                <div>
                  <h4 className="text-lg font-medium text-slate-900 mb-4">Risk Factors</h4>
                  <ul className="space-y-3">
                    {selectedCondition.riskFactors.map((factor, index) => (
                      <li key={index} className="flex items-start space-x-3">
                        <ArrowRight className="h-4 w-4 text-amber-500 mt-1 flex-shrink-0" />
                        <span className="text-slate-600 text-sm">{factor}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {activeTab === 'prevention' && (
                <div>
                  <h4 className="text-lg font-medium text-slate-900 mb-4">Prevention Strategies</h4>
                  <ul className="space-y-3">
                    {selectedCondition.prevention.map((strategy, index) => (
                      <li key={index} className="flex items-start space-x-3">
                        <ArrowRight className="h-4 w-4 text-emerald-500 mt-1 flex-shrink-0" />
                        <span className="text-slate-600 text-sm">{strategy}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* External Resources */}
        <div className="mb-20">
          <h2 className="text-2xl font-semibold text-slate-900 mb-8 text-center">
            Additional Resources
          </h2>
          <div className="grid md:grid-cols-2 gap-6">
            {resources.map((resource, index) => (
              <div key={index} className="bg-white rounded-xl shadow-sm border border-slate-200 p-6 hover:shadow-md transition-shadow">
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <h3 className="text-lg font-medium text-slate-900 mb-2">{resource.title}</h3>
                    <p className="text-slate-500 text-sm mb-3">{resource.description}</p>
                    <span className="inline-block px-3 py-1 bg-slate-100 text-slate-600 text-xs rounded-full">
                      {resource.category}
                    </span>
                  </div>
                  <BookOpen className="h-5 w-5 text-slate-300 flex-shrink-0" />
                </div>
                <a
                  href={resource.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center text-indigo-600 hover:text-indigo-700 font-medium text-sm"
                >
                  Visit Resource
                  <ExternalLink className="h-3.5 w-3.5 ml-1" />
                </a>
              </div>
            ))}
          </div>
        </div>

        {/* Call to Action */}
        <div className="bg-indigo-900 rounded-xl text-white p-8 text-center">
          <h2 className="text-2xl font-semibold mb-4">Ready to Start Monitoring?</h2>
          <p className="text-indigo-200 mb-6 max-w-2xl mx-auto font-light">
            Use our AI-powered assessments to track your neurological health and get personalized insights.
          </p>
          <button
            onClick={() => window.location.href = '/register'}
            className="bg-white text-indigo-900 px-8 py-3 rounded-lg font-medium hover:bg-indigo-50 transition-colors"
          >
            Start Your Assessment
          </button>
        </div>
      </div>
    </div>
  );
}
