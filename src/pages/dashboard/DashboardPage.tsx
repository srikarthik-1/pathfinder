import { motion } from 'motion/react';
import { 
  Briefcase, 
  TrendingUp, 
  Award, 
  ArrowRight, 
  RefreshCw, 
  Compass, 
  Bell, 
  BookOpen,
  CheckCircle2,
  Clock
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import Navbar from '../../components/layout/Navbar';

// --- MOCK DATA ---
const MOCK_CAREERS = [
  {
    id: 'c1',
    title: 'UX/UI Designer',
    matchScore: 94,
    salary: '$75k - $120k',
    growth: '+15% (High)',
    tags: ['Creative', 'Tech', 'Psychology']
  },
  {
    id: 'c2',
    title: 'Frontend Developer',
    matchScore: 88,
    salary: '$80k - $130k',
    growth: '+20% (Very High)',
    tags: ['Coding', 'Problem Solving', 'Design']
  },
  {
    id: 'c3',
    title: 'Product Manager',
    matchScore: 82,
    salary: '$90k - $150k',
    growth: '+10% (Steady)',
    tags: ['Leadership', 'Strategy', 'Communication']
  }
];

const MOCK_SKILLS = [
  { name: 'Visual Design', current: 70, target: 90, color: 'bg-indigo-500' },
  { name: 'User Research', current: 40, target: 85, color: 'bg-violet-500' },
  { name: 'HTML/CSS', current: 85, target: 80, color: 'bg-emerald-500' },
  { name: 'Prototyping', current: 50, target: 95, color: 'bg-blue-500' }
];

const MOCK_NOTIFICATIONS = [
  {
    id: 1,
    title: 'New Course Recommendation',
    desc: 'Based on your gap in User Research, we suggest "UX Research Basics".',
    time: '2 hours ago',
    icon: <BookOpen className="w-5 h-5 text-blue-500" />,
    bg: 'bg-blue-50'
  },
  {
    id: 2,
    title: 'Profile Milestone',
    desc: 'You completed your initial assessment! Your profile is 50% complete.',
    time: '1 day ago',
    icon: <CheckCircle2 className="w-5 h-5 text-emerald-500" />,
    bg: 'bg-emerald-50'
  }
];

export default function DashboardPage() {
  const { user } = useAuth();

  return (
    <div className="min-h-screen bg-gray-50 font-sans pb-12">
      <Navbar />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8">
        
        {/* WELCOME SECTION */}
        <motion.div 
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8 flex flex-col md:flex-row md:items-end justify-between gap-4"
        >
          <div>
            <h1 className="text-3xl font-bold text-gray-900 tracking-tight">
              Welcome back, {user?.name || 'Student'}! 👋
            </h1>
            <p className="text-gray-500 mt-1 text-lg">
              Here is your personalized career overview based on your assessment.
            </p>
          </div>
          <div className="flex items-center gap-3 bg-white px-4 py-2 rounded-full border border-gray-200 shadow-sm">
            <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></div>
            <span className="text-sm font-medium text-gray-700">Assessment Complete</span>
          </div>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          {/* LEFT COLUMN: Main Content (Careers & Skills) */}
          <div className="lg:col-span-2 space-y-8">
            
            {/* TOP CAREER RECOMMENDATIONS */}
            <motion.section 
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
            >
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-xl font-bold text-gray-900 flex items-center gap-2">
                  <Award className="w-6 h-6 text-indigo-600" />
                  Top Career Matches
                </h2>
                <Link to="/careers" className="text-sm font-medium text-indigo-600 hover:text-indigo-700 flex items-center gap-1">
                  View all <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {MOCK_CAREERS.map((career, idx) => (
                  <div key={career.id} className={`bg-white rounded-2xl p-6 border ${idx === 0 ? 'border-indigo-200 shadow-md ring-1 ring-indigo-50' : 'border-gray-100 shadow-sm'} hover:shadow-md transition-all relative overflow-hidden group`}>
                    {idx === 0 && (
                      <div className="absolute top-0 right-0 bg-indigo-600 text-white text-xs font-bold px-3 py-1 rounded-bl-lg">
                        #1 MATCH
                      </div>
                    )}
                    <div className="flex justify-between items-start mb-4">
                      <h3 className="text-lg font-bold text-gray-900">{career.title}</h3>
                      <div className="flex items-center justify-center w-12 h-12 rounded-full bg-indigo-50 text-indigo-700 font-bold border border-indigo-100">
                        {career.matchScore}%
                      </div>
                    </div>
                    
                    <div className="space-y-2 mb-6">
                      <div className="flex items-center text-sm text-gray-600 gap-2">
                        <Briefcase className="w-4 h-4 text-gray-400" />
                        {career.salary}
                      </div>
                      <div className="flex items-center text-sm text-gray-600 gap-2">
                        <TrendingUp className="w-4 h-4 text-emerald-500" />
                        {career.growth}
                      </div>
                    </div>

                    <div className="flex flex-wrap gap-2 mb-6">
                      {career.tags.map(tag => (
                        <span key={tag} className="px-2.5 py-1 bg-gray-100 text-gray-600 text-xs rounded-md font-medium">
                          {tag}
                        </span>
                      ))}
                    </div>

                    <button className="w-full py-2.5 bg-gray-50 hover:bg-indigo-50 text-indigo-600 text-sm font-semibold rounded-xl transition-colors border border-gray-200 hover:border-indigo-200 flex items-center justify-center gap-2">
                      View Roadmap <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                ))}
              </div>
            </motion.section>

            {/* SKILL PROGRESS OVERVIEW */}
            <motion.section 
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm"
            >
              <div className="mb-6">
                <h2 className="text-xl font-bold text-gray-900 mb-1">Skill Gap Analysis</h2>
                <p className="text-sm text-gray-500">Your current skills vs. requirements for UX/UI Designer</p>
              </div>

              <div className="space-y-6">
                {MOCK_SKILLS.map(skill => (
                  <div key={skill.name}>
                    <div className="flex justify-between text-sm font-medium mb-2">
                      <span className="text-gray-700">{skill.name}</span>
                      <span className="text-gray-500">{skill.current}% / {skill.target}% req.</span>
                    </div>
                    <div className="w-full h-2.5 bg-gray-100 rounded-full overflow-hidden relative">
                      {/* Target Marker */}
                      <div 
                        className="absolute top-0 bottom-0 w-1 bg-gray-300 z-10"
                        style={{ left: `${skill.target}%` }}
                      ></div>
                      {/* Current Progress */}
                      <motion.div 
                        initial={{ width: 0 }}
                        animate={{ width: `${skill.current}%` }}
                        transition={{ duration: 1, delay: 0.5 }}
                        className={`h-full rounded-full ${skill.color}`}
                      />
                    </div>
                  </div>
                ))}
              </div>
              
              <div className="mt-6 pt-6 border-t border-gray-100">
                <Link to="/learning-path" className="text-indigo-600 font-medium text-sm hover:text-indigo-700 flex items-center gap-2">
                  Explore recommended courses to bridge these gaps <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </motion.section>

          </div>

          {/* RIGHT COLUMN: Sidebar (Actions & Notifications) */}
          <div className="space-y-8">
            
            {/* QUICK ACTIONS */}
            <motion.section 
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm"
            >
              <h2 className="text-lg font-bold text-gray-900 mb-4">Quick Actions</h2>
              <div className="space-y-3">
                <Link to="/explore" className="flex items-center gap-3 p-3 rounded-xl hover:bg-gray-50 border border-transparent hover:border-gray-200 transition-all group">
                  <div className="w-10 h-10 rounded-lg bg-indigo-50 flex items-center justify-center group-hover:bg-indigo-100 transition-colors">
                    <Compass className="w-5 h-5 text-indigo-600" />
                  </div>
                  <div>
                    <h3 className="text-sm font-semibold text-gray-900">Explore Careers</h3>
                    <p className="text-xs text-gray-500">Browse the full database</p>
                  </div>
                </Link>
                
                <Link to="/onboarding" className="flex items-center gap-3 p-3 rounded-xl hover:bg-gray-50 border border-transparent hover:border-gray-200 transition-all group">
                  <div className="w-10 h-10 rounded-lg bg-violet-50 flex items-center justify-center group-hover:bg-violet-100 transition-colors">
                    <RefreshCw className="w-5 h-5 text-violet-600" />
                  </div>
                  <div>
                    <h3 className="text-sm font-semibold text-gray-900">Retake Assessment</h3>
                    <p className="text-xs text-gray-500">Update your preferences</p>
                  </div>
                </Link>
              </div>
            </motion.section>

            {/* NOTIFICATIONS & SUGGESTIONS */}
            <motion.section 
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm"
            >
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-lg font-bold text-gray-900 flex items-center gap-2">
                  <Bell className="w-5 h-5 text-gray-400" />
                  Suggestions
                </h2>
                <span className="bg-red-100 text-red-600 text-xs font-bold px-2 py-0.5 rounded-full">2 New</span>
              </div>

              <div className="space-y-4">
                {MOCK_NOTIFICATIONS.map(note => (
                  <div key={note.id} className="flex gap-4 items-start">
                    <div className={`w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0 ${note.bg}`}>
                      {note.icon}
                    </div>
                    <div>
                      <h4 className="text-sm font-semibold text-gray-900">{note.title}</h4>
                      <p className="text-sm text-gray-600 mt-0.5 leading-snug">{note.desc}</p>
                      <div className="flex items-center gap-1 mt-2 text-xs text-gray-400 font-medium">
                        <Clock className="w-3 h-3" />
                        {note.time}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </motion.section>

          </div>
        </div>
      </main>
    </div>
  );
}
