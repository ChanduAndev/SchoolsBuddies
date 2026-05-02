import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Card, Button, Input } from '../components/UI';
import { 
  User, Mail, Phone, MapPin, 
  Shield, Bell, Globe, Camera,
  ArrowLeft, Save, LogOut
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export default function Profile() {
  const navigate = useNavigate();
  const [isEditing, setIsEditing] = useState(false);

  return (
    <div className="min-h-screen bg-accent p-4 lg:p-10">
      <div className="max-w-4xl mx-auto space-y-8">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <button 
              onClick={() => navigate(-1)}
              className="p-3 bg-white rounded-2xl shadow-soft hover:bg-primary hover:text-white transition-all text-gray-400 active:scale-95"
            >
              <ArrowLeft size={24} />
            </button>
            <h1 className="text-2xl lg:text-3xl font-bold text-gray-900 tracking-tight">My Profile</h1>
          </div>
          <Button 
            variant={isEditing ? 'primary' : 'outline'} 
            className="rounded-2xl"
            onClick={() => setIsEditing(!isEditing)}
          >
            {isEditing ? <><Save className="mr-2" size={18} /> Save Changes</> : 'Edit Profile'}
          </Button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left Column: Avatar & Basic Info */}
          <div className="space-y-6">
            <Card className="flex flex-col items-center text-center p-8">
              <div className="relative group mb-6">
                <div className="w-32 h-32 rounded-[2.5rem] bg-primary/10 border-4 border-white shadow-xl overflow-hidden">
                  <img 
                    src="https://api.dicebear.com/7.x/avataaars/svg?seed=Alex" 
                    alt="Profile" 
                    className="w-full h-full object-cover"
                  />
                </div>
                <button className="absolute bottom-0 right-0 p-2 bg-primary text-white rounded-xl shadow-lg border-2 border-white hover:scale-110 transition-transform">
                  <Camera size={16} />
                </button>
              </div>
              <h2 className="text-2xl font-bold text-gray-900">Alex Johnson</h2>
              <p className="text-gray-500 font-medium mb-4">Grade 10-A • Student</p>
              <div className="flex gap-2 w-full">
                <div className="flex-1 p-3 bg-accent rounded-xl">
                  <p className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-1">GPA</p>
                  <p className="text-lg font-bold text-primary">3.8</p>
                </div>
                <div className="flex-1 p-3 bg-accent rounded-xl">
                  <p className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-1">Rank</p>
                  <p className="text-lg font-bold text-secondary">#4</p>
                </div>
              </div>
            </Card>

            <Card className="space-y-4">
              <h3 className="font-bold text-gray-900 flex items-center gap-2">
                <Shield className="text-primary" size={18} /> Quick Security
              </h3>
              <div className="space-y-2">
                <Button variant="ghost" className="w-full justify-start text-sm text-gray-600 hover:text-primary">
                  Change Password
                </Button>
                <Button variant="ghost" className="w-full justify-start text-sm text-gray-600 hover:text-primary">
                  Two-Factor Auth
                </Button>
                <Button variant="ghost" className="w-full justify-start text-sm text-red-500 hover:bg-red-50 hover:text-red-600" onClick={() => navigate('/')}>
                  <LogOut className="mr-2" size={16} /> Log Out
                </Button>
              </div>
            </Card>
          </div>

          {/* Right Column: Detailed Info & Settings */}
          <div className="lg:col-span-2 space-y-8">
            <Card className="space-y-6">
              <h3 className="text-xl font-bold text-gray-900">Personal Information</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <Input 
                  label="Full Name" 
                  defaultValue="Alex Johnson" 
                  disabled={!isEditing}
                  icon={<User className="text-gray-400" />}
                />
                <Input 
                  label="Email Address" 
                  defaultValue="alex.j@springfield.edu" 
                  disabled={!isEditing}
                  icon={<Mail className="text-gray-400" />}
                />
                <Input 
                  label="Phone Number" 
                  defaultValue="+1 (555) 000-0000" 
                  disabled={!isEditing}
                  icon={<Phone className="text-gray-400" />}
                />
                <Input 
                  label="Location" 
                  defaultValue="Springfield, IL" 
                  disabled={!isEditing}
                  icon={<MapPin className="text-gray-400" />}
                />
              </div>
            </Card>

            <Card className="space-y-6">
              <h3 className="text-xl font-bold text-gray-900">System Preferences</h3>
              <div className="space-y-4">
                <PreferenceToggle 
                  icon={<Bell className="text-primary" />} 
                  title="Push Notifications" 
                  desc="Receive alerts for grades and attendance."
                  defaultChecked={true}
                />
                <PreferenceToggle 
                  icon={<Mail className="text-secondary" />} 
                  title="Email Updates" 
                  desc="Weekly summaries sent to your inbox."
                  defaultChecked={false}
                />
                <PreferenceToggle 
                  icon={<Globe className="text-orange-500" />} 
                  title="Public Profile" 
                  desc="Allow other students to see your achievements."
                  defaultChecked={true}
                />
              </div>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}

function PreferenceToggle({ icon, title, desc, defaultChecked }: { icon: any, title: string, desc: string, defaultChecked: boolean }) {
  const [enabled, setEnabled] = useState(defaultChecked);
  
  return (
    <div className="flex items-center justify-between p-4 bg-accent/50 rounded-2xl hover:bg-accent transition-colors">
      <div className="flex items-center gap-4">
        <div className="w-10 h-10 bg-white rounded-xl flex items-center justify-center shadow-sm">
          {icon}
        </div>
        <div>
          <p className="font-bold text-gray-900 text-sm">{title}</p>
          <p className="text-xs text-gray-500">{desc}</p>
        </div>
      </div>
      <button 
        onClick={() => setEnabled(!enabled)}
        className={`w-12 h-6 rounded-full transition-colors relative flex items-center px-1 ${enabled ? 'bg-primary' : 'bg-gray-300'}`}
      >
        <motion.div 
          animate={{ x: enabled ? 24 : 0 }}
          className="w-4 h-4 bg-white rounded-full shadow-sm"
        />
      </button>
    </div>
  );
}
