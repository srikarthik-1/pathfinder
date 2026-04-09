import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { 
  ArrowRight, 
  BrainCircuit, 
  Target, 
  Map, 
  CheckCircle2, 
  GraduationCap,
  Sparkles
} from 'lucide-react';
import Navbar from '../components/layout/Navbar';
import Footer from '../components/layout/Footer';

export default function LandingPage() {
  return (
    <div className="min-h-screen flex flex-col bg-white font-sans">
      <Navbar />

      <main className="flex-grow">
        {/* HERO SECTION */}
        <section className="relative overflow-hidden pt-24 pb-32 lg:pt-36 lg:pb-40">
          <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-indigo-50 via-white to-white"></div>
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              <span className="inline-flex items-center gap-2 rounded-full bg-indigo-50 px-4 py-1.5 text-sm font-medium text-indigo-700 mb-8 ring-1 ring-inset ring-indigo-200">
                <Sparkles className="h-4 w-4" />
                Smarter career choices start here
              </span>
              <h1 className="text-5xl md:text-7xl font-extrabold text-gray-900 tracking-tight mb-6">
                Don't guess your future. <br className="hidden md:block" />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-violet-600">
                  Design it.
                </span>
              </h1>
              <p className="mx-auto max-w-2xl text-lg md:text-xl text-gray-600 mb-10 leading-relaxed">
                The AI-powered career counselor that helps students discover their ideal path, analyze skill gaps, and build a step-by-step roadmap to success.
              </p>
              <div className="flex flex-col sm:flex-row justify-center items-center gap-4">
                <Link 
                  to="/signup" 
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-full bg-indigo-600 px-8 py-4 text-base font-semibold text-white shadow-sm hover:bg-indigo-700 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600 transition-all"
                >
                  Get Started for Free
                  <ArrowRight className="h-5 w-5" />
                </Link>
                <a 
                  href="#how-it-works" 
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-full bg-white px-8 py-4 text-base font-semibold text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 hover:bg-gray-50 transition-all"
                >
                  See how it works
                </a>
              </div>
            </motion.div>
          </div>
        </section>

        {/* PROBLEM STATEMENT */}
        <section className="bg-gray-900 py-24 text-white">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
              <motion.div 
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5 }}
              >
                <h2 className="text-3xl md:text-4xl font-bold mb-6">70% of students feel lost about their career choices.</h2>
                <p className="text-xl text-gray-400 mb-8 leading-relaxed">
                  Too many options, too little clarity. Traditional counseling is often generic and outdated. We bridge the gap between what you love, what you're good at, and what the world actually needs.
                </p>
                <ul className="space-y-4">
                  {[
                    "Stop wasting time on the wrong degrees.",
                    "Discover careers you didn't know existed.",
                    "Know exactly what skills employers want."
                  ].map((item, i) => (
                    <li key={i} className="flex items-center gap-3 text-gray-300">
                      <CheckCircle2 className="h-6 w-6 text-indigo-400 flex-shrink-0" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>
              <motion.div 
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.2 }}
                className="relative"
              >
                <div className="aspect-square rounded-3xl bg-gradient-to-tr from-indigo-500/20 to-violet-500/20 border border-white/10 p-8 flex items-center justify-center">
                  <div className="relative w-full max-w-sm">
                    {/* Abstract representation of confusion to clarity */}
                    <div className="absolute top-0 left-0 w-24 h-24 bg-red-500/20 rounded-full blur-2xl"></div>
                    <div className="absolute bottom-0 right-0 w-32 h-32 bg-indigo-500/20 rounded-full blur-2xl"></div>
                    <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-6 shadow-2xl">
                      <div className="flex items-center gap-4 mb-6 opacity-50">
                        <div className="w-10 h-10 rounded-full bg-gray-700"></div>
                        <div className="flex-1 h-4 bg-gray-700 rounded-full"></div>
                      </div>
                      <div className="flex items-center gap-4 mb-6 opacity-75">
                        <div className="w-10 h-10 rounded-full bg-gray-600"></div>
                        <div className="flex-1 h-4 bg-gray-600 rounded-full"></div>
                      </div>
                      <div className="flex items-center gap-4 border border-indigo-500/50 bg-indigo-500/10 p-4 rounded-xl">
                        <div className="w-10 h-10 rounded-full bg-indigo-500 flex items-center justify-center">
                          <Target className="h-5 w-5 text-white" />
                        </div>
                        <div className="flex-1">
                          <div className="h-4 w-3/4 bg-indigo-400 rounded-full mb-2"></div>
                          <div className="h-3 w-1/2 bg-indigo-400/50 rounded-full"></div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* FEATURES SECTION */}
        <section id="features" className="py-24 bg-gray-50">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-3xl mx-auto mb-16">
              <h2 className="text-indigo-600 font-semibold tracking-wide uppercase text-sm mb-3">Platform Features</h2>
              <h3 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Everything you need to find your path</h3>
              <p className="text-lg text-gray-600">Our AI-driven platform provides end-to-end guidance from discovery to skill acquisition.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {[
                {
                  icon: <BrainCircuit className="h-8 w-8 text-indigo-600" />,
                  title: "Smart Career Matching",
                  description: "Take our comprehensive assessment and let our AI match your unique personality, interests, and strengths to ideal careers."
                },
                {
                  icon: <Target className="h-8 w-8 text-indigo-600" />,
                  title: "Skill Gap Analysis",
                  description: "Compare your current skills against industry requirements. We identify exactly what you need to learn to land your dream job."
                },
                {
                  icon: <Map className="h-8 w-8 text-indigo-600" />,
                  title: "Step-by-Step Roadmaps",
                  description: "Get a personalized, actionable learning path. From beginner concepts to advanced certifications, know exactly what to do next."
                }
              ].map((feature, idx) => (
                <motion.div 
                  key={idx}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: idx * 0.1 }}
                  className="bg-white rounded-3xl p-8 shadow-sm ring-1 ring-gray-200 hover:shadow-md transition-shadow"
                >
                  <div className="w-14 h-14 rounded-2xl bg-indigo-50 flex items-center justify-center mb-6">
                    {feature.icon}
                  </div>
                  <h4 className="text-xl font-bold text-gray-900 mb-3">{feature.title}</h4>
                  <p className="text-gray-600 leading-relaxed">{feature.description}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* HOW IT WORKS */}
        <section id="how-it-works" className="py-24 bg-white">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-3xl mx-auto mb-16">
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">How it works</h2>
              <p className="text-lg text-gray-600">Three simple steps to career clarity.</p>
            </div>

            <div className="relative">
              {/* Connecting line for desktop */}
              <div className="hidden md:block absolute top-12 left-[10%] right-[10%] h-0.5 bg-gray-100"></div>
              
              <div className="grid grid-cols-1 md:grid-cols-3 gap-12 relative">
                {[
                  {
                    step: "01",
                    title: "Take the Assessment",
                    description: "Spend 10 minutes answering questions about your interests, academic background, and work style preferences."
                  },
                  {
                    step: "02",
                    title: "Review Your Matches",
                    description: "Explore your top 5 AI-recommended career paths, complete with salary insights and future growth potential."
                  },
                  {
                    step: "03",
                    title: "Follow Your Roadmap",
                    description: "Start learning. Follow your personalized curriculum to bridge your skill gaps and become job-ready."
                  }
                ].map((item, idx) => (
                  <motion.div 
                    key={idx}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: idx * 0.2 }}
                    className="relative text-center pt-8 md:pt-0"
                  >
                    <div className="w-24 h-24 mx-auto bg-white border-4 border-indigo-50 rounded-full flex items-center justify-center mb-6 relative z-10 shadow-sm">
                      <span className="text-2xl font-bold text-indigo-600">{item.step}</span>
                    </div>
                    <h4 className="text-xl font-bold text-gray-900 mb-3">{item.title}</h4>
                    <p className="text-gray-600">{item.description}</p>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* TESTIMONIALS */}
        <section id="testimonials" className="py-24 bg-indigo-50">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-3xl mx-auto mb-16">
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Success Stories</h2>
              <p className="text-lg text-gray-600">Join thousands of students who found their direction.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {[
                {
                  quote: "I was torn between engineering and design. PathFinder's assessment showed me that UI/UX was the perfect blend of both. I'm now interning at a top tech company.",
                  name: "Sarah Jenkins",
                  role: "College Junior, UI/UX Design",
                  initials: "SJ"
                },
                {
                  quote: "The skill gap analysis is a game-changer. It told me exactly which Python libraries I needed to learn for Data Science, saving me months of aimless studying.",
                  name: "James Chen",
                  role: "High School Senior, Aspiring Data Scientist",
                  initials: "JC"
                }
              ].map((testimonial, idx) => (
                <motion.div 
                  key={idx}
                  initial={{ opacity: 0, scale: 0.95 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5 }}
                  className="bg-white p-8 rounded-3xl shadow-sm"
                >
                  <div className="flex gap-1 mb-6 text-yellow-400">
                    {[...Array(5)].map((_, i) => (
                      <svg key={i} className="w-5 h-5 fill-current" viewBox="0 0 20 20">
                        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                      </svg>
                    ))}
                  </div>
                  <p className="text-lg text-gray-700 mb-8 italic">"{testimonial.quote}"</p>
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-full bg-indigo-100 flex items-center justify-center text-indigo-600 font-bold">
                      {testimonial.initials}
                    </div>
                    <div>
                      <h5 className="font-bold text-gray-900">{testimonial.name}</h5>
                      <p className="text-sm text-gray-500">{testimonial.role}</p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA SECTION */}
        <section className="py-24 bg-white">
          <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
            <div className="bg-gray-900 rounded-[2.5rem] p-10 md:p-16 text-center relative overflow-hidden">
              <div className="absolute top-0 right-0 -mt-20 -mr-20 w-80 h-80 bg-indigo-500 rounded-full blur-3xl opacity-20"></div>
              <div className="absolute bottom-0 left-0 -mb-20 -ml-20 w-80 h-80 bg-violet-500 rounded-full blur-3xl opacity-20"></div>
              
              <div className="relative z-10">
                <GraduationCap className="h-16 w-16 text-indigo-400 mx-auto mb-6" />
                <h2 className="text-3xl md:text-5xl font-bold text-white mb-6">Ready to discover your potential?</h2>
                <p className="text-xl text-gray-400 mb-10 max-w-2xl mx-auto">
                  Join thousands of students making confident, data-driven decisions about their future. Your personalized roadmap is waiting.
                </p>
                <Link 
                  to="/signup" 
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-indigo-500 px-8 py-4 text-lg font-semibold text-white shadow-sm hover:bg-indigo-400 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-500 transition-all"
                >
                  Start Your Free Assessment
                  <ArrowRight className="h-5 w-5" />
                </Link>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
