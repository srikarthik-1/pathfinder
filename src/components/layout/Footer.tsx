import { Link } from 'react-router-dom';
import { Compass, Twitter, Github, Linkedin } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-gray-50 border-t border-gray-200">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="col-span-1 md:col-span-1">
            <Link to="/" className="flex items-center gap-2 mb-4">
              <Compass className="h-6 w-6 text-indigo-600" />
              <span className="text-lg font-bold text-gray-900 tracking-tight">PathFinder</span>
            </Link>
            <p className="text-sm text-gray-500 mb-4">
              Empowering students to make confident, data-driven career decisions.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="text-gray-400 hover:text-gray-500"><Twitter className="h-5 w-5" /></a>
              <a href="#" className="text-gray-400 hover:text-gray-500"><Github className="h-5 w-5" /></a>
              <a href="#" className="text-gray-400 hover:text-gray-500"><Linkedin className="h-5 w-5" /></a>
            </div>
          </div>
          
          <div>
            <h3 className="text-sm font-semibold text-gray-900 tracking-wider uppercase mb-4">Product</h3>
            <ul className="space-y-3">
              <li><a href="#features" className="text-sm text-gray-500 hover:text-gray-900">Features</a></li>
              <li><a href="#how-it-works" className="text-sm text-gray-500 hover:text-gray-900">How it works</a></li>
              <li><Link to="/pricing" className="text-sm text-gray-500 hover:text-gray-900">Pricing</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-gray-900 tracking-wider uppercase mb-4">Resources</h3>
            <ul className="space-y-3">
              <li><Link to="/blog" className="text-sm text-gray-500 hover:text-gray-900">Blog</Link></li>
              <li><Link to="/guides" className="text-sm text-gray-500 hover:text-gray-900">Career Guides</Link></li>
              <li><Link to="/faq" className="text-sm text-gray-500 hover:text-gray-900">FAQ</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-gray-900 tracking-wider uppercase mb-4">Legal</h3>
            <ul className="space-y-3">
              <li><Link to="/privacy" className="text-sm text-gray-500 hover:text-gray-900">Privacy Policy</Link></li>
              <li><Link to="/terms" className="text-sm text-gray-500 hover:text-gray-900">Terms of Service</Link></li>
            </ul>
          </div>
        </div>
        <div className="mt-12 border-t border-gray-200 pt-8 flex flex-col md:flex-row justify-between items-center">
          <p className="text-sm text-gray-400">&copy; {new Date().getFullYear()} PathFinder Inc. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
