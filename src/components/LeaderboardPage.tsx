import React from 'react';
import { motion } from 'motion/react';
import { ArrowLeft, Trophy, Medal, Crown, Star, TrendingUp } from 'lucide-react';
import { Button } from './ui/button';
import { Avatar, AvatarFallback } from './ui/avatar';
import { Badge } from './ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';

interface LeaderboardPageProps {
  onNavigate: (page: string) => void;
}

const leaderboardData = {
  global: [
    { rank: 1, name: 'Priya Sharma', points: 8500, level: 12, avatar: 'PS', badge: 'Financial Guru' },
    { rank: 2, name: 'Rahul Verma', points: 7800, level: 11, avatar: 'RV', badge: 'Investment Pro' },
    { rank: 3, name: 'Ananya Desai', points: 7200, level: 10, avatar: 'AD', badge: 'Budget Master' },
    { rank: 4, name: 'Vikram Singh', points: 6900, level: 10, avatar: 'VS', badge: 'Quiz Champion' },
    { rank: 5, name: 'Sneha Patel', points: 6500, level: 9, avatar: 'SP', badge: 'Savings Expert' },
    { rank: 6, name: 'Arjun Mehta', points: 6200, level: 9, avatar: 'AM', badge: 'Game Master' },
    { rank: 7, name: 'Kavya Reddy', points: 5800, level: 8, avatar: 'KR', badge: 'Rising Star' },
    { rank: 8, name: 'Rohan Kumar', points: 5500, level: 8, avatar: 'RK', badge: 'Fast Learner' },
    { rank: 9, name: 'Ishita Jain', points: 5200, level: 7, avatar: 'IJ', badge: 'Dedicated' },
    { rank: 10, name: 'Aditya Nair', points: 5000, level: 7, avatar: 'AN', badge: 'Achiever' },
  ],
  friends: [
    { rank: 1, name: 'You', points: 2450, level: 5, avatar: 'YO', badge: 'Budget Master' },
    { rank: 2, name: 'Sakshi Gupta', points: 2200, level: 5, avatar: 'SG', badge: 'Learning Ninja' },
    { rank: 3, name: 'Karthik Rao', points: 1800, level: 4, avatar: 'KR', badge: 'Rising Star' },
  ],
  employees: [
    { rank: 1, name: 'Rajesh Kumar', points: 9200, level: 14, avatar: 'RK', badge: 'ICICI Champion' },
    { rank: 2, name: 'Meera Iyer', points: 8800, level: 13, avatar: 'MI', badge: 'Team Leader' },
    { rank: 3, name: 'Sanjay Dubey', points: 8400, level: 12, avatar: 'SD', badge: 'Top Performer' },
    { rank: 4, name: 'Pooja Malhotra', points: 8100, level: 12, avatar: 'PM', badge: 'Excellence' },
    { rank: 5, name: 'Amit Agarwal', points: 7700, level: 11, avatar: 'AA', badge: 'Innovator' },
  ],
};

