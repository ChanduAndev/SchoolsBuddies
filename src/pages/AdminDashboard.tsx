import React, { useState } from 'react';
import { Card, Button, Input } from '../components/UI';
import { 
  Users, TrendingUp, AlertCircle, Search, 
  Filter, MoreVertical, Edit2, Trash2, 
  Menu, X, LayoutDashboard, FileText, Settings, LogOut,
  MessageSquare, User
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const stats = [
  { label: 'Total Students', value: '1,248', delta: '+12%', icon: <Users />, color: 'text-primary bg-primary/10' },
  { label: 'Avg Performance', value: '82%', delta: '+5%', icon: <TrendingUp />, color: 'text-secondary bg-secondary/10' },
  { label: 'Alerts', value: '6', delta: 'Requires action', icon: <AlertCircle />, color: 'text-orange-500 bg-orange-50' },
];

const students = [
  { id: '1', name: 'Alex Johnson', class: 'Grade 10-A', performance: '92%', status: 'Active' },
  { id: '2', name: 'Sarah Williams', class: 'Grade 11-B', performance: '85%', status: 'Active' },
  { id: '3', name: 'Michael Chen', class: 'Grade 10-C', performance: '78%', status: 'Review' },
  { id: '4', name: 'Emily Davis', class: 'Grade 12-A', performance: '95%', status: 'Active' },
  { id: '5', name: 'Tom Wilson', class: 'Grade 9-B', performance: '62%', status: 'Warning' },
];

export default function AdminDashboard() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-accent flex">
      {/* Sidebar */}
      <aside className={`
        fixed inset-y-0 left-0 z-50 w-72 bg-white border-r border-gray-100 flex flex-col transition-transform duration-300
        ${isSidebarOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}
      `}>
        <div className="p-8 pb-12 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center font-bold text-white">SB</div>
            <span className="text-xl font-bold font-heading text-primary leading-none">Admin Panel</span>
          </div>
          <button onClick={() => setIsSidebarOpen(false)} className="lg:hidden text-gray-500 hover:text-gray-900">
            <X className="w-6 h-6" />
          </button>
        </div>

        <nav className="flex-1 px-4 space-y-2">
          <NavItem icon={<LayoutDashboard />} label="Dashboard" onClick={() => navigate('/admin/dashboard')} active />
          <NavItem icon={<Users />} label="Manage Students" />
          <NavItem icon={<MessageSquare />} label="Messages" onClick={() => navigate('/messages')} />
          <NavItem icon={<FileText />} label="Reports" />
          <NavItem icon={<User />} label="Profile" onClick={() => navigate('/profile')} />
          <NavItem icon={<Settings />} label="Settings" />
        </nav>

        <div className="p-4 border-t border-gray-50">
          <Button variant="ghost" className="w-full justify-start text-gray-400" onClick={() => navigate('/')}>
            <LogOut className="mr-2" size={20} /> Log Out
          </Button>
        </div>
      </aside>

      <main className="flex-1 lg:ml-72 min-h-screen flex flex-col">
        <header className="h-20 bg-white/80 backdrop-blur border-b border-gray-100 flex items-center justify-between px-6 lg:px-10 sticky top-0 z-40">
          <div className="flex items-center gap-4">
            <button onClick={() => setIsSidebarOpen(true)} className="lg:hidden p-2 text-gray-400 hover:text-primary">
              <Menu className="w-6 h-6" />
            </button>
            <h1 className="text-xl lg:text-2xl font-bold text-gray-900">School Overview</h1>
          </div>
          <div className="flex items-center gap-4">
            <div className="hidden sm:flex items-center gap-2 text-sm text-gray-500 font-medium">
              May 2, 2026
            </div>
            <div className="w-10 h-10 rounded-xl bg-primary text-white flex items-center justify-center font-bold shadow-md">
              AD
            </div>
          </div>
        </header>

        <div className="p-6 lg:p-10 space-y-8 max-w-7xl mx-auto w-full">
          {/* Stats */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {stats.map((stat, i) => (
              <Card key={i} className="space-y-4">
                <div className="flex justify-between items-start">
                  <div className={`p-3 rounded-xl ${stat.color}`}>
                    {React.cloneElement(stat.icon as React.ReactElement, { size: 24 })}
                  </div>
                  <span className={`text-xs font-bold px-2 py-1 rounded-lg ${stat.delta.startsWith('+') ? 'bg-green-100 text-green-700' : 'bg-orange-100 text-orange-700'}`}>
                    {stat.delta}
                  </span>
                </div>
                <div>
                  <p className="text-3xl font-bold text-gray-900">{stat.value}</p>
                  <p className="text-sm font-medium text-gray-500">{stat.label}</p>
                </div>
              </Card>
            ))}
          </div>

          {/* Student Management Section */}
          <Card className="overflow-hidden" padding="none">
            <div className="p-6 border-b border-gray-100 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
              <div>
                <h2 className="text-xl font-bold text-gray-900">Student Directory</h2>
                <p className="text-sm text-gray-500">Manage and monitor all student performance records.</p>
              </div>
              <div className="flex items-center gap-3 w-full sm:w-auto">
                <div className="relative flex-1 sm:w-64">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 w-4 h-4" />
                  <input 
                    type="text" 
                    placeholder="Search students..." 
                    className="w-full pl-10 pr-4 py-2 bg-gray-100 border-none rounded-xl text-sm focus:ring-2 focus:ring-primary/20 transition-all outline-none"
                  />
                </div>
                <Button size="sm" className="rounded-xl"><Filter className="w-4 h-4" /></Button>
              </div>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-gray-50/50 text-gray-400 text-[10px] uppercase tracking-wider">
                    <th className="px-6 py-4 font-bold">Student Name</th>
                    <th className="px-6 py-4 font-bold">Class</th>
                    <th className="px-6 py-4 font-bold">Performance</th>
                    <th className="px-6 py-4 font-bold">Status</th>
                    <th className="px-6 py-4 font-bold text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-50">
                  {students.map((student) => (
                    <tr 
                      key={student.id} 
                      onClick={() => navigate(`/admin/student/${student.id}`)}
                      className="hover:bg-accent/30 transition-colors group cursor-pointer"
                    >
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-3">
                          <div className="w-8 h-8 rounded-full bg-accent border border-gray-200 flex items-center justify-center text-[10px] font-bold text-gray-600">
                             {student.name.split(' ').map(n => n[0]).join('')}
                          </div>
                          <span className="font-semibold text-gray-800">{student.name}</span>
                        </div>
                      </td>
                      <td className="px-6 py-4 text-sm text-gray-500 font-medium">{student.class}</td>
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-3">
                          <div className="flex-1 h-2 bg-gray-100 rounded-full max-w-[100px] overflow-hidden">
                            <div className="h-full bg-primary" style={{ width: student.performance }} />
                          </div>
                          <span className="text-sm font-bold text-gray-900">{student.performance}</span>
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <span className={`text-[10px] uppercase tracking-widest font-bold px-3 py-1 rounded-full ${
                          student.status === 'Active' ? 'bg-green-100 text-green-700' : 
                          student.status === 'Review' ? 'bg-blue-100 text-blue-700' : 'bg-red-100 text-red-700'
                        }`}>
                          {student.status}
                        </span>
                      </td>
                      <td className="px-6 py-4 text-right">
                        <div className="flex items-center justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                          <button className="p-2 text-gray-400 hover:text-primary"><Edit2 size={16} /></button>
                          <button className="p-2 text-gray-400 hover:text-red-500"><Trash2 size={16} /></button>
                          <button className="p-2 text-gray-400 hover:text-gray-900"><MoreVertical size={16} /></button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            
            <div className="p-6 border-t border-gray-50 flex items-center justify-between text-sm text-gray-500">
              Showing 5 of 1,248 students
              <div className="flex gap-2">
                <Button variant="outline" size="sm" className="rounded-xl px-4 py-2 border-gray-200 text-gray-600 hover:bg-gray-50">Previous</Button>
                <Button variant="outline" size="sm" className="rounded-xl px-4 py-2 border-gray-200 text-gray-600 hover:bg-gray-50">Next</Button>
              </div>
            </div>
          </Card>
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
