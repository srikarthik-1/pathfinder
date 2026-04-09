import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Link, useParams } from 'react-router-dom';
import { 
  ArrowLeft, 
  CheckCircle2, 
  Circle, 
  ChevronDown, 
  ChevronUp, 
  Clock, 
  BookOpen, 
  PlayCircle, 
  Trophy,
  ExternalLink,
  Target
} from 'lucide-react';
import Navbar from '../../components/layout/Navbar';

// --- MOCK DATA ---
const ROADMAP_DATA = {
  careerTitle: 'UX/UI Designer',
  totalEstimatedTime: '12-16 weeks',
  stages: [
    {
      id: 'stage_1',
      level: 'Beginner',
      title: 'Design Foundations',
      estimatedTime: '3-4 weeks',
      description: 'Learn the core principles of visual design and user empathy.',
      skills: ['Color Theory', 'Typography', 'Design Thinking'],
      tasks: [
        { id: 't1_1', title: 'Understand the Double Diamond design process' },
        { id: 't1_2', title: 'Complete the "Intro to Typography" module' },
        { id: 't1_3', title: 'Create a mood board for a fictional brand' }
      ],
      resources: [
        { title: 'Google UX Design Certificate: Course 1', type: 'Course', icon: <PlayCircle className="w-4 h-4" /> },
        { title: 'The Design of Everyday Things (Book)', type: 'Reading', icon: <BookOpen className="w-4 h-4" /> }
      ]
    },
    {
      id: 'stage_2',
      level: 'Intermediate',
      title: 'Wireframing & Prototyping',
      estimatedTime: '5-6 weeks',
      description: 'Translate ideas into structural layouts and interactive prototypes.',
      skills: ['Figma', 'Wireframing', 'Interaction Design'],
      tasks: [
        { id: 't2_1', title: 'Master Figma basics (Auto Layout, Components)' },
        { id: 't2_2', title: 'Design low-fidelity wireframes for a mobile app' },
        { id: 't2_3', title: 'Link screens together to create a clickable prototype' },
        { id: 't2_4', title: 'Conduct an informal usability test with a friend' }
      ],
      resources: [
        { title: 'Figma Crash Course 2026', type: 'Video', icon: <PlayCircle className="w-4 h-4" /> },
        { title: 'Law of UX (Website)', type: 'Article', icon: <ExternalLink className="w-4 h-4" /> }
      ]
    },
    {
      id: 'stage_3',
      level: 'Advanced',
      title: 'Portfolio & Real-World Application',
      estimatedTime: '4-6 weeks',
      description: 'Polish your visual design and build case studies to get hired.',
      skills: ['UI Polish', 'Case Studies', 'Design Systems'],
      tasks: [
        { id: 't3_1', title: 'Convert low-fidelity wireframes to high-fidelity UI' },
        { id: 't3_2', title: 'Create a mini design system (colors, typography, buttons)' },
        { id: 't3_3', title: 'Write a comprehensive case study detailing your process' },
        { id: 't3_4', title: 'Publish your portfolio on Notion or Framer' }
      ],
      resources: [
        { title: 'Case Study Template', type: 'Template', icon: <BookOpen className="w-4 h-4" /> },
        { title: 'Awwwards (For UI Inspiration)', type: 'Inspiration', icon: <ExternalLink className="w-4 h-4" /> }
      ]
    }
  ]
};

