import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Button } from '../components/UI';
import { useNavigate } from 'react-router-dom';
import { Sparkles, Trophy, Users, LayoutDashboard } from 'lucide-react';

const steps = [
  {
    title: "Welcome to SchoolBuddies",
    description: "The all-in-one platform for your academic journey.",
    icon: <Sparkles className="w-16 h-16 text-primary" />,
    image: "https://images.unsplash.com/photo-1509062522246-3755977927d7?q=80&w=2070&auto=format&fit=crop"
  },
  {
    title: "Track Progress Easily",
    description: "View your grades, attendance, and assignments at a glance.",
    icon: <Trophy className="w-16 h-16 text-secondary" />,
    image: "https://images.unsplash.com/photo-1434030216411-0b793f4b4173?q=80&w=2070&auto=format&fit=crop"
  },
  {
    title: "Connect with Admin",
    description: "Stay in touch with school administrators for real-time updates.",
    icon: <Users className="w-16 h-16 text-primary" />,
    image: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?q=80&w=2070&auto=format&fit=crop"
  },
  {
    title: "Dashboard Insights",
    description: "Get personalized insights to help you perform your best.",
    icon: <LayoutDashboard className="w-16 h-16 text-secondary" />,
    image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=2015&auto=format&fit=crop"
  }
];

export default function Onboarding() {
  const [current, setCurrent] = useState(0);
  const navigate = useNavigate();

  const handleNext = () => {
    if (current === steps.length - 1) {
      localStorage.setItem('hasOnboarded', 'true');
      navigate('/login');
    } else {
      setCurrent(current + 1);
    }
  };

  return (
    <div className="h-screen bg-white flex flex-col overflow-hidden">
      <div className="relative h-2/3">
        <AnimatePresence mode="wait">
          <motion.div
            key={current}
            initial={{ opacity: 0, scale: 1.1 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            transition={{ duration: 0.5 }}
            className="absolute inset-0"
          >
            <img 
              src={steps[current].image} 
              alt={steps[current].title}
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-white via-white/20 to-transparent" />
          </motion.div>
        </AnimatePresence>
        
        <div className="absolute bottom-8 left-0 right-0 flex justify-center gap-2">
          {steps.map((_, i) => (
            <div 
              key={i}
              className={`h-1.5 rounded-full transition-all duration-300 ${i === current ? 'w-8 bg-primary' : 'w-2 bg-gray-300'}`}
            />
          ))}
        </div>
      </div>

      <div className="flex-1 px-8 pb-12 flex flex-col items-center text-center">
        <motion.div
          key={`content-${current}`}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-auto"
        >
          <div className="bg-accent w-24 h-24 rounded-[2rem] flex items-center justify-center mx-auto mb-6 shadow-soft">
            {steps[current].icon}
          </div>
          <h1 className="text-3xl font-bold mb-4">{steps[current].title}</h1>
          <p className="text-gray-600 leading-relaxed text-lg">{steps[current].description}</p>
        </motion.div>

        <Button 
          size="lg" 
          className="w-full rounded-2xl" 
          onClick={handleNext}
        >
          {current === steps.length - 1 ? "Get Started" : "Next"}
        </Button>
      </div>
    </div>
  );
}
