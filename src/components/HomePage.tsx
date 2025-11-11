import React from 'react';
import { motion } from 'motion/react';
import { Gamepad2, Brain, Trophy, User, Coins, Award, TrendingUp, Sparkles, BookOpen, ShoppingBag } from 'lucide-react';
import { Avatar, AvatarFallback } from './ui/avatar';
import { Progress } from './ui/progress';

interface HomePageProps {
  onNavigate: (page: string) => void;
  userName?: string;
}

export function HomePage({ onNavigate, userName = 'Learner' }: HomePageProps) {
  const [coins, setCoins] = React.useState(0);

  React.useEffect(() => {
    const interval = setInterval(() => {
      setCoins((prev) => (prev < 2450 ? prev + 50 : 2450));
    }, 100);
    return () => clearInterval(interval);
  }, []);

  const navigationCards = [
    {
      icon: BookOpen,
      title: 'Learning Modules',
      description: 'Explore banking topics with AI',
      color: 'from-pink-400 to-purple-600',
      page: 'learning',
    },
    {
      icon: Gamepad2,
      title: 'Play Game',
      description: 'Run through financial challenges',
      color: 'from-orange-400 to-orange-600',
      page: 'game',
    },
    {
      icon: Brain,
      title: 'Take Quiz',
      description: 'Test your knowledge',
      color: 'from-purple-400 to-purple-600',
      page: 'quiz',
    },
    {
      icon: ShoppingBag,
      title: 'Reward Shop',
      description: 'Spend your coins wisely',
      color: 'from-green-400 to-emerald-600',
      page: 'shop',
    },
    {
      icon: Trophy,
      title: 'Leaderboard',
      description: 'Check your ranking',
      color: 'from-yellow-400 to-yellow-600',
      page: 'leaderboard',
    },
    {
      icon: User,
      title: 'Profile',
      description: 'View your progress',
      color: 'from-blue-400 to-blue-600',
      page: 'profile',
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 via-white to-pink-50">
      {/* Header */}
      <div className="bg-gradient-to-r from-[#F37021] to-[#7A1E1E] text-white p-6 shadow-lg">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Avatar className="h-14 w-14 border-2 border-white">
              <AvatarFallback className="bg-white text-[#F37021]">
                {userName.charAt(0)}
              </AvatarFallback>
            </Avatar>
            <div>
              <h2 className="text-2xl">Welcome back, {userName}! 👋</h2>
              <p className="text-orange-100 text-sm">Ready to level up your financial skills?</p>
            </div>
          </div>
          <div className="hidden md:block text-3xl">ICICI Bank</div>
        </div>
      </div>

      {/* Animated Coins Background */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {[...Array(8)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute"
            initial={{ y: -100, x: Math.random() * window.innerWidth }}
            animate={{ y: window.innerHeight + 100 }}
            transition={{
              duration: Math.random() * 3 + 4,
              repeat: Infinity,
              delay: Math.random() * 2,
            }}
          >
            <Coins className="text-yellow-300 opacity-20" size={32} />
          </motion.div>
        ))}
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto p-6 relative z-10">
        {/* Progress Tracker */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="bg-white rounded-3xl shadow-xl p-6 mb-8 border-t-4 border-[#F37021]"
        >
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Total Points */}
            <div className="flex items-center gap-4">
              <div className="bg-gradient-to-br from-yellow-400 to-orange-500 p-4 rounded-2xl shadow-lg">
                <Coins className="text-white" size={32} />
              </div>
              <div>
                <p className="text-gray-600 text-sm">Total Points</p>
                <motion.p
                  className="text-3xl text-[#F37021]"
                  key={coins}
                >
                  {coins.toLocaleString()}
                </motion.p>
              </div>
            </div>

            {/* Badges Earned */}
            <div className="flex items-center gap-4">
              <div className="bg-gradient-to-br from-purple-400 to-pink-500 p-4 rounded-2xl shadow-lg">
                <Award className="text-white" size={32} />
              </div>
              <div>
                <p className="text-gray-600 text-sm">Badges Earned</p>
                <p className="text-3xl text-[#7A1E1E]">12</p>
              </div>
            </div>

            {/* Level Progress */}
            <div className="flex items-center gap-4">
              <div className="bg-gradient-to-br from-green-400 to-teal-500 p-4 rounded-2xl shadow-lg">
                <TrendingUp className="text-white" size={32} />
              </div>
              <div className="flex-1">
                <div className="flex justify-between items-center mb-2">
                  <p className="text-gray-600 text-sm">Level 5</p>
                  <p className="text-sm text-gray-500">68%</p>
                </div>
                <Progress value={68} className="h-3 bg-gray-200" />
              </div>
            </div>
          </div>
        </motion.div>

        {/* Navigation Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {navigationCards.map((card, index) => (
            <motion.div
              key={card.title}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ scale: 1.02, y: -5 }}
              onClick={() => onNavigate(card.page)}
              className="cursor-pointer"
            >
              <div className={`bg-gradient-to-br ${card.color} rounded-3xl shadow-xl p-8 text-white relative overflow-hidden`}>
                {/* Background Pattern */}
                <div className="absolute top-0 right-0 opacity-20">
                  <card.icon size={120} />
                </div>

                {/* Content */}
                <div className="relative z-10">
                  <div className="bg-white/20 backdrop-blur-sm w-16 h-16 rounded-2xl flex items-center justify-center mb-4">
                    <card.icon size={32} />
                  </div>
                  <h3 className="text-2xl mb-2">{card.title}</h3>
                  <p className="text-white/90">{card.description}</p>
                </div>

                {/* Sparkle Effect */}
                <motion.div
                  className="absolute bottom-4 right-4"
                  animate={{ rotate: 360 }}
                  transition={{ duration: 4, repeat: Infinity, ease: 'linear' }}
                >
                  <Sparkles size={24} className="opacity-50" />
                </motion.div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Today's Challenge Banner */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, delay: 0.6 }}
          className="mt-8 bg-gradient-to-r from-[#7A1E1E] to-[#F37021] rounded-3xl shadow-xl p-6 text-white"
        >
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-2xl mb-2">🎯 Today's Challenge</h3>
              <p className="text-orange-100">Complete 3 quizzes to unlock the "Finance Master" badge!</p>
            </div>
            <button
              onClick={() => onNavigate('quiz')}
              className="bg-white text-[#F37021] px-6 py-3 rounded-xl hover:bg-orange-50 transition-colors"
            >
              Start Now
            </button>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
