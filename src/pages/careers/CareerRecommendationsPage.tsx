import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Link } from 'react-router-dom';
import { 
  Search, 
  Filter, 
  ChevronDown, 
  Briefcase, 
  TrendingUp, 
  ArrowRight, 
  Scale,
  X
} from 'lucide-react';
import Navbar from '../../components/layout/Navbar';

// --- MOCK DATA ---
const RECOMMENDED_CAREERS = [
  {
    id: 'c1',
    title: 'UX/UI Designer',
    matchScore: 94,
    description: 'Design user-friendly interfaces and experiences for digital products. Perfect for your blend of creativity and analytical thinking.',
    salary: '$75k - $120k',
    difficulty: 'Medium',
    category: 'Design & Tech',
    growth: '+15%'
  },
  {
    id: 'c2',
    title: 'Frontend Developer',
    matchScore: 88,
    description: 'Build the visual components of websites and web applications. Matches your strong logic and visual design interests.',
    salary: '$80k - $130k',
    difficulty: 'Hard',
    category: 'Engineering',
    growth: '+20%'
  },
  {
    id: 'c3',
    title: 'Product Manager',
    matchScore: 82,
    description: 'Lead cross-functional teams to deliver successful products. Aligns with your leadership and strategic planning skills.',
    salary: '$90k - $150k',
    difficulty: 'Hard',
    category: 'Business',
    growth: '+10%'
  },
  {
    id: 'c4',
    title: 'Data Analyst',
    matchScore: 76,
    description: 'Translate numbers and data into actionable business insights. Fits your high comfort level with data and statistics.',
    salary: '$65k - $100k',
    difficulty: 'Medium',
    category: 'Data',
    growth: '+25%'
  },
  {
    id: 'c5',
    title: 'Technical Writer',
    matchScore: 71,
    description: 'Create clear documentation and guides for complex technical products. Matches your communication and tech skills.',
    salary: '$60k - $90k',
    difficulty: 'Easy',
    category: 'Communication',
    growth: '+8%'
  }
];

