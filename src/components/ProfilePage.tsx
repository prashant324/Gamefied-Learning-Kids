import React from 'react';
import { motion } from 'motion/react';
import { ArrowLeft, Edit2, Coins, Award, Trophy, Target, Flame, Calendar, LogOut } from 'lucide-react';
import { Button } from './ui/button';
import { Avatar, AvatarFallback } from './ui/avatar';
import { Badge } from './ui/badge';
import { Progress } from './ui/progress';

interface ProfilePageProps {
  onNavigate: (page: string) => void;
  userName?: string;
}

const badges = [
  { name: 'Budget Master', icon: '💰', earned: true, date: 'Oct 15, 2024' },
  { name: 'Quiz Champion', icon: '🧠', earned: true, date: 'Oct 20, 2024' },
  { name: 'Investment Pro', icon: '📈', earned: true, date: 'Oct 25, 2024' },
  { name: 'Savings Expert', icon: '🏦', earned: true, date: 'Oct 28, 2024' },
  { name: 'Game Master', icon: '🎮', earned: true, date: 'Nov 1, 2024' },
  { name: 'Financial Guru', icon: '⭐', earned: false, date: 'Locked' },
  { name: 'Top Performer', icon: '🏆', earned: false, date: 'Locked' },
  { name: 'Streak Legend', icon: '🔥', earned: false, date: 'Locked' },
];

const learningHistory = [
  { module: 'Personal Finance Basics', completed: true, score: 95, date: 'Nov 2, 2024' },
  { module: 'Investment Fundamentals', completed: true, score: 88, date: 'Oct 30, 2024' },
  { module: 'Credit Score Management', completed: true, score: 92, date: 'Oct 28, 2024' },
  { module: 'Tax Planning 101', completed: false, score: 0, date: 'In Progress' },
];

