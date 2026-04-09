import { motion } from 'motion/react';
import { Link, useParams } from 'react-router-dom';
import { 
  ArrowLeft, 
  CheckCircle2, 
  AlertCircle, 
  ArrowRight, 
  BookOpen, 
  PlayCircle, 
  Award,
  TrendingUp
} from 'lucide-react';
import Navbar from '../../components/layout/Navbar';

// --- MOCK DATA ---
const CAREER_DATA = {
  id: 'c1',
  title: 'UX/UI Designer',
  readinessScore: 65,
  skills: [
    { id: 's1', name: 'Visual Design', current: 80, required: 85, category: 'Core', status: 'on_track' },
    { id: 's2', name: 'User Research', current: 30, required: 80, category: 'Core', status: 'gap' },
    { id: 's3', name: 'Figma & Prototyping', current: 50, required: 90, category: 'Technical', status: 'gap' },
    { id: 's4', name: 'HTML/CSS Basics', current: 85, required: 60, category: 'Technical', status: 'exceeds' },
    { id: 's5', name: 'Empathy & Communication', current: 90, required: 85, category: 'Soft Skill', status: 'exceeds' },
  ],
  suggestions: [
    {
      skillId: 's2',
      title: 'Master User Research Fundamentals',
      type: 'Course',
      provider: 'Coursera (Google UX Certificate)',
      duration: '4 weeks',
      icon: <PlayCircle className="w-5 h-5 text-indigo-500" />
    },
    {
      skillId: 's3',
      title: 'Advanced Prototyping in Figma',
      type: 'Project',
      provider: 'Build a mock e-commerce app',
      duration: '2 weeks',
      icon: <BookOpen className="w-5 h-5 text-violet-500" />
    }
  ]
};

