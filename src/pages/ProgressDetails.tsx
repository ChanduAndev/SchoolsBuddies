import { 
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar, Cell
} from 'recharts';
import { Card, Button } from '../components/UI';
import { 
  ArrowLeft, Download, Calendar, Trophy, 
  MessageCircle, TrendingUp, ChevronRight, Star
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'motion/react';

const data = [
  { month: 'Sep', math: 85, eng: 78, sci: 82 },
  { month: 'Oct', math: 88, eng: 82, sci: 85 },
  { month: 'Nov', math: 82, eng: 88, sci: 90 },
  { month: 'Dec', math: 90, eng: 90, sci: 92 },
  { month: 'Jan', math: 92, eng: 92, sci: 88 },
  { month: 'Feb', math: 95, eng: 94, sci: 94 },
];

const subjects = [
  { name: 'Mathematics', score: 95, color: '#4A90E2', grade: 'A+' },
  { name: 'English Literature', score: 92, color: '#50C878', grade: 'A' },
  { name: 'Natural Science', score: 94, color: '#FF9F43', grade: 'A' },
  { name: 'History', score: 88, color: '#9B59B6', grade: 'A-' },
  { name: 'Computer Science', score: 98, color: '#2ECC71', grade: 'A+' },
];

export default function ProgressDetails() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-accent p-4 lg:p-10">
      <div className="max-w-6xl mx-auto space-y-8">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="flex items-center gap-4">
            <button 
              onClick={() => navigate('/student/dashboard')}
              className="p-3 bg-white rounded-2xl shadow-soft hover:bg-primary hover:text-white transition-all text-gray-400 active:scale-95"
            >
              <ArrowLeft size={24} />
            </button>
            <div>
              <h1 className="text-2xl lg:text-3xl font-bold text-gray-900 tracking-tight">Performance Analytics</h1>
              <p className="text-gray-500 font-medium">Alex Johnson • Grade 10-A • 2025-2026</p>
            </div>
          </div>
          <Button className="rounded-2xl" onClick={() => window.print()}>
            <Download className="mr-2" size={20} /> Download Report (PDF)
          </Button>
        </div>

        {/* Global Summary Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <SummaryCard label="Average Score" value="92.8" subLabel="+2.4% from last term" icon={<Trophy className="text-orange-500" />} />
          <SummaryCard label="Class Rank" value="#4 / 42" subLabel="Top 10% of class" icon={<Star className="text-yellow-500" />} />
          <SummaryCard label="Attendance" value="96.5%" subLabel="Outstanding record" icon={<Calendar className="text-blue-500" />} />
          <SummaryCard label="Best Subject" value="Comp. Sci" subLabel="Score: 98/100" icon={<TrendingUp className="text-green-500" />} />
        </div>

        {/* Main Analytics Section */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Performance Flow Chart */}
          <Card className="lg:col-span-2 space-y-8 h-[500px] flex flex-col">
            <div className="flex items-center justify-between">
              <h3 className="text-xl font-bold flex items-center gap-2">
                <TrendingUp className="text-primary" /> Learning Velocity
              </h3>
              <div className="flex gap-4">
                <div className="flex items-center gap-2 text-xs font-bold text-gray-500">
                  <span className="w-3 h-3 bg-primary rounded-full" /> Math
                </div>
                <div className="flex items-center gap-2 text-xs font-bold text-gray-500">
                  <span className="w-3 h-3 bg-secondary rounded-full" /> English
                </div>
              </div>
            </div>
            
            <div className="flex-1 w-full min-h-0">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={data} margin={{ top: 5, right: 20, left: -20, bottom: 5 }}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f0f0f0" />
                  <XAxis 
                    dataKey="month" 
                    axisLine={false} 
                    tickLine={false} 
                    tick={{ fontSize: 12, fontWeight: 600, fill: '#9ca3af' }}
                    dy={10}
                  />
                  <YAxis 
                    axisLine={false} 
                    tickLine={false} 
                    tick={{ fontSize: 12, fontWeight: 600, fill: '#9ca3af' }}
                    domain={[60, 100]}
                  />
                  <Tooltip 
                    contentStyle={{ borderRadius: '16px', border: 'none', boxShadow: '0 10px 15px -3px rgba(0,0,0,0.1)' }}
                  />
                  <Line 
                    type="monotone" 
                    dataKey="math" 
                    stroke="#4A90E2" 
                    strokeWidth={4} 
                    dot={{ fill: '#4A90E2', strokeWidth: 2, r: 6, stroke: '#fff' }}
                    activeDot={{ r: 8, strokeWidth: 0 }}
                  />
                  <Line 
                    type="monotone" 
                    dataKey="eng" 
                    stroke="#50C878" 
                    strokeWidth={4} 
                    dot={{ fill: '#50C878', strokeWidth: 2, r: 6, stroke: '#fff' }}
                    activeDot={{ r: 8, strokeWidth: 0 }}
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </Card>

          {/* Subject-Wise Breakdown */}
          <Card className="space-y-6">
            <h3 className="text-xl font-bold">Subject Performance</h3>
            <div className="space-y-5">
              {subjects.map((sub, i) => (
                <div key={i} className="space-y-2">
                  <div className="flex justify-between items-end">
                    <div>
                      <p className="text-sm font-bold text-gray-800">{sub.name}</p>
                    </div>
                    <span className="text-sm font-black text-gray-900">{sub.score}% • {sub.grade}</span>
                  </div>
                  <div className="h-2.5 bg-gray-100 rounded-full overflow-hidden">
                    <motion.div 
                      initial={{ width: 0 }}
                      animate={{ width: `${sub.score}%` }}
                      transition={{ duration: 0.8, delay: i * 0.1 }}
                      className="h-full rounded-full"
                      style={{ backgroundColor: sub.color }}
                    />
                  </div>
                </div>
              ))}
            </div>
            <Button variant="ghost" className="w-full mt-4 text-primary group">
              View Detailed Curriculum <ChevronRight className="ml-1 w-4 h-4 transition-transform group-hover:translate-x-1" />
            </Button>
          </Card>
        </div>

        {/* Feedback & Comments */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
           <Card className="space-y-6">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-purple-50 rounded-lg text-purple-600">
                <MessageCircle size={24} />
              </div>
              <h3 className="text-xl font-bold">Teachers' Feedback</h3>
            </div>
            <div className="space-y-4">
              <div className="p-4 bg-gray-50 rounded-xl border-l-4 border-primary">
                <p className="text-sm text-gray-600 italic mb-3">"Alex has shown remarkable improvement in Mathematical analysis this term. His problem-solving skills are evolving rapidly."</p>
                <div className="flex items-center gap-2">
                  <div className="w-6 h-6 rounded-full bg-gray-200" />
                  <span className="text-xs font-bold text-gray-800">Mr. Henderson • Math Dept.</span>
                </div>
              </div>
              <div className="p-4 bg-gray-50 rounded-xl border-l-4 border-secondary">
                <p className="text-sm text-gray-600 italic mb-3">"Consistent participation in debates has boosted Alex's English grade. Keep up the excellent communication effort!"</p>
                <div className="flex items-center gap-2">
                  <div className="w-6 h-6 rounded-full bg-gray-200" />
                  <span className="text-xs font-bold text-gray-800">Ms. Whitaker • English</span>
                </div>
              </div>
            </div>
          </Card>

          <Card className="flex flex-col items-center justify-center text-center space-y-6 bg-primary text-white overflow-hidden relative">
            <div className="absolute top-0 right-0 p-8 opacity-10">
              <Trophy size={160} />
            </div>
            <div className="bg-white/20 p-4 rounded-3xl backdrop-blur-md">
              <Trophy size={48} className="text-white" />
            </div>
            <div className="space-y-2 z-10">
              <h3 className="text-2xl font-bold">You're on Fire! 🔥</h3>
              <p className="text-primary-foreground/80 max-w-xs mx-auto">
                Your performance in Comp. Science and Math has reached the top 5% percentile this month.
              </p>
            </div>
            <Button variant="ghost" className="bg-white text-primary hover:bg-gray-100 z-10 w-full md:w-auto">
              Share Achievement
            </Button>
          </Card>
        </div>
      </div>
    </div>
  );
}

function SummaryCard({ label, value, subLabel, icon }: { label: string, value: string, subLabel: string, icon: any }) {
  return (
    <Card className="space-y-4" whileHover={{ y: -5 }}>
      <div className="flex justify-between items-start">
        <div className="p-3 bg-accent rounded-xl">
          {icon}
        </div>
      </div>
      <div>
        <p className="text-sm font-semibold text-gray-400 mb-1">{label}</p>
        <p className="text-3xl font-black text-gray-900 tracking-tight">{value}</p>
        <p className="text-[10px] uppercase tracking-wider font-bold text-gray-500 mt-2">{subLabel}</p>
      </div>
    </Card>
  );
}