export default function RoadmapPage() {
  const { id } = useParams();
  
  // State for tracking completed tasks
  const [completedTasks, setCompletedTasks] = useState<string[]>([]);
  
  // State for accordion (expanded stages) - default to first stage open
  const [expandedStages, setExpandedStages] = useState<string[]>(['stage_1']);

  const toggleTask = (taskId: string) => {
    setCompletedTasks(prev => 
      prev.includes(taskId) 
        ? prev.filter(id => id !== taskId)
        : [...prev, taskId]
    );
  };

  const toggleStage = (stageId: string) => {
    setExpandedStages(prev => 
      prev.includes(stageId)
        ? prev.filter(id => id !== stageId)
        : [...prev, stageId]
    );
  };

  // Calculate overall progress
  const totalTasks = ROADMAP_DATA.stages.reduce((acc, stage) => acc + stage.tasks.length, 0);
  const progressPercentage = Math.round((completedTasks.length / totalTasks) * 100);

  return (
    <div className="min-h-screen bg-gray-50 font-sans pb-24">
      <Navbar />

      {/* STICKY HEADER & PROGRESS BAR */}
      <div className="sticky top-[64px] z-40 bg-white border-b border-gray-200 shadow-sm">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between mb-3">
            <div>
              <h1 className="text-xl font-bold text-gray-900">Learning Roadmap</h1>
              <p className="text-sm text-gray-500">{ROADMAP_DATA.careerTitle} • {ROADMAP_DATA.totalEstimatedTime}</p>
            </div>
            <div className="text-right">
              <span className="text-2xl font-bold text-indigo-600">{progressPercentage}%</span>
              <span className="text-sm text-gray-500 block">Completed</span>
            </div>
          </div>
          <div className="w-full h-2 bg-gray-100 rounded-full overflow-hidden">
            <motion.div 
              className="h-full bg-indigo-600 rounded-full"
              initial={{ width: 0 }}
              animate={{ width: `${progressPercentage}%` }}
              transition={{ duration: 0.5, ease: "easeOut" }}
            />
          </div>
        </div>
      </div>

      <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pt-8">
        <Link to={`/careers/${id || 'c1'}/skills`} className="inline-flex items-center text-sm font-medium text-gray-500 hover:text-gray-900 mb-8 transition-colors">
          <ArrowLeft className="w-4 h-4 mr-1" /> Back to Skill Gap
        </Link>

        {/* VERTICAL TIMELINE */}
        <div className="relative">
          {/* The vertical line */}
          <div className="absolute left-4 md:left-8 top-8 bottom-8 w-0.5 bg-gray-200 rounded-full z-0"></div>

          <div className="space-y-8 relative z-10">
            {ROADMAP_DATA.stages.map((stage, index) => {
              const isExpanded = expandedStages.includes(stage.id);
              const stageTasks = stage.tasks;
              const completedStageTasks = stageTasks.filter(t => completedTasks.includes(t.id)).length;
              const isStageComplete = completedStageTasks === stageTasks.length;

              return (
                <div key={stage.id} className="flex gap-4 md:gap-8">
                  {/* Timeline Node */}
                  <div className="flex-shrink-0 mt-6">
                    <div className={`w-8 h-8 md:w-16 md:h-16 rounded-full flex items-center justify-center border-4 border-gray-50 transition-colors duration-300 ${
                      isStageComplete ? 'bg-emerald-500 text-white' : 'bg-white border-indigo-100 text-indigo-600 shadow-sm'
                    }`}>
                      {isStageComplete ? <CheckCircle2 className="w-5 h-5 md:w-8 md:h-8" /> : <Target className="w-4 h-4 md:w-6 md:h-6" />}
                    </div>
                  </div>

                  {/* Stage Card */}
                  <div className="flex-grow">
                    <div className={`bg-white rounded-2xl border transition-all duration-300 ${
                      isExpanded ? 'border-indigo-200 shadow-md ring-1 ring-indigo-50' : 'border-gray-200 shadow-sm hover:border-indigo-300'
                    }`}>
                      
                      {/* Card Header (Clickable) */}
                      <button 
                        onClick={() => toggleStage(stage.id)}
                        className="w-full text-left px-6 py-5 flex items-center justify-between focus:outline-none"
                      >
                        <div>
                          <div className="flex items-center gap-3 mb-1">
                            <span className="text-xs font-bold uppercase tracking-wider text-indigo-600 bg-indigo-50 px-2 py-1 rounded-md">
                              {stage.level}
                            </span>
                            <span className="text-sm font-medium text-gray-500 flex items-center gap-1">
                              <Clock className="w-3.5 h-3.5" /> {stage.estimatedTime}
                            </span>
                          </div>
                          <h2 className="text-xl font-bold text-gray-900">{stage.title}</h2>
                        </div>
                        <div className="flex items-center gap-4">
                          <span className="text-sm font-medium text-gray-400 hidden sm:block">
                            {completedStageTasks}/{stageTasks.length} tasks
                          </span>
                          <div className={`p-2 rounded-full transition-colors ${isExpanded ? 'bg-indigo-50 text-indigo-600' : 'bg-gray-50 text-gray-400'}`}>
                            {isExpanded ? <ChevronUp className="w-5 h-5" /> : <ChevronDown className="w-5 h-5" />}
                          </div>
                        </div>
                      </button>

                      {/* Expandable Content */}
                      <AnimatePresence>
                        {isExpanded && (
                          <motion.div
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: 'auto', opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ duration: 0.3, ease: "easeInOut" }}
                            className="overflow-hidden"
                          >
                            <div className="px-6 pb-6 border-t border-gray-100 pt-4">
                              <p className="text-gray-600 mb-6">{stage.description}</p>

                              {/* Skills to Learn */}
                              <div className="mb-6">
                                <h4 className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-3">Skills to Learn</h4>
                                <div className="flex flex-wrap gap-2">
                                  {stage.skills.map(skill => (
                                    <span key={skill} className="px-3 py-1.5 bg-gray-100 text-gray-700 text-sm rounded-lg font-medium">
                                      {skill}
                                    </span>
                                  ))}
                                </div>
                              </div>

                              {/* Tasks / Milestones */}
                              <div className="mb-6">
                                <h4 className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-3">Tasks & Milestones</h4>
                                <div className="space-y-2">
                                  {stage.tasks.map(task => {
                                    const isCompleted = completedTasks.includes(task.id);
                                    return (
                                      <button
                                        key={task.id}
                                        onClick={() => toggleTask(task.id)}
                                        className={`w-full flex items-start gap-3 p-3 rounded-xl border transition-all text-left group ${
                                          isCompleted 
                                            ? 'bg-emerald-50 border-emerald-200' 
                                            : 'bg-white border-gray-200 hover:border-indigo-300 hover:bg-gray-50'
                                        }`}
                                      >
                                        <div className="mt-0.5 flex-shrink-0">
                                          {isCompleted 
                                            ? <CheckCircle2 className="w-5 h-5 text-emerald-500" /> 
                                            : <Circle className="w-5 h-5 text-gray-300 group-hover:text-indigo-400 transition-colors" />
                                          }
                                        </div>
                                        <span className={`text-sm font-medium transition-colors ${
                                          isCompleted ? 'text-emerald-900 line-through opacity-70' : 'text-gray-700'
                                        }`}>
                                          {task.title}
                                        </span>
                                      </button>
                                    );
                                  })}
                                </div>
                              </div>

                              {/* Suggested Resources */}
                              <div>
                                <h4 className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-3">Suggested Resources</h4>
                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                                  {stage.resources.map((res, idx) => (
                                    <a 
                                      key={idx} 
                                      href="#" 
                                      className="flex items-center gap-3 p-3 rounded-xl bg-indigo-50/50 border border-indigo-100 hover:bg-indigo-50 transition-colors group"
                                    >
                                      <div className="p-2 bg-white rounded-lg text-indigo-600 shadow-sm group-hover:scale-110 transition-transform">
                                        {res.icon}
                                      </div>
                                      <div>
                                        <p className="text-xs font-bold text-indigo-600 uppercase">{res.type}</p>
                                        <p className="text-sm font-semibold text-gray-900 line-clamp-1">{res.title}</p>
                                      </div>
                                    </a>
                                  ))}
                                </div>
                              </div>

                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Completion State */}
        <AnimatePresence>
          {progressPercentage === 100 && (
            <motion.div 
              initial={{ opacity: 0, y: 20, scale: 0.9 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              className="mt-12 bg-gradient-to-br from-indigo-600 to-violet-600 rounded-3xl p-8 text-center text-white shadow-xl"
            >
              <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-4 backdrop-blur-sm">
                <Trophy className="w-8 h-8 text-yellow-300" />
              </div>
              <h2 className="text-2xl font-bold mb-2">Incredible Work!</h2>
              <p className="text-indigo-100 mb-6 max-w-lg mx-auto">
                You've completed all the milestones in your roadmap. You are now officially ready to start applying for {ROADMAP_DATA.careerTitle} roles.
              </p>
              <Link 
                to="/dashboard" 
                className="inline-flex items-center justify-center px-6 py-3 bg-white text-indigo-600 font-bold rounded-xl hover:bg-gray-50 transition-colors"
              >
                Return to Dashboard
              </Link>
            </motion.div>
          )}
        </AnimatePresence>

      </main>
    </div>
  );
}