export default function SkillGapPage() {
  const { id } = useParams();
  // In a real app, we would fetch the career data based on the ID.
  const data = CAREER_DATA;

  const gapSkills = data.skills.filter(s => s.status === 'gap');
  const strongSkills = data.skills.filter(s => s.status === 'on_track' || s.status === 'exceeds');

  return (
    <div className="min-h-screen bg-gray-50 font-sans pb-24">
      <Navbar />

      <main className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 pt-8">
        
        {/* HEADER & NAVIGATION */}
        <div className="mb-8">
          <Link to="/careers" className="inline-flex items-center text-sm font-medium text-gray-500 hover:text-gray-900 mb-6 transition-colors">
            <ArrowLeft className="w-4 h-4 mr-1" /> Back to Careers
          </Link>
          
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 bg-white p-8 rounded-3xl border border-gray-200 shadow-sm">
            <div>
              <h1 className="text-3xl font-bold text-gray-900 mb-2">Skill Gap Analysis</h1>
              <p className="text-lg text-gray-600">
                Target Role: <span className="font-semibold text-indigo-600">{data.title}</span>
              </p>
            </div>
            
            {/* Readiness Score Circular Indicator */}
            <div className="flex items-center gap-4 bg-gray-50 p-4 rounded-2xl border border-gray-100">
              <div className="relative w-16 h-16 flex items-center justify-center">
                <svg className="w-full h-full transform -rotate-90" viewBox="0 0 36 36">
                  <path
                    className="text-gray-200"
                    strokeWidth="3"
                    stroke="currentColor"
                    fill="none"
                    d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                  />
                  <path
                    className="text-indigo-600"
                    strokeWidth="3"
                    strokeDasharray={`${data.readinessScore}, 100`}
                    strokeLinecap="round"
                    stroke="currentColor"
                    fill="none"
                    d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                  />
                </svg>
                <div className="absolute text-sm font-bold text-gray-900">{data.readinessScore}%</div>
              </div>
              <div>
                <p className="text-sm font-bold text-gray-900">Overall Readiness</p>
                <p className="text-xs text-gray-500">You're more than halfway there!</p>
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          {/* LEFT COLUMN: Skill Comparison Table */}
          <div className="lg:col-span-2 space-y-8">
            <motion.section 
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-white rounded-3xl border border-gray-200 shadow-sm overflow-hidden"
            >
              <div className="p-6 border-b border-gray-100 bg-gray-50/50">
                <h2 className="text-xl font-bold text-gray-900">Current vs. Required Skills</h2>
                <p className="text-sm text-gray-500 mt-1">A detailed breakdown of your competencies.</p>
              </div>

              <div className="divide-y divide-gray-100">
                {/* Table Header */}
                <div className="hidden md:grid grid-cols-12 gap-4 p-4 text-xs font-semibold text-gray-500 uppercase tracking-wider bg-gray-50">
                  <div className="col-span-4">Skill</div>
                  <div className="col-span-6">Proficiency Gap</div>
                  <div className="col-span-2 text-right">Status</div>
                </div>

                {/* Table Rows */}
                {data.skills.map((skill, idx) => (
                  <motion.div 
                    key={skill.id}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: idx * 0.1 }}
                    className={`grid grid-cols-1 md:grid-cols-12 gap-4 p-4 md:p-6 items-center transition-colors hover:bg-gray-50/50 ${skill.status === 'gap' ? 'bg-red-50/30' : ''}`}
                  >
                    {/* Skill Name & Category */}
                    <div className="col-span-1 md:col-span-4">
                      <p className="font-semibold text-gray-900">{skill.name}</p>
                      <p className="text-xs text-gray-500">{skill.category}</p>
                    </div>

                    {/* Progress Bar */}
                    <div className="col-span-1 md:col-span-6">
                      <div className="flex justify-between text-xs mb-1.5">
                        <span className="text-gray-600 font-medium">Current: {skill.current}%</span>
                        <span className="text-gray-400">Target: {skill.required}%</span>
                      </div>
                      <div className="relative h-2.5 w-full bg-gray-100 rounded-full overflow-hidden">
                        {/* Target Marker */}
                        <div 
                          className="absolute top-0 bottom-0 w-1 bg-gray-400 z-10"
                          style={{ left: `${skill.required}%` }}
                        />
                        {/* Current Progress */}
                        <motion.div 
                          initial={{ width: 0 }}
                          animate={{ width: `${skill.current}%` }}
                          transition={{ duration: 1, delay: 0.2 + (idx * 0.1) }}
                          className={`absolute top-0 left-0 h-full rounded-full ${
                            skill.status === 'gap' ? 'bg-amber-500' : 'bg-emerald-500'
                          }`}
                        />
                      </div>
                    </div>

                    {/* Status Indicator */}
                    <div className="col-span-1 md:col-span-2 flex md:justify-end mt-2 md:mt-0">
                      {skill.status === 'gap' ? (
                        <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs font-medium bg-amber-100 text-amber-800">
                          <AlertCircle className="w-3.5 h-3.5" /> Missing
                        </span>
                      ) : skill.status === 'exceeds' ? (
                        <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs font-medium bg-indigo-100 text-indigo-800">
                          <TrendingUp className="w-3.5 h-3.5" /> Exceeds
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs font-medium bg-emerald-100 text-emerald-800">
                          <CheckCircle2 className="w-3.5 h-3.5" /> On Track
                        </span>
                      )}
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.section>
          </div>

          {/* RIGHT COLUMN: Action Plan & Summary */}
          <div className="space-y-6">
            
            {/* Missing Skills Highlight */}
            <motion.section 
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="bg-amber-50 rounded-3xl p-6 border border-amber-100"
            >
              <h3 className="text-lg font-bold text-amber-900 mb-2 flex items-center gap-2">
                <AlertCircle className="w-5 h-5" /> Focus Areas
              </h3>
              <p className="text-sm text-amber-800 mb-4">
                You have {gapSkills.length} key skills to develop before you are fully ready for this role.
              </p>
              <ul className="space-y-2">
                {gapSkills.map(skill => (
                  <li key={skill.id} className="text-sm font-medium text-amber-900 bg-amber-100/50 px-3 py-2 rounded-lg">
                    • {skill.name}
                  </li>
                ))}
              </ul>
            </motion.section>

            {/* Suggestions to Improve */}
            <motion.section 
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="bg-white rounded-3xl p-6 border border-gray-200 shadow-sm"
            >
              <h3 className="text-lg font-bold text-gray-900 mb-4 flex items-center gap-2">
                <Award className="w-5 h-5 text-indigo-600" /> Suggested Actions
              </h3>
              <div className="space-y-4">
                {data.suggestions.map((sug, idx) => (
                  <div key={idx} className="flex gap-3 p-3 rounded-xl hover:bg-gray-50 border border-transparent hover:border-gray-100 transition-colors cursor-pointer">
                    <div className="mt-0.5">{sug.icon}</div>
                    <div>
                      <p className="text-xs font-bold text-indigo-600 uppercase tracking-wider mb-0.5">{sug.type}</p>
                      <h4 className="text-sm font-semibold text-gray-900 leading-tight mb-1">{sug.title}</h4>
                      <p className="text-xs text-gray-500">{sug.provider} • {sug.duration}</p>
                    </div>
                  </div>
                ))}
              </div>
            </motion.section>

            {/* CTA to Roadmap */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
            >
              <Link 
                to={`/careers/${data.id}/roadmap`}
                className="w-full flex items-center justify-center gap-2 bg-gray-900 hover:bg-gray-800 text-white py-4 px-6 rounded-2xl font-semibold transition-colors shadow-md hover:shadow-lg"
              >
                Generate Learning Roadmap <ArrowRight className="w-5 h-5" />
              </Link>
              <p className="text-xs text-center text-gray-500 mt-3">
                Creates a step-by-step curriculum based on your specific gaps.
              </p>
            </motion.div>

          </div>
        </div>
      </main>
    </div>
  );
}