export function LeaderboardPage({ onNavigate }: LeaderboardPageProps) {
  const [activeTab, setActiveTab] = React.useState('global');

  const getRankIcon = (rank: number) => {
    if (rank === 1) return <Crown className="text-yellow-500" size={32} />;
    if (rank === 2) return <Medal className="text-gray-400" size={28} />;
    if (rank === 3) return <Medal className="text-orange-600" size={28} />;
    return <span className="text-2xl text-gray-500">#{rank}</span>;
  };

  const getRankColor = (rank: number) => {
    if (rank === 1) return 'from-yellow-400 to-yellow-600';
    if (rank === 2) return 'from-gray-300 to-gray-500';
    if (rank === 3) return 'from-orange-400 to-orange-600';
    return 'from-gray-100 to-gray-200';
  };

  const renderLeaderboard = (data: typeof leaderboardData.global) => (
    <div className="space-y-4">
      {data.map((user, index) => (
        <motion.div
          key={user.rank}
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.3, delay: index * 0.05 }}
          className={`${
            user.name === 'You'
              ? 'bg-gradient-to-r from-[#F37021] to-[#7A1E1E] text-white'
              : 'bg-white'
          } rounded-2xl shadow-lg p-5 flex items-center gap-4 hover:shadow-xl transition-shadow`}
        >
          {/* Rank */}
          <div className="w-16 flex justify-center">
            {getRankIcon(user.rank)}
          </div>

          {/* Avatar */}
          <Avatar className={`h-14 w-14 border-2 ${
            user.rank <= 3 ? 'border-yellow-400' : 'border-gray-300'
          }`}>
            <AvatarFallback className={`${
              user.name === 'You'
                ? 'bg-white text-[#F37021]'
                : 'bg-gradient-to-br ' + getRankColor(user.rank) + ' text-white'
            }`}>
              {user.avatar}
            </AvatarFallback>
          </Avatar>

          {/* User Info */}
          <div className="flex-1">
            <div className="flex items-center gap-2 mb-1">
              <h3 className={user.name === 'You' ? 'text-white' : 'text-[#7A1E1E]'}>
                {user.name}
              </h3>
              {user.rank <= 3 && user.name !== 'You' && (
                <Star className="text-yellow-500 fill-yellow-500" size={18} />
              )}
            </div>
            <Badge
              variant="outline"
              className={`${
                user.name === 'You'
                  ? 'border-white text-white'
                  : 'border-[#F37021] text-[#F37021]'
              }`}
            >
              {user.badge}
            </Badge>
          </div>

          {/* Stats */}
          <div className="text-right">
            <div className="flex items-center gap-2 justify-end mb-1">
              <Trophy className={user.name === 'You' ? 'text-yellow-200' : 'text-[#F37021]'} size={20} />
              <p className={`text-2xl ${user.name === 'You' ? 'text-white' : 'text-[#F37021]'}`}>
                {user.points.toLocaleString()}
              </p>
            </div>
            <p className={`text-sm ${user.name === 'You' ? 'text-orange-100' : 'text-gray-600'}`}>
              Level {user.level}
            </p>
          </div>
        </motion.div>
      ))}
    </div>
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-yellow-50 via-orange-50 to-pink-50">
      {/* Header */}
      <div className="bg-gradient-to-r from-yellow-500 via-orange-500 to-pink-500 text-white p-4 shadow-lg">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <Button
            onClick={() => onNavigate('home')}
            variant="ghost"
            className="text-white hover:bg-white/20"
          >
            <ArrowLeft className="mr-2" /> Back to Home
          </Button>
          <h1 className="text-2xl">🏆 Leaderboard</h1>
          <div className="w-24"></div>
        </div>
      </div>

      <div className="max-w-5xl mx-auto p-6">
        {/* Top Banner */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-gradient-to-r from-[#F37021] to-[#7A1E1E] rounded-3xl shadow-2xl p-8 mb-8 text-white text-center"
        >
          <Trophy className="mx-auto mb-4" size={64} />
          <h2 className="text-3xl mb-2">Top Performers</h2>
          <p className="text-orange-100">Compete, learn, and climb to the top!</p>
        </motion.div>

        {/* Tabs */}
        <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
          <TabsList className="grid w-full grid-cols-3 mb-8 bg-white rounded-2xl p-2 shadow-lg h-auto">
            <TabsTrigger
              value="global"
              className="rounded-xl py-3 data-[state=active]:bg-gradient-to-r data-[state=active]:from-[#F37021] data-[state=active]:to-[#7A1E1E] data-[state=active]:text-white"
            >
              <TrendingUp className="mr-2" size={18} />
              Global Rank
            </TabsTrigger>
            <TabsTrigger
              value="friends"
              className="rounded-xl py-3 data-[state=active]:bg-gradient-to-r data-[state=active]:from-[#F37021] data-[state=active]:to-[#7A1E1E] data-[state=active]:text-white"
            >
              <Star className="mr-2" size={18} />
              Friends
            </TabsTrigger>
            <TabsTrigger
              value="employees"
              className="rounded-xl py-3 data-[state=active]:bg-gradient-to-r data-[state=active]:from-[#F37021] data-[state=active]:to-[#7A1E1E] data-[state=active]:text-white"
            >
              <Trophy className="mr-2" size={18} />
              ICICI Employees
            </TabsTrigger>
          </TabsList>

          <TabsContent value="global">
            {renderLeaderboard(leaderboardData.global)}
          </TabsContent>

          <TabsContent value="friends">
            {renderLeaderboard(leaderboardData.friends)}
          </TabsContent>

          <TabsContent value="employees">
            {renderLeaderboard(leaderboardData.employees)}
          </TabsContent>
        </Tabs>

        {/* Your Stats */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="bg-white rounded-3xl shadow-xl p-8 mt-8"
        >
          <h3 className="text-xl text-[#7A1E1E] mb-4">📈 Your Progress</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-gradient-to-br from-orange-100 to-orange-200 rounded-2xl p-6 text-center">
              <Trophy className="mx-auto text-[#F37021] mb-2" size={32} />
              <p className="text-3xl text-[#7A1E1E] mb-1">2,450</p>
              <p className="text-gray-600">Total Points</p>
            </div>
            <div className="bg-gradient-to-br from-purple-100 to-purple-200 rounded-2xl p-6 text-center">
              <Medal className="mx-auto text-purple-600 mb-2" size={32} />
              <p className="text-3xl text-purple-800 mb-1">#1</p>
              <p className="text-gray-600">Among Friends</p>
            </div>
            <div className="bg-gradient-to-br from-green-100 to-green-200 rounded-2xl p-6 text-center">
              <Star className="mx-auto text-green-600 mb-2" size={32} />
              <p className="text-3xl text-green-800 mb-1">Level 5</p>
              <p className="text-gray-600">Current Level</p>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
