import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Button, Input, Card } from '../components/UI';
import { useNavigate, Link } from 'react-router-dom';
import { User, ShieldCheck, Mail, Lock, School } from 'lucide-react';

interface AuthProps {
  mode: 'login' | 'register';
}

export default function Auth({ mode }: AuthProps) {
  const [userType, setUserType] = useState<'student' | 'admin'>('student');
  const navigate = useNavigate();

  const handleAuth = (e: React.FormEvent) => {
    e.preventDefault();
    if (userType === 'student') {
      navigate('/student/dashboard');
    } else {
      navigate('/admin/dashboard');
    }
  };

  return (
    <div className="min-h-screen bg-accent flex items-center justify-center p-6">
      <div className="w-full max-w-5xl bg-white rounded-[2rem] shadow-soft overflow-hidden flex flex-col md:flex-row">
        {/* Left Side: Decoration */}
        <div className="hidden md:flex md:w-1/2 bg-primary p-12 flex-col justify-between relative overflow-hidden">
          <div className="z-10">
            <Link to="/" className="flex items-center gap-2 mb-12">
              <div className="w-10 h-10 bg-white/20 backdrop-blur rounded-xl flex items-center justify-center">
                <School className="text-white w-6 h-6" />
              </div>
              <span className="text-2xl font-bold text-white">SchoolBuddies</span>
            </Link>
            <h2 className="text-4xl font-bold text-white mb-6">
              {mode === 'login' ? 'Welcome Back!' : 'Start Your Journey'}
            </h2>
            <p className="text-primary-foreground/80 text-lg leading-relaxed">
              Join thousands of students and administrators managing their academic life with ease.
            </p>
          </div>
          
          <div className="absolute -bottom-24 -left-20 w-80 h-80 bg-white/10 rounded-full blur-3xl animate-pulse" />
          <div className="absolute top-20 -right-20 w-64 h-64 bg-secondary/20 rounded-full blur-3xl" />
          
          <div className="z-10 mt-auto">
             <img 
              src="https://images.unsplash.com/photo-1543269865-cbf427effbad?q=0&w=2070&auto=format&fit=crop" 
              alt="Happy student" 
              className="w-full h-48 object-cover rounded-2xl shadow-xl border-4 border-white/10"
              referrerPolicy="no-referrer"
            />
          </div>
        </div>

        {/* Right Side: Form */}
        <div className="w-full md:w-1/2 p-8 md:p-12">
          <div className="max-w-md mx-auto">
            <div className="flex bg-accent p-1 rounded-xl mb-8">
              <button
                onClick={() => setUserType('student')}
                className={`flex-1 flex items-center justify-center gap-2 py-3 rounded-lg text-sm font-semibold transition-all ${userType === 'student' ? 'bg-white shadow-md text-primary' : 'text-gray-500'}`}
              >
                <User className="w-4 h-4" /> Student
              </button>
              <button
                onClick={() => setUserType('admin')}
                className={`flex-1 flex items-center justify-center gap-2 py-3 rounded-lg text-sm font-semibold transition-all ${userType === 'admin' ? 'bg-white shadow-md text-primary' : 'text-gray-500'}`}
              >
                <ShieldCheck className="w-4 h-4" /> Admin
              </button>
            </div>

            <form onSubmit={handleAuth} className="space-y-6">
              <div className="space-y-4">
                {mode === 'register' && (
                  <>
                    {userType === 'student' ? (
                      <>
                        <Input label="Full Name" placeholder="John Doe" icon={<User />} />
                        <Input label="Class" placeholder="Grade 10" />
                      </>
                    ) : (
                      <Input label="School Name" placeholder="Springfield High" icon={<School />} />
                    )}
                  </>
                )}
                <Input label="Email Address" type="email" placeholder="you@example.com" />
                <Input label="Password" type="password" placeholder="••••••••" />
              </div>

              {mode === 'login' && (
                <div className="flex justify-end">
                  <a href="#" className="text-sm font-medium text-primary hover:underline">Forgot Password?</a>
                </div>
              )}

              <Button type="submit" className="w-full" size="lg">
                {mode === 'login' ? 'Sign In' : 'Register'}
              </Button>

              <p className="text-center text-gray-500 text-sm">
                {mode === 'login' ? "Don't have an account? " : "Already have an account? "}
                <Link to={mode === 'login' ? '/register' : '/login'} className="text-primary font-bold hover:underline">
                  {mode === 'login' ? 'Register Now' : 'Sign In'}
                </Link>
              </p>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
