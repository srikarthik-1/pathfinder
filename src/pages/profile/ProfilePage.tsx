import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  User, 
  Settings, 
  Activity, 
  LogOut, 
  Mail, 
  GraduationCap, 
  Save, 
  AlertTriangle,
  CheckCircle2,
  TrendingUp,
  Target
} from 'lucide-react';
import Navbar from '../../components/layout/Navbar';
import { useAuth } from '../../context/AuthContext';

// --- MOCK DATA ---
const MOCK_ACTIVITY = [
  { id: 1, title: 'Completed "Wireframing Basics" task', date: 'Today, 10:30 AM', type: 'task' },
  { id: 2, title: 'Viewed UX/UI Designer Roadmap', date: 'Yesterday, 2:15 PM', type: 'view' },
  { id: 3, title: 'Completed Career Assessment', date: 'Oct 12, 2026', type: 'milestone' },
  { id: 4, title: 'Joined PathFinder', date: 'Oct 12, 2026', type: 'milestone' },
];

const MOCK_INTERESTS = ['Design & Tech', 'Problem Solving', 'Creative Work', 'Remote Environment'];

export default function ProfilePage() {
  const { user, logout, updateProfile, completeOnboarding } = useAuth();
  const [activeTab, setActiveTab] = useState<'overview' | 'settings'>('overview');
  
  // Form state
  const [formData, setFormData] = useState({
    name: user?.name || '',
    email: user?.email || '',
    education: user?.education || 'College / University'
  });
  const [isSaving, setIsSaving] = useState(false);
  const [saveSuccess, setSaveSuccess] = useState(false);

  const handleSaveProfile = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSaving(true);
    await updateProfile(formData);
    setIsSaving(false);
    setSaveSuccess(true);
    setTimeout(() => setSaveSuccess(false), 3000);
  };

  const handleResetData = () => {
    if (window.confirm('Are you sure you want to reset your assessment data? You will need to retake the questionnaire.')) {
      updateProfile({ hasCompletedOnboarding: false });
      // In a real app, we would also clear the answers from the database here
      localStorage.removeItem('pathfinder_onboarding_answers');
      window.location.href = '/onboarding';
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 font-sans pb-24">
      <Navbar />

      <main className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 md:pt-12">
        
        {/* PROFILE HEADER */}
        <div className="bg-white rounded-3xl p-8 border border-gray-200 shadow-sm mb-8 flex flex-col md:flex-row items-center md:items-start gap-6">
          <div className="w-24 h-24 rounded-full bg-indigo-100 flex items-center justify-center text-indigo-600 flex-shrink-0 border-4 border-white shadow-md">
            <User className="w-10 h-10" />
          </div>
          <div className="text-center md:text-left flex-grow">
            <h1 className="text-3xl font-bold text-gray-900">{user?.name}</h1>
            <div className="flex flex-col md:flex-row gap-2 md:gap-6 mt-2 text-gray-500">
              <span className="flex items-center justify-center md:justify-start gap-1.5">
                <Mail className="w-4 h-4" /> {user?.email}
              </span>
              <span className="flex items-center justify-center md:justify-start gap-1.5">
                <GraduationCap className="w-4 h-4" /> {user?.education}
              </span>
            </div>
          </div>
          <div className="flex-shrink-0">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-sm font-medium bg-emerald-100 text-emerald-800">
              <CheckCircle2 className="w-4 h-4" /> Assessment Complete
            </span>
          </div>
        </div>

        {/* TABS */}
        <div className="flex space-x-1 bg-gray-200/50 p-1 rounded-xl mb-8 max-w-md">
          <button
            onClick={() => setActiveTab('overview')}
            className={`flex-1 flex items-center justify-center gap-2 py-2.5 text-sm font-medium rounded-lg transition-all ${
              activeTab === 'overview' ? 'bg-white text-gray-900 shadow-sm' : 'text-gray-500 hover:text-gray-700'
            }`}
          >
            <Activity className="w-4 h-4" /> Overview & Progress
          </button>
          <button
            onClick={() => setActiveTab('settings')}
            className={`flex-1 flex items-center justify-center gap-2 py-2.5 text-sm font-medium rounded-lg transition-all ${
              activeTab === 'settings' ? 'bg-white text-gray-900 shadow-sm' : 'text-gray-500 hover:text-gray-700'
            }`}
          >
            <Settings className="w-4 h-4" /> Settings
          </button>
        </div>

        {/* TAB CONTENT */}
        <AnimatePresence mode="wait">
          {activeTab === 'overview' ? (
            <motion.div
              key="overview"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.2 }}
              className="grid grid-cols-1 md:grid-cols-3 gap-8"
            >
              {/* LEFT COL: Stats & Interests */}
              <div className="space-y-8">
                <div className="bg-white rounded-2xl p-6 border border-gray-200 shadow-sm">
                  <h3 className="text-lg font-bold text-gray-900 mb-4 flex items-center gap-2">
                    <Target className="w-5 h-5 text-indigo-500" /> Career Interests
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {MOCK_INTERESTS.map(interest => (
                      <span key={interest} className="px-3 py-1.5 bg-indigo-50 text-indigo-700 text-sm rounded-lg font-medium">
                        {interest}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="bg-white rounded-2xl p-6 border border-gray-200 shadow-sm">
                  <h3 className="text-lg font-bold text-gray-900 mb-4 flex items-center gap-2">
                    <TrendingUp className="w-5 h-5 text-emerald-500" /> Overall Progress
                  </h3>
                  <div className="space-y-4">
                    <div>
                      <div className="flex justify-between text-sm mb-1">
                        <span className="font-medium text-gray-700">UX/UI Roadmap</span>
                        <span className="text-gray-500">30%</span>
                      </div>
                      <div className="w-full h-2 bg-gray-100 rounded-full overflow-hidden">
                        <div className="h-full bg-indigo-600 rounded-full" style={{ width: '30%' }}></div>
                      </div>
                    </div>
                    <div>
                      <div className="flex justify-between text-sm mb-1">
                        <span className="font-medium text-gray-700">Skill Growth</span>
                        <span className="text-gray-500">15%</span>
                      </div>
                      <div className="w-full h-2 bg-gray-100 rounded-full overflow-hidden">
                        <div className="h-full bg-emerald-500 rounded-full" style={{ width: '15%' }}></div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* RIGHT COL: Activity History */}
              <div className="md:col-span-2">
                <div className="bg-white rounded-2xl p-6 border border-gray-200 shadow-sm h-full">
                  <h3 className="text-lg font-bold text-gray-900 mb-6">Activity History</h3>
                  <div className="relative border-l-2 border-gray-100 ml-3 space-y-8">
                    {MOCK_ACTIVITY.map((item, idx) => (
                      <div key={item.id} className="relative pl-6">
                        <div className={`absolute -left-[9px] top-1 w-4 h-4 rounded-full border-2 border-white ${
                          item.type === 'milestone' ? 'bg-emerald-500' : 
                          item.type === 'task' ? 'bg-indigo-500' : 'bg-gray-300'
                        }`}></div>
                        <h4 className="text-sm font-semibold text-gray-900">{item.title}</h4>
                        <p className="text-xs text-gray-500 mt-1">{item.date}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          ) : (
            <motion.div
              key="settings"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.2 }}
              className="max-w-2xl"
            >
              {/* Profile Form */}
              <div className="bg-white rounded-2xl p-6 md:p-8 border border-gray-200 shadow-sm mb-8">
                <h2 className="text-xl font-bold text-gray-900 mb-6">Edit Profile</h2>
                <form onSubmit={handleSaveProfile} className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Full Name</label>
                      <input 
                        type="text" 
                        value={formData.name}
                        onChange={(e) => setFormData({...formData, name: e.target.value})}
                        className="w-full px-4 py-2.5 bg-gray-50 border border-gray-300 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-all"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Email Address</label>
                      <input 
                        type="email" 
                        value={formData.email}
                        onChange={(e) => setFormData({...formData, email: e.target.value})}
                        className="w-full px-4 py-2.5 bg-gray-50 border border-gray-300 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-all"
                      />
                    </div>
                    <div className="md:col-span-2">
                      <label className="block text-sm font-medium text-gray-700 mb-1">Education Level</label>
                      <select 
                        value={formData.education}
                        onChange={(e) => setFormData({...formData, education: e.target.value})}
                        className="w-full px-4 py-2.5 bg-gray-50 border border-gray-300 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-all"
                      >
                        <option value="High School">High School</option>
                        <option value="College / University">College / University</option>
                        <option value="Recent Graduate">Recent Graduate</option>
                        <option value="Self-Taught / Bootcamp">Self-Taught / Bootcamp</option>
                      </select>
                    </div>
                  </div>
                  
                  <div className="flex items-center gap-4 pt-4 border-t border-gray-100">
                    <button 
                      type="submit"
                      disabled={isSaving}
                      className="flex items-center gap-2 px-6 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white font-medium rounded-xl transition-colors disabled:opacity-70"
                    >
                      <Save className="w-4 h-4" /> {isSaving ? 'Saving...' : 'Save Changes'}
                    </button>
                    {saveSuccess && (
                      <span className="text-sm text-emerald-600 font-medium flex items-center gap-1">
                        <CheckCircle2 className="w-4 h-4" /> Saved successfully
                      </span>
                    )}
                  </div>
                </form>
              </div>

              {/* Danger Zone */}
              <div className="bg-red-50 rounded-2xl p-6 md:p-8 border border-red-100">
                <h2 className="text-xl font-bold text-red-900 mb-2 flex items-center gap-2">
                  <AlertTriangle className="w-5 h-5" /> Danger Zone
                </h2>
                <p className="text-red-700 text-sm mb-6">
                  These actions are irreversible. Proceed with caution.
                </p>
                
                <div className="space-y-4">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-4 bg-white rounded-xl border border-red-100">
                    <div>
                      <h4 className="font-semibold text-gray-900">Reset Assessment Data</h4>
                      <p className="text-xs text-gray-500">Clear your questionnaire answers and start over.</p>
                    </div>
                    <button 
                      onClick={handleResetData}
                      className="px-4 py-2 bg-white border border-gray-300 text-gray-700 hover:bg-red-50 hover:text-red-700 hover:border-red-200 rounded-lg text-sm font-medium transition-colors"
                    >
                      Reset Data
                    </button>
                  </div>

                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-4 bg-white rounded-xl border border-red-100">
                    <div>
                      <h4 className="font-semibold text-gray-900">Log Out</h4>
                      <p className="text-xs text-gray-500">Sign out of your account on this device.</p>
                    </div>
                    <button 
                      onClick={logout}
                      className="flex items-center justify-center gap-2 px-4 py-2 bg-red-600 hover:bg-red-700 text-white rounded-lg text-sm font-medium transition-colors"
                    >
                      <LogOut className="w-4 h-4" /> Log Out
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </main>
    </div>
  );
}
