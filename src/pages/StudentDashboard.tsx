import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Card, Button } from '../components/UI';
import { 
  Home, BarChart3, MessageSquare, User, Bell, 
  Calendar, GraduationCap, ClipboardList, TrendingUp, Menu, X 
} from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';

const stats = [
  { label: 'Attendance', value: '94%', icon: <Calendar className="text-blue-500" />, color: 'bg-blue-50' },
  { label: 'Avg Grade', value: 'A-', icon: <GraduationCap className="text-green-500" />, color: 'bg-green-50' },
  { label: 'Assignments', value: '12/15', icon: <ClipboardList className="text-orange-500" />, color: 'bg-orange-50' },
];

const recentActivity = [
  { title: 'Math Quiz Graded', time: '2 hours ago', status: '88/100' },
  { title: 'New Science Assignment', time: 'Yesterday', status: 'Pending' },
  { title: 'History Class Attended', time: 'Yesterday', status: 'Present' },
];

export default function StudentDashboard() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-accent flex">
      {/* Sidebar - Persistent on Web, Drawer on Mobile */}
      <aside className={`
        fixed inset-y-0 left-0 z-50 w-72 bg-white border-r border-gray-100 flex flex-col transition-transform duration-300
        ${isSidebarOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}
      `}>
        <div className="p-8 pb-12 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center font-bold text-white">SB</div>
            <span className="text-xl font-bold font-heading text-primary leading-none">SchoolBuddies</span>
          </div>
          <button onClick={() => setIsSidebarOpen(false)} className="lg:hidden text-gray-500 hover:text-gray-900">
            <X className="w-6 h-6" />
          </button>
        </div>

        <nav className="flex-1 px-4 space-y-2">
          <NavItem icon={<Home />} label="Dashboard" onClick={() => navigate('/student/dashboard')} active />
          <NavItem icon={<BarChart3 />} label="Progress" onClick={() => navigate('/student/progress')} />
          <NavItem icon={<MessageSquare />} label="Messages" onClick={() => navigate('/messages')} />
          <NavItem icon={<User />} label="Profile" onClick={() => navigate('/profile')} />
        </nav>

        <div className="p-4 border-t border-gray-50">
          <Button variant="ghost" className="w-full justify-start text-gray-500" onClick={() => navigate('/')}>Log Out</Button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 lg:ml-72 min-h-screen flex flex-col overflow-x-hidden">
        {/* Header */}
        <header className="h-20 bg-white/80 backdrop-blur border-b border-gray-100 flex items-center justify-between px-6 lg:px-10 sticky top-0 z-40">
          <div className="flex items-center gap-4">
            <button onClick={() => setIsSidebarOpen(true)} className="lg:hidden p-2 text-gray-400 hover:text-primary">
              <Menu className="w-6 h-6" />
            </button>
            <h1 className="text-xl lg:text-2xl font-bold">Welcome, Alex 👋</h1>
          </div>
          
          <div className="flex items-center gap-4 lg:gap-6">
            <button className="relative p-2 text-gray-400 hover:text-primary transition-colors">
              <Bell className="w-6 h-6" />
              <span className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full outline outline-2 outline-white" />
            </button>
            <div className="w-10 h-10 rounded-xl bg-accent overflow-hidden border-2 border-primary/20">
              <img src="https://api.dicebear.com/7.x/avataaars/svg?seed=Alex" alt="Avatar" />
            </div>
          </div>
        </header>

        {/* Dash Content */}
        <div className="p-6 lg:p-10 space-y-8 max-w-6xl mx-auto w-full">
          {/* Stats Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {stats.map((stat, i) => (
              <Card key={i} className="flex items-center gap-6" whileHover={{ y: -4 }}>
                <div className={`w-14 h-14 rounded-[1.25rem] flex items-center justify-center ${stat.color}`}>
                  {stat.icon}
                </div>
                <div>
                  <p className="text-sm font-medium text-gray-500 mb-1">{stat.label}</p>
                  <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
                </div>
              </Card>
            ))}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Quick Actions */}
            <div className="space-y-6">
              <h2 className="text-xl font-bold flex items-center gap-2">
                <TrendingUp className="text-primary w-5 h-5" /> Quick Actions
              </h2>
              <div className="grid grid-cols-2 gap-4">
                <ActionCard title="View Progress" desc="Check detailed grades" color="border-primary" icon={<BarChart3 />} onClick={() => navigate('/student/progress')} />
                <ActionCard title="Messages" desc="2 unread messages" color="border-secondary" icon={<MessageSquare />} />
                <ActionCard title="Attendance" desc="94% this month" color="border-orange-400" icon={<Calendar />} />
                <ActionCard title="Notifications" desc="5 new alerts" color="border-purple-400" icon={<Bell />} />
              </div>
            </div>

            {/* Recent Activity */}
            <Card className="space-y-6">
              <h2 className="text-xl font-bold">Recent Activity</h2>
              <div className="space-y-4">
                {recentActivity.map((activity, i) => (
                  <div key={i} className="flex items-center justify-between p-4 rounded-xl bg-gray-50 hover:bg-accent transition-colors">
                    <div className="flex items-center gap-4">
                      <div className="w-10 h-10 bg-white rounded-lg flex items-center justify-center shadow-sm">
                        <ClipboardList className="text-gray-400 w-5 h-5" />
                      </div>
                      <div>
                        <p className="font-semibold text-gray-900">{activity.title}</p>
                        <p className="text-xs text-gray-500">{activity.time}</p>
                      </div>
                    </div>
                    <span className={`text-sm font-bold px-3 py-1 rounded-full ${activity.status.includes('/') ? 'bg-green-100 text-green-700' : 'bg-blue-100 text-blue-700'}`}>
                      {activity.status}
                    </span>
                  </div>
                ))}
              </div>
              <Button variant="ghost" className="w-full">View All Activity</Button>
            </Card>
          </div>
        </div>
      </main>
    </div>
  );
}

function NavItem({ icon, label, active, onClick }: { icon: any, label: string, active?: boolean, onClick?: () => void }) {
  return (
    <button 
      onClick={onClick}
      className={`
        w-full flex items-center gap-4 px-4 py-3.5 rounded-xl text-sm font-semibold transition-all
        ${active ? 'bg-primary text-white shadow-lg shadow-primary/20' : 'text-gray-500 hover:bg-accent hover:text-primary'}
      `}
    >
      {React.cloneElement(icon, { size: 20 })}
      {label}
    </button>
  );
}

function ActionCard({ title, desc, color, icon, onClick }: { title: string, desc: string, color: string, icon: any, onClick?: () => void }) {
  return (
    <button 
      onClick={onClick}
      className={`flex flex-col items-start p-5 rounded-2xl bg-white border-b-4 ${color} shadow-soft hover:shadow-lg transition-all text-left active:scale-[0.98] group`}
    >
      <div className="w-10 h-10 bg-accent rounded-xl flex items-center justify-center mb-4 group-hover:bg-primary/10 transition-colors">
        {React.cloneElement(icon, { className: 'text-primary' })}
      </div>
      <h3 className="font-bold text-gray-900 mb-1">{title}</h3>
      <p className="text-xs text-gray-500">{desc}</p>
    </button>
  );
}
