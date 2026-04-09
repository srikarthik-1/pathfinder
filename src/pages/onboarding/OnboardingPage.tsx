import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import { 
  BookOpen, Code, Palette, HeartPulse, Briefcase, Globe, 
  ChevronRight, ChevronLeft, CheckCircle2, Target, Users, 
  Lightbulb, BrainCircuit, Rocket
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';

// --- QUESTIONNAIRE DATA ---
const ONBOARDING_STEPS = [
  {
    id: 'academic',
    title: 'Academic Background',
    subtitle: 'Let\'s start with where you are right now.',
    questions: [
      {
        id: 'education_level',
        text: 'What is your current education level?',
        type: 'choice',
        options: [
          { label: 'High School', value: 'high_school' },
          { label: 'College / University', value: 'college' },
          { label: 'Recent Graduate', value: 'graduate' },
          { label: 'Self-Taught / Bootcamp', value: 'self_taught' }
        ]
      },
      {
        id: 'favorite_subject',
        text: 'Which field of study interests you the most?',
        type: 'choice',
        grid: true,
        options: [
          { label: 'STEM (Science, Tech, Math)', value: 'stem', icon: <Code className="w-6 h-6" /> },
          { label: 'Arts & Design', value: 'arts', icon: <Palette className="w-6 h-6" /> },
          { label: 'Business & Finance', value: 'business', icon: <Briefcase className="w-6 h-6" /> },
          { label: 'Humanities & Social Sciences', value: 'humanities', icon: <BookOpen className="w-6 h-6" /> },
          { label: 'Healthcare & Medicine', value: 'health', icon: <HeartPulse className="w-6 h-6" /> },
          { label: 'Environment & Earth', value: 'environment', icon: <Globe className="w-6 h-6" /> }
        ]
      },
      {
        id: 'learning_style',
        text: 'How do you prefer to learn new things?',
        type: 'choice',
        options: [
          { label: 'Hands-on practice and building things', value: 'hands_on' },
          { label: 'Reading books and written tutorials', value: 'reading' },
          { label: 'Watching videos and visual diagrams', value: 'visual' },
          { label: 'Interactive group discussions', value: 'social' }
        ]
      }
    ]
  },
  {
    id: 'interests',
    title: 'Core Interests',
    subtitle: 'What naturally draws your attention?',
    questions: [
      {
        id: 'ideal_activity',
        text: 'Which of these activities sounds most appealing for a project?',
        type: 'choice',
        options: [
          { label: 'Solving a complex logical puzzle or bug', value: 'logical' },
          { label: 'Designing a beautiful, user-friendly interface', value: 'creative' },
          { label: 'Organizing a team to achieve a goal', value: 'leadership' },
          { label: 'Helping someone overcome a personal challenge', value: 'social' }
        ]
      },
      {
        id: 'problem_type',
        text: 'What type of problems do you enjoy solving?',
        type: 'choice',
        options: [
          { label: 'Technical & Analytical (Data, Code, Math)', value: 'technical' },
          { label: 'Human & Social (Communication, Psychology)', value: 'human' },
          { label: 'Creative & Abstract (Design, Writing, Art)', value: 'creative' },
          { label: 'Business & Strategic (Markets, Growth, Strategy)', value: 'business' }
        ]
      },
      {
        id: 'free_time',
        text: 'In your free time, you are most likely to...',
        type: 'choice',
        options: [
          { label: 'Tinker with gadgets or learn a new software', value: 'tinker' },
          { label: 'Sketch, write, or create content', value: 'create' },
          { label: 'Volunteer or spend time helping friends', value: 'help' },
          { label: 'Plan events or read about business/investing', value: 'plan' }
        ]
      }
    ]
  },
  {
    id: 'skills',
    title: 'Skills & Competencies',
    subtitle: 'Rate your comfort level with the following (1 = Beginner, 5 = Expert)',
    questions: [
      {
        id: 'skill_tech',
        text: 'Comfort with technology, coding, or complex software tools',
        type: 'rating'
      },
      {
        id: 'skill_comm',
        text: 'Ability to communicate complex ideas clearly to others',
        type: 'rating'
      },
      {
        id: 'skill_data',
        text: 'Comfort with numbers, data analysis, and statistics',
        type: 'rating'
      },
      {
        id: 'skill_creative',
        text: 'Creative thinking, design, and visual aesthetics',
        type: 'rating'
      }
    ]
  },
  {
    id: 'personality',
    title: 'Personality & Work Style',
    subtitle: 'How do you operate best?',
    questions: [
      {
        id: 'work_environment',
        text: 'What is your ideal work environment?',
        type: 'choice',
        grid: true,
        options: [
          { label: 'Corporate Office', value: 'corporate', icon: <Briefcase className="w-6 h-6" /> },
          { label: 'Remote / Work from Home', value: 'remote', icon: <Globe className="w-6 h-6" /> },
          { label: 'Creative Studio', value: 'studio', icon: <Palette className="w-6 h-6" /> },
          { label: 'Outdoors / On-site', value: 'outdoors', icon: <Target className="w-6 h-6" /> }
        ]
      },
      {
        id: 'team_preference',
        text: 'Do you prefer working independently or in a team?',
        type: 'scale',
        minLabel: 'Strictly Solo',
        maxLabel: 'Highly Collaborative'
      },
      {
        id: 'challenge_approach',
        text: 'When faced with a new challenge, you usually...',
        type: 'choice',
        options: [
          { label: 'Research thoroughly before acting', value: 'research' },
          { label: 'Brainstorm out-of-the-box solutions', value: 'brainstorm' },
          { label: 'Ask experts or collaborate with others', value: 'collaborate' },
          { label: 'Jump right in and experiment', value: 'experiment' }
        ]
      }
    ]
  },
  {
    id: 'goals',
    title: 'Career Goals & Values',
    subtitle: 'What matters most to your future?',
    questions: [
      {
        id: 'primary_motivator',
        text: 'What is your primary career motivator?',
        type: 'choice',
        options: [
          { label: 'High salary and financial independence', value: 'money' },
          { label: 'Work-life balance and flexibility', value: 'balance' },
          { label: 'Making a positive social impact', value: 'impact' },
          { label: 'Creative freedom and innovation', value: 'creativity' }
        ]
      },
      {
        id: 'five_years',
        text: 'Where do you see yourself in 5 years?',
        type: 'choice',
        options: [
          { label: 'A recognized expert in my specific field', value: 'expert' },
          { label: 'Managing a team or leading projects', value: 'manager' },
          { label: 'Running my own business or startup', value: 'entrepreneur' },
          { label: 'Exploring different roles and traveling', value: 'explorer' }
        ]
      },
      {
        id: 'further_education',
        text: 'Are you willing to pursue further education/certifications?',
        type: 'choice',
        options: [
          { label: 'Yes, absolutely. I love formal learning.', value: 'yes' },
          { label: 'Only if it is strictly necessary for my dream job.', value: 'maybe' },
          { label: 'No, I want to start working and learning on the job.', value: 'no' }
        ]
      }
    ]
  }
];

export default function OnboardingPage() {
  const [currentStep, setCurrentStep] = useState(0);
  const [answers, setAnswers] = useState<Record<string, any>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { completeOnboarding } = useAuth();
  const navigate = useNavigate();

  const stepData = ONBOARDING_STEPS[currentStep];
  const isLastStep = currentStep === ONBOARDING_STEPS.length - 1;

  // Check if all questions in current step are answered
  const isStepComplete = stepData.questions.every(q => answers[q.id] !== undefined);

  const handleAnswer = (questionId: string, value: any) => {
    setAnswers(prev => ({ ...prev, [questionId]: value }));
  };

  const handleNext = async () => {
    if (!isStepComplete) return;

    if (isLastStep) {
      setIsSubmitting(true);
      
      // Simulate API call to save answers and generate initial recommendations
      // In a real app, this would send `answers` to the backend.
      // The backend would use a scoring algorithm (e.g., RIASEC model) to map 
      // these answers to specific career vectors and save them to the user's profile.
      await new Promise(resolve => setTimeout(resolve, 1500));
      
      // Save to local storage for mock persistence
      localStorage.setItem('pathfinder_onboarding_answers', JSON.stringify(answers));
      
      completeOnboarding();
      navigate('/dashboard');
    } else {
      setCurrentStep(prev => prev + 1);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleBack = () => {
    if (currentStep > 0) {
      setCurrentStep(prev => prev - 1);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  // Calculate progress percentage
  const progress = ((currentStep) / ONBOARDING_STEPS.length) * 100;

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col font-sans">
      {/* Top Navigation & Progress */}
      <header className="bg-white border-b border-gray-200 sticky top-0 z-10">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2 text-indigo-600 font-bold text-xl">
            <Target className="w-6 h-6" />
            PathFinder
          </div>
          <div className="text-sm font-medium text-gray-500">
            Step {currentStep + 1} of {ONBOARDING_STEPS.length}
          </div>
        </div>
        {/* Progress Bar */}
        <div className="w-full bg-gray-100 h-1.5">
          <motion.div 
            className="bg-indigo-600 h-1.5"
            initial={{ width: 0 }}
            animate={{ width: `${progress}%` }}
            transition={{ duration: 0.3 }}
          />
        </div>
      </header>

      <main className="flex-grow flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl w-full">
          
          <AnimatePresence mode="wait">
            <motion.div
              key={currentStep}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.3 }}
              className="bg-white rounded-3xl shadow-sm border border-gray-100 p-8 md:p-12"
            >
              <div className="mb-10 text-center">
                <h2 className="text-3xl font-extrabold text-gray-900 mb-3">{stepData.title}</h2>
                <p className="text-lg text-gray-500">{stepData.subtitle}</p>
              </div>

              <div className="space-y-12">
                {stepData.questions.map((q, idx) => (
                  <div key={q.id} className="space-y-4">
                    <h3 className="text-lg font-semibold text-gray-900 flex gap-3">
                      <span className="text-indigo-400">{idx + 1}.</span>
                      {q.text}
                    </h3>

                    {/* Choice Type (List or Grid) */}
                    {q.type === 'choice' && (
                      <div className={q.grid ? "grid grid-cols-1 sm:grid-cols-2 gap-4" : "space-y-3"}>
                        {q.options?.map(opt => (
                          <button
                            key={opt.value}
                            onClick={() => handleAnswer(q.id, opt.value)}
                            className={`w-full text-left p-4 rounded-xl border-2 transition-all duration-200 flex items-center gap-4 ${
                              answers[q.id] === opt.value 
                                ? 'border-indigo-600 bg-indigo-50 text-indigo-900' 
                                : 'border-gray-200 hover:border-indigo-300 hover:bg-gray-50 text-gray-700'
                            }`}
                          >
                            {opt.icon && (
                              <div className={`p-2 rounded-lg ${answers[q.id] === opt.value ? 'bg-indigo-100 text-indigo-600' : 'bg-gray-100 text-gray-500'}`}>
                                {opt.icon}
                              </div>
                            )}
                            <span className="font-medium">{opt.label}</span>
                            {answers[q.id] === opt.value && (
                              <CheckCircle2 className="w-5 h-5 ml-auto text-indigo-600" />
                            )}
                          </button>
                        ))}
                      </div>
                    )}

                    {/* Rating Type (1-5 Stars/Numbers) */}
                    {q.type === 'rating' && (
                      <div className="flex justify-between items-center max-w-md mx-auto bg-gray-50 p-2 rounded-2xl border border-gray-100">
                        {[1, 2, 3, 4, 5].map(num => (
                          <button
                            key={num}
                            onClick={() => handleAnswer(q.id, num)}
                            className={`w-12 h-12 rounded-xl text-lg font-bold transition-all duration-200 ${
                              answers[q.id] === num
                                ? 'bg-indigo-600 text-white shadow-md transform scale-110'
                                : 'bg-white text-gray-500 hover:bg-indigo-50 border border-gray-200'
                            }`}
                          >
                            {num}
                          </button>
                        ))}
                      </div>
                    )}

                    {/* Scale Type (Slider-like buttons) */}
                    {q.type === 'scale' && (
                      <div className="space-y-4">
                        <div className="flex justify-between text-sm font-medium text-gray-500 px-2">
                          <span>{q.minLabel}</span>
                          <span>{q.maxLabel}</span>
                        </div>
                        <div className="flex justify-between items-center bg-gray-50 p-2 rounded-2xl border border-gray-100">
                          {[1, 2, 3, 4, 5].map(num => (
                            <button
                              key={num}
                              onClick={() => handleAnswer(q.id, num)}
                              className={`w-10 h-10 sm:w-14 sm:h-14 rounded-full transition-all duration-200 ${
                                answers[q.id] === num
                                  ? 'bg-indigo-600 text-white shadow-md transform scale-110'
                                  : 'bg-white text-gray-400 hover:bg-indigo-50 border border-gray-200'
                              }`}
                            >
                              <div className={`w-3 h-3 sm:w-4 sm:h-4 rounded-full mx-auto ${answers[q.id] === num ? 'bg-white' : 'bg-gray-300'}`} />
                            </button>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                ))}
              </div>

              {/* Navigation Buttons */}
              <div className="mt-12 pt-8 border-t border-gray-100 flex items-center justify-between">
                <button
                  onClick={handleBack}
                  disabled={currentStep === 0 || isSubmitting}
                  className={`flex items-center gap-2 px-6 py-3 rounded-xl font-medium transition-colors ${
                    currentStep === 0 
                      ? 'text-gray-300 cursor-not-allowed' 
                      : 'text-gray-600 hover:bg-gray-100'
                  }`}
                >
                  <ChevronLeft className="w-5 h-5" />
                  Back
                </button>

                <button
                  onClick={handleNext}
                  disabled={!isStepComplete || isSubmitting}
                  className={`flex items-center gap-2 px-8 py-3 rounded-xl font-semibold transition-all ${
                    !isStepComplete
                      ? 'bg-gray-100 text-gray-400 cursor-not-allowed'
                      : 'bg-indigo-600 text-white hover:bg-indigo-700 shadow-sm hover:shadow'
                  }`}
                >
                  {isSubmitting ? (
                    'Analyzing...'
                  ) : isLastStep ? (
                    <>Complete <Rocket className="w-5 h-5" /></>
                  ) : (
                    <>Next Step <ChevronRight className="w-5 h-5" /></>
                  )}
                </button>
              </div>
            </motion.div>
          </AnimatePresence>

        </div>
      </main>
    </div>
  );
}