export default function CareerRecommendationsPage() {
  const [selectedForCompare, setSelectedForCompare] = useState<string[]>([]);
  const [activeFilter, setActiveFilter] = useState<string | null>(null);

  const toggleCompare = (id: string) => {
    setSelectedForCompare(prev => {
      if (prev.includes(id)) return prev.filter(cId => cId !== id);
      if (prev.length >= 3) return prev; // Max 3 for comparison
      return [...prev, id];
    });
  };

  return (
    <div className="min-h-screen bg-gray-50 font-sans pb-24">
      <Navbar />

      {/* HEADER */}
      <div className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Your Career Matches</h1>
          <p className="text-lg text-gray-600 max-w-3xl">
            Based on your assessment, we've identified the best career paths for you. 
            Filter by your preferences or select up to 3 careers to compare side-by-side.
          </p>
        </div>
      </div>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8">
        
        {/* FILTERS BAR */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-8">
          <div className="flex flex-wrap items-center gap-3">
            <div className="relative">
              <Search className="w-5 h-5 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input 
                type="text" 
                placeholder="Search careers..." 
                className="pl-10 pr-4 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none w-full sm:w-64"
              />
            </div>
            
            <div className="flex items-center gap-2">
              <button className="flex items-center gap-2 px-4 py-2 bg-white border border-gray-300 rounded-lg text-sm font-medium text-gray-700 hover:bg-gray-50">
                <Filter className="w-4 h-4" /> Interest <ChevronDown className="w-4 h-4" />
              </button>
              <button className="flex items-center gap-2 px-4 py-2 bg-white border border-gray-300 rounded-lg text-sm font-medium text-gray-700 hover:bg-gray-50">
                Salary <ChevronDown className="w-4 h-4" />
              </button>
              <button className="flex items-center gap-2 px-4 py-2 bg-white border border-gray-300 rounded-lg text-sm font-medium text-gray-700 hover:bg-gray-50">
                Difficulty <ChevronDown className="w-4 h-4" />
              </button>
            </div>
          </div>
          
          <div className="text-sm text-gray-500 font-medium">
            Showing {RECOMMENDED_CAREERS.length} matches
          </div>
        </div>

        {/* CAREER CARDS GRID */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {RECOMMENDED_CAREERS.map((career, idx) => {
            const isSelected = selectedForCompare.includes(career.id);
            
            return (
              <motion.div 
                key={career.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.1 }}
                className={`bg-white rounded-2xl border ${isSelected ? 'border-indigo-500 ring-1 ring-indigo-500' : 'border-gray-200'} shadow-sm hover:shadow-md transition-all flex flex-col h-full overflow-hidden`}
              >
                {/* Card Header: Match Score & Title */}
                <div className="p-6 pb-4 border-b border-gray-100">
                  <div className="flex justify-between items-start mb-4">
                    <div className="flex-1">
                      <span className="text-xs font-bold tracking-wider text-indigo-600 uppercase mb-1 block">
                        {career.category}
                      </span>
                      <h2 className="text-xl font-bold text-gray-900 leading-tight">{career.title}</h2>
                    </div>
                    <div className="flex flex-col items-center justify-center w-14 h-14 rounded-full bg-indigo-50 border border-indigo-100 flex-shrink-0 ml-4">
                      <span className="text-lg font-bold text-indigo-700 leading-none">{career.matchScore}%</span>
                      <span className="text-[10px] text-indigo-500 font-semibold uppercase mt-0.5">Match</span>
                    </div>
                  </div>
                  <p className="text-gray-600 text-sm line-clamp-3">
                    {career.description}
                  </p>
                </div>

                {/* Card Body: Quick Stats */}
                <div className="p-6 py-4 bg-gray-50/50 flex-grow">
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <span className="text-xs text-gray-500 block mb-1">Avg. Salary</span>
                      <span className="text-sm font-semibold text-gray-900 flex items-center gap-1.5">
                        <Briefcase className="w-4 h-4 text-gray-400" /> {career.salary}
                      </span>
                    </div>
                    <div>
                      <span className="text-xs text-gray-500 block mb-1">Learning Curve</span>
                      <span className="text-sm font-semibold text-gray-900 flex items-center gap-1.5">
                        <TrendingUp className="w-4 h-4 text-gray-400" /> {career.difficulty}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Card Footer: Actions */}
                <div className="p-6 pt-4 flex items-center justify-between gap-4 bg-white border-t border-gray-100">
                  <label className="flex items-center gap-2 cursor-pointer group">
                    <div className={`w-5 h-5 rounded border flex items-center justify-center transition-colors ${isSelected ? 'bg-indigo-600 border-indigo-600' : 'border-gray-300 group-hover:border-indigo-400'}`}>
                      {isSelected && <X className="w-3 h-3 text-white" />}
                    </div>
                    <span className="text-sm font-medium text-gray-600 group-hover:text-gray-900">Compare</span>
                    {/* Hidden checkbox for accessibility */}
                    <input 
                      type="checkbox" 
                      className="hidden" 
                      checked={isSelected}
                      onChange={() => toggleCompare(career.id)}
                      disabled={!isSelected && selectedForCompare.length >= 3}
                    />
                  </label>

                  <Link 
                    to={`/careers/${career.id}`} 
                    className="flex-1 flex items-center justify-center gap-2 py-2.5 px-4 bg-indigo-50 hover:bg-indigo-100 text-indigo-700 text-sm font-semibold rounded-xl transition-colors"
                  >
                    View Details <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </motion.div>
            );
          })}
        </div>
      </main>

      {/* FLOATING COMPARE BAR */}
      <AnimatePresence>
        {selectedForCompare.length > 0 && (
          <motion.div 
            initial={{ y: 100, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 100, opacity: 0 }}
            className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 w-[90%] max-w-2xl bg-gray-900 rounded-2xl shadow-2xl border border-gray-800 p-4 flex items-center justify-between"
          >
            <div className="flex items-center gap-4">
              <div className="w-10 h-10 rounded-full bg-indigo-500/20 flex items-center justify-center">
                <Scale className="w-5 h-5 text-indigo-400" />
              </div>
              <div>
                <p className="text-white font-medium">
                  {selectedForCompare.length} career{selectedForCompare.length > 1 ? 's' : ''} selected
                </p>
                <p className="text-gray-400 text-sm">Select up to 3 to compare</p>
              </div>
            </div>
            
            <div className="flex items-center gap-3">
              <button 
                onClick={() => setSelectedForCompare([])}
                className="text-sm text-gray-400 hover:text-white px-3 py-2"
              >
                Clear
              </button>
              <Link 
                to={`/compare?ids=${selectedForCompare.join(',')}`}
                className={`px-6 py-2.5 rounded-xl text-sm font-semibold transition-colors ${
                  selectedForCompare.length > 1 
                    ? 'bg-indigo-500 hover:bg-indigo-400 text-white' 
                    : 'bg-gray-800 text-gray-500 cursor-not-allowed'
                }`}
                onClick={(e) => selectedForCompare.length < 2 && e.preventDefault()}
              >
                Compare Now
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
