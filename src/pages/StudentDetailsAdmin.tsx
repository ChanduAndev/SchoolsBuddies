import React from 'react';
import { motion } from 'motion/react';
import { Card, Button } from '../components/UI';
import { 
  ArrowLeft, Calendar, Award, BookOpen, 
  MessageSquare, User, TrendingUp, Download,
  Star, Music, Palette, Trophy
} from 'lucide-react';
import { useNavigate, useParams } from 'react-router-dom';

const examResults = [
  { subject: 'Advanced Mathematics', score: '95/100', date: 'Oct 24, 2025', status: 'Passed' },
  { subject: 'Applied Physics', score: '88/100', date: 'Oct 15, 2025', status: 'Passed' },
  { subject: 'Creative Writing', score: '92/100', date: 'Oct 02, 2025', status: 'Passed' },
];

const culturalActivities = [
  { activity: 'Annual Science Fair', role: 'Team Lead', award: '1st Place', icon: <Trophy className="text-yellow-500" /> },
  { activity: 'Inter-School Debate', role: 'Speaker', award: 'Finalist', icon: <MessageSquare className="text-blue-500" /> },
  { activity: 'Music Concert', role: 'Violinist', award: 'Certificate', icon: <Music className="text-purple-500" /> },
];

export default function StudentDetailsAdmin() {
  const navigate = useNavigate();
  // In a real app, we would fetch based on id
  const { id } = useParams();

  return (
    <div className="min-h-screen bg-accent p-4 lg:p-10">
      <div className="max-w-6xl mx-auto space-y-8">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="flex items-center gap-4">
            <button 
              onClick={() => navigate('/admin/dashboard')}
              className="p-3 bg-white rounded-2xl shadow-soft hover:bg-primary hover:text-white transition-all text-gray-400 active:scale-95"
            >
              <ArrowLeft size={24} />
            </button>
            <div className="flex items-center gap-4">
              <div className="w-16 h-16 rounded-[1.5rem] bg-primary/10 flex items-center justify-center font-bold text-xl text-primary border-2 border-white shadow-sm">
                AJ
              </div>
              <div>
                <h1 className="text-2xl lg:text-3xl font-bold text-gray-900 tracking-tight">Alex Johnson</h1>
                <p className="text-gray-500 font-medium tracking-wide">ID: #SB-1024 • Grade 10-A</p>
              </div>
            </div>
          </div>
          <div className="flex gap-3">
             <Button variant="outline" className="rounded-2xl hidden sm:flex">
              <Download className="mr-2" size={18} /> Export Data
            </Button>
            <Button className="rounded-2xl">
              Edit Records
            </Button>
          </div>
        </div>

        {/* Top Summary Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <StatCard label="Total Attendance" value="96.5%" icon={<Calendar className="text-blue-500" />} trend="+2.5%" />
          <StatCard label="Academic Performance" value="92/100" icon={<TrendingUp className="text-green-500" />} trend="+1.2%" />
          <StatCard label="Cultural Credits" value="24" icon={<Star className="text-orange-500" />} trend="Top 10%" />
          <StatCard label="Behavioral Score" value="Excellent" icon={<Award className="text-purple-500" />} />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Info Column */}
          <div className="lg:col-span-2 space-y-8">
            
            {/* Recent Exams Section */}
            <Card className="space-y-6">
              <div className="flex items-center justify-between">
                <h3 className="text-xl font-bold flex items-center gap-2">
                  <BookOpen className="text-primary" /> Recent Exams & Marks
                </h3>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-left">
                  <thead>
                    <tr className="text-[10px] uppercase tracking-widest text-gray-400 font-bold border-b border-gray-50">
                      <th className="pb-4">Subject</th>
                      <th className="pb-4">Date</th>
                      <th className="pb-4 text-center">Score</th>
                      <th className="pb-4 text-right">Result</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-50">
                    {examResults.map((exam, i) => (
                      <tr key={i} className="group hover:bg-accent/30 transition-colors">
                        <td className="py-4 font-semibold text-gray-800">{exam.subject}</td>
                        <td className="py-4 text-sm text-gray-500">{exam.date}</td>
                        <td className="py-4 text-center font-bold text-gray-900">{exam.score}</td>
                        <td className="py-4 text-right">
                          <span className="text-[10px] font-black uppercase tracking-wider text-green-600 bg-green-50 px-3 py-1 rounded-full">
                            {exam.status}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </Card>

            {/* Cultural Activities */}
            <Card className="space-y-6">
              <h3 className="text-xl font-bold flex items-center gap-2">
                <Music className="text-secondary" /> Cultural & Extra-Curricular
              </h3>
              <div className="grid sm:grid-cols-3 gap-4">
                {culturalActivities.map((act, i) => (
                  <div key={i} className="p-5 bg-accent/40 rounded-2xl border border-gray-100 hover:shadow-md transition-shadow">
                    <div className="w-10 h-10 bg-white rounded-xl flex items-center justify-center mb-4 shadow-sm">
                      {act.icon}
                    </div>
                    <h4 className="font-bold text-gray-900 text-sm mb-1">{act.activity}</h4>
                    <p className="text-xs text-gray-500 mb-2">{act.role}</p>
                    <span className="text-[10px] font-bold text-primary bg-white px-2 py-0.5 rounded-lg border border-gray-100">
                      {act.award}
                    </span>
                  </div>
                ))}
              </div>
            </Card>
          </div>

          {/* Sidebar Area: Remarks & Attendance Details */}
          <div className="space-y-8">
            <Card className="space-y-6">
              <h3 className="text-xl font-bold flex items-center gap-2 text-gray-900">
                <MessageSquare className="text-primary" /> Teacher Remarks
              </h3>
              <div className="space-y-4">
                <div className="relative pl-6 border-l-2 border-primary/20">
                  <div className="absolute left-[-5px] top-0 w-2 h-2 rounded-full bg-primary" />
                  <p className="text-sm text-gray-600 leading-relaxed italic mb-2">
                    "Alex is an exceptionally focused student. His leadership in the Science Fair was commendable."
                  </p>
                  <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">— Mr. Henderson, Class Teacher</p>
                </div>
                <div className="relative pl-6 border-l-2 border-secondary/20">
                  <div className="absolute left-[-5px] top-0 w-2 h-2 rounded-full bg-secondary" />
                  <p className="text-sm text-gray-600 leading-relaxed italic mb-2">
                    "Outstanding mathematical aptitude. Often helps peers during break sessions."
                  </p>
                  <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">— Ms. Davis, Math Dept</p>
                </div>
              </div>
              <Button variant="outline" className="w-full rounded-xl text-gray-600 border-gray-200">
                Add New Remark
              </Button>
            </Card>

            <Card className="bg-primary text-white space-y-6">
              <h3 className="text-xl font-bold flex items-center gap-2">
                <Calendar className="text-white/80" /> Attendance Health
              </h3>
              <div className="flex items-center justify-center py-4">
                <div className="relative">
                  <svg className="w-32 h-32 transform -rotate-90">
                    <circle cx="64" cy="64" r="58" stroke="currentColor" strokeWidth="12" fill="transparent" className="text-white/10" />
                    <circle cx="64" cy="64" r="58" stroke="currentColor" strokeWidth="12" fill="transparent" strokeDasharray="364.4" strokeDashoffset={364.4 * (1 - 0.965)} strokeLinecap="round" className="text-white" />
                  </svg>
                  <div className="absolute inset-0 flex items-center justify-center font-black text-2xl">
                    96%
                  </div>
                </div>
              </div>
              <div className="space-y-4">
                <div className="flex justify-between text-xs font-bold font-heading">
                  <span>Present Days</span>
                  <span>182 / 190</span>
                </div>
                <div className="flex justify-between text-xs font-bold font-heading">
                  <span>Late Arrivals</span>
                  <span>2 Days</span>
                </div>
              </div>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}

function StatCard({ label, value, icon, trend }: { label: string, value: string, icon: any, trend?: string }) {
  return (
    <Card className="flex flex-col gap-3" whileHover={{ y: -4 }}>
      <div className="flex justify-between items-start">
        <div className="w-10 h-10 bg-accent rounded-xl flex items-center justify-center">
          {icon}
        </div>
        {trend && (
          <span className="text-[10px] font-black text-green-600 bg-green-50 px-2 py-0.5 rounded-lg border border-green-100 italic">
            {trend}
          </span>
        )}
      </div>
      <div>
        <p className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-1">{label}</p>
        <p className="text-2xl font-black text-gray-900 leading-tight">{value}</p>
      </div>
    </Card>
  );
}