export function ProfilePage({ onNavigate, userName = 'Learner' }: ProfilePageProps) {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50">
      {/* Header */}
      <div className="bg-gradient-to-r from-blue-600 to-purple-600 text-white p-4 shadow-lg">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <Button
            onClick={() => onNavigate('home')}
            variant="ghost"
            className="text-white hover:bg-white/20"
          >
            <ArrowLeft className="mr-2" /> Back to Home
          </Button>
          <h1 className="text-2xl">👤 Profile</h1>
          <div className="w-24"></div>
        </div>
      </div>

      <div className="max-w-6xl mx-auto p-6">
        {/* Profile Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white rounded-3xl shadow-2xl p-8 mb-8"
        >
          <div className="flex flex-col md:flex-row items-center gap-8">
            {/* Avatar Section */}
            <div className="relative">
              <Avatar className="h-32 w-32 border-4 border-[#F37021]">
                <AvatarFallback className="text-4xl bg-gradient-to-br from-[#F37021] to-[#7A1E1E] text-white">
                  {userName.charAt(0)}
                </AvatarFallback>
              </Avatar>
              <button className="absolute bottom-0 right-0 bg-[#F37021] text-white p-2 rounded-full shadow-lg hover:bg-[#d95f1a] transition-colors">
                <Edit2 size={18} />
              </button>
            </div>

            {/* User Info */}
            <div className="flex-1 text-center md:text-left">
              <h2 className="text-3xl text-[#7A1E1E] mb-2">{userName}</h2>
              <p className="text-gray-600 mb-4">Financial Learning Enthusiast</p>
              <div className="flex flex-wrap gap-2 justify-center md:justify-start">
                <Badge className="bg-[#F37021] text-white px-3 py-1">Level 5</Badge>
                <Badge className="bg-purple-600 text-white px-3 py-1">12 Badges</Badge>
                <Badge className="bg-green-600 text-white px-3 py-1">5 Day Streak</Badge>
              </div>
            </div>

            {/* Quick Stats */}
            <div className="grid grid-cols-3 gap-4">
              <div className="bg-orange-50 rounded-xl p-4 text-center">
                <Coins className="mx-auto text-[#F37021] mb-2" size={28} />
                <p className="text-2xl text-[#F37021]">2,450</p>
                <p className="text-xs text-gray-600">Coins</p>
              </div>
              <div className="bg-purple-50 rounded-xl p-4 text-center">
                <Trophy className="mx-auto text-purple-600 mb-2" size={28} />
                <p className="text-2xl text-purple-800">15</p>
                <p className="text-xs text-gray-600">Quizzes</p>
              </div>
              <div className="bg-green-50 rounded-xl p-4 text-center">
                <Target className="mx-auto text-green-600 mb-2" size={28} />
                <p className="text-2xl text-green-800">92%</p>
                <p className="text-xs text-gray-600">Accuracy</p>
              </div>
            </div>
          </div>

          {/* Level Progress */}
          <div className="mt-8 bg-gradient-to-r from-orange-50 to-purple-50 rounded-2xl p-6">
            <div className="flex justify-between items-center mb-3">
              <div>
                <h3 className="text-[#7A1E1E]">Level 5 Progress</h3>
                <p className="text-sm text-gray-600">1,550 XP to Level 6</p>
              </div>
              <span className="text-2xl text-[#F37021]">68%</span>
            </div>
            <Progress value={68} className="h-4 bg-white" />
          </div>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8">
          {/* Badges & Achievements */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
            className="bg-white rounded-3xl shadow-xl p-8"
          >
            <div className="flex items-center gap-3 mb-6">
              <Award className="text-[#F37021]" size={28} />
              <h3 className="text-2xl text-[#7A1E1E]">Achievements</h3>
            </div>

            <div className="grid grid-cols-2 gap-4">
              {badges.map((badge, index) => (
                <motion.div
                  key={badge.name}
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.3 + index * 0.05 }}
                  className={`${
                    badge.earned
                      ? 'bg-gradient-to-br from-yellow-100 to-orange-100 border-yellow-300'
                      : 'bg-gray-50 border-gray-200 opacity-60'
                  } border-2 rounded-2xl p-4 text-center hover:scale-105 transition-transform`}
                >
                  <div className="text-4xl mb-2">{badge.icon}</div>
                  <p className={`text-sm ${badge.earned ? 'text-[#7A1E1E]' : 'text-gray-500'} mb-1`}>
                    {badge.name}
                  </p>
                  <p className="text-xs text-gray-500">{badge.date}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Right Column */}
          <div className="space-y-8">
            {/* Learning History */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2 }}
              className="bg-white rounded-3xl shadow-xl p-8"
            >
              <div className="flex items-center gap-3 mb-6">
                <Calendar className="text-[#F37021]" size={28} />
                <h3 className="text-2xl text-[#7A1E1E]">Learning History</h3>
              </div>

              <div className="space-y-4">
                {learningHistory.map((module, index) => (
                  <motion.div
                    key={module.module}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.4 + index * 0.1 }}
                    className={`${
                      module.completed
                        ? 'bg-green-50 border-green-200'
                        : 'bg-orange-50 border-orange-200'
                    } border-2 rounded-xl p-4`}
                  >
                    <div className="flex items-start justify-between mb-2">
                      <h4 className="text-[#7A1E1E]">{module.module}</h4>
                      {module.completed && (
                        <Badge className="bg-green-600 text-white">
                          {module.score}%
                        </Badge>
                      )}
                    </div>
                    <p className="text-sm text-gray-600">{module.date}</p>
                    {module.completed && (
                      <Progress value={module.score} className="h-2 mt-2 bg-green-200" />
                    )}
                  </motion.div>
                ))}
              </div>
            </motion.div>

            {/* Next Challenge & Streak */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.3 }}
              className="bg-gradient-to-br from-orange-500 to-pink-500 rounded-3xl shadow-xl p-8 text-white"
            >
              <div className="flex items-center gap-3 mb-4">
                <Flame size={32} />
                <div>
                  <h3 className="text-2xl">5 Day Streak! 🔥</h3>
                  <p className="text-orange-100 text-sm">Keep it going!</p>
                </div>
              </div>

              <div className="bg-white/20 backdrop-blur-sm rounded-2xl p-4 mb-4">
                <p className="text-sm text-orange-100 mb-2">Next Challenge</p>
                <p className="text-lg">Complete "Tax Planning 101" module</p>
              </div>

              <Button
                onClick={() => onNavigate('quiz')}
                className="w-full bg-white text-[#F37021] hover:bg-orange-50"
              >
                Start Challenge
              </Button>
            </motion.div>
          </div>
        </div>

        {/* Logout Button */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="mt-8 text-center"
        >
          <Button
            onClick={() => onNavigate('logout')}
            variant="outline"
            className="border-2 border-[#7A1E1E] text-[#7A1E1E] hover:bg-[#7A1E1E] hover:text-white px-8 py-6 rounded-xl"
          >
            <LogOut className="mr-2" /> Logout
          </Button>
        </motion.div>
      </div>
    </div>
  );
}
