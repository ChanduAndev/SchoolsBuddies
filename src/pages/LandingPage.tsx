import { motion } from 'motion/react';
import { Button } from '../components/UI';
import { BookOpen, BarChart3, MessageSquare, ChevronRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const features = [
  {
    icon: <BarChart3 className="w-6 h-6 text-primary" />,
    title: "Track Progress",
    description: "Monitor your grades and attendance in real-time with beautiful visualizations."
  },
  {
    icon: <BookOpen className="w-6 h-6 text-secondary" />,
    title: "Smart Analytics",
    description: "Get deep insights into your academic performance and areas for improvement."
  },
  {
    icon: <MessageSquare className="w-6 h-6 text-primary" />,
    title: "Easy Communication",
    description: "Connect instantly with school administrators and teachers through our platform."
  }
];

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-white">
      {/* Navbar */}
      <nav className="flex items-center justify-between px-6 py-5 max-w-7xl mx-auto">
        <div className="flex items-center gap-2">
          <div className="w-10 h-10 bg-primary rounded-xl flex items-center justify-center">
            <BookOpen className="text-white w-6 h-6" />
          </div>
          <span className="text-2xl font-bold font-heading text-primary">SchoolBuddies</span>
        </div>
        <div className="hidden md:flex items-center gap-8 text-gray-600 font-medium">
          <a href="#features" className="hover:text-primary transition-colors">Features</a>
          <a href="#about" className="hover:text-primary transition-colors">About</a>
          <div className="flex items-center gap-4">
            <Link to="/login">
              <Button variant="ghost">Login</Button>
            </Link>
            <Link to="/register">
              <Button>Register</Button>
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="px-6 py-12 md:py-24 max-w-7xl mx-auto grid md:grid-cols-2 gap-12 items-center">
        <motion.div 
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
        >
          <h1 className="text-4xl md:text-6xl font-bold text-gray-900 leading-[1.1] mb-6">
            Empowering <span className="text-primary text-secondary">Student Growth</span> with Smart Tracking
          </h1>
          <p className="text-lg text-gray-600 mb-8 max-w-md">
            The modern way for students and administrators to manage academic progress, track performance, and communicate.
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <Link to="/register">
              <Button size="lg" className="w-full sm:w-auto">Get Started <ChevronRight className="ml-2 w-5 h-5" /></Button>
            </Link>
            <Link to="/login">
              <Button variant="outline" size="lg" className="w-full sm:w-auto">View Demo</Button>
            </Link>
          </div>
        </motion.div>
        
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="relative"
        >
          <div className="aspect-square bg-accent rounded-[3rem] overflow-hidden flex items-center justify-center p-8">
             <img 
              src="https://images.unsplash.com/photo-1523240795612-9a054b0db644?q=80&w=2070&auto=format&fit=crop" 
              alt="Students learning" 
              className="w-full h-full object-cover rounded-2xl shadow-2xl"
              referrerPolicy="no-referrer"
            />
          </div>
          {/* Floating Card */}
          <div className="absolute -bottom-6 -left-6 glass-card p-6 rounded-2xl hidden md:block">
            <div className="flex items-center gap-4 mb-4">
              <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center">
                <BarChart3 className="text-secondary" />
              </div>
              <div>
                <p className="text-sm font-medium text-gray-500">Average Grade</p>
                <p className="text-xl font-bold text-gray-900">A (92%)</p>
              </div>
            </div>
            <div className="w-32 h-2 bg-gray-100 rounded-full overflow-hidden">
              <div className="w-[92%] h-full bg-secondary" />
            </div>
          </div>
        </motion.div>
      </section>

      {/* Features Section */}
      <section id="features" className="bg-accent/50 py-24 px-6 mt-12">
        <div className="max-w-7xl mx-auto text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Everything You Need to Succeed</h2>
          <p className="text-gray-600 max-w-2xl mx-auto">Powerful tools designed for both students and administrators to make school management seamless.</p>
        </div>
        <div className="grid md:grid-cols-3 gap-8 max-w-7xl mx-auto">
          {features.map((f, i) => (
            <motion.div 
              key={i}
              whileHover={{ y: -5 }}
              className="bg-white p-8 rounded-2xl shadow-soft border border-gray-100"
            >
              <div className="w-12 h-12 bg-accent rounded-xl flex items-center justify-center mb-6">
                {f.icon}
              </div>
              <h3 className="text-xl font-bold mb-3">{f.title}</h3>
              <p className="text-gray-600 leading-relaxed">{f.description}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 px-6 max-w-7xl mx-auto border-t border-gray-100">
        <div className="flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center font-bold text-white">SB</div>
            <span className="text-xl font-bold font-heading text-primary">SchoolBuddies</span>
          </div>
          <div className="flex gap-8 text-sm text-gray-500">
            <a href="#" className="hover:text-primary">Terms</a>
            <a href="#" className="hover:text-primary">Privacy</a>
            <a href="#" className="hover:text-primary">Contact</a>
          </div>
          <div className="text-sm text-gray-400">
            © 2026 SchoolBuddies. All rights reserved.
          </div>
        </div>
      </footer>
    </div>
  );
}
