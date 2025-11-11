import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowLeft, ShoppingBag, Coins, Star, Trophy, Crown, Sparkles, Lock, Check, Gift, Zap, Award, Shield } from 'lucide-react';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';

interface RewardShopPageProps {
  onNavigate: (page: string) => void;
  userCoins: number;
  onPurchase: (cost: number) => void;
}

interface RewardItem {
  id: string;
  name: string;
  description: string;
  cost: number;
  category: 'badges' | 'avatars' | 'themes' | 'boosters';
  icon: string;
  rarity: 'common' | 'rare' | 'epic' | 'legendary';
  color: string;
}

const rewards: RewardItem[] = [
  // Badges
  { id: 'badge-1', name: 'Savings Champion', description: 'Show your commitment to saving', cost: 500, category: 'badges', icon: '🏆', rarity: 'common', color: 'from-yellow-400 to-yellow-600' },
  { id: 'badge-2', name: 'Investment Guru', description: 'Master of wise investments', cost: 1000, category: 'badges', icon: '📈', rarity: 'rare', color: 'from-green-400 to-green-600' },
  { id: 'badge-3', name: 'Budget Master', description: 'Perfect budgeting skills', cost: 800, category: 'badges', icon: '💼', rarity: 'rare', color: 'from-blue-400 to-blue-600' },
  { id: 'badge-4', name: 'Credit Score Hero', description: 'Excellence in credit management', cost: 1500, category: 'badges', icon: '⭐', rarity: 'epic', color: 'from-purple-400 to-purple-600' },
  { id: 'badge-5', name: 'Banking Legend', description: 'Ultimate financial wisdom', cost: 3000, category: 'badges', icon: '👑', rarity: 'legendary', color: 'from-orange-500 to-red-600' },
  { id: 'badge-6', name: 'Quiz Wizard', description: 'Quiz completion expert', cost: 600, category: 'badges', icon: '🧙', rarity: 'common', color: 'from-pink-400 to-pink-600' },

  // Avatars
  { id: 'avatar-1', name: 'Piggy Bank', description: 'Cute savings companion', cost: 700, category: 'avatars', icon: '🐷', rarity: 'common', color: 'from-pink-300 to-pink-500' },
  { id: 'avatar-2', name: 'Money Bag', description: 'Show off your wealth', cost: 900, category: 'avatars', icon: '💰', rarity: 'rare', color: 'from-green-300 to-green-500' },
  { id: 'avatar-3', name: 'Bank Manager', description: 'Professional look', cost: 1200, category: 'avatars', icon: '👔', rarity: 'rare', color: 'from-blue-300 to-blue-500' },
  { id: 'avatar-4', name: 'Golden Crown', description: 'Royal financial status', cost: 2000, category: 'avatars', icon: '👑', rarity: 'epic', color: 'from-yellow-400 to-orange-500' },
  { id: 'avatar-5', name: 'Diamond', description: 'Precious and rare', cost: 2500, category: 'avatars', icon: '💎', rarity: 'epic', color: 'from-cyan-400 to-blue-600' },
  { id: 'avatar-6', name: 'Rocket', description: 'To the moon!', cost: 3500, category: 'avatars', icon: '🚀', rarity: 'legendary', color: 'from-red-500 to-purple-600' },

  // Themes
  { id: 'theme-1', name: 'Golden Wealth', description: 'Luxurious gold theme', cost: 1500, category: 'themes', icon: '🌟', rarity: 'rare', color: 'from-yellow-500 to-orange-600' },
  { id: 'theme-2', name: 'Ocean Savings', description: 'Calm blue ocean theme', cost: 1200, category: 'themes', icon: '🌊', rarity: 'rare', color: 'from-blue-400 to-cyan-500' },
  { id: 'theme-3', name: 'Forest Growth', description: 'Natural green growth', cost: 1300, category: 'themes', icon: '🌲', rarity: 'rare', color: 'from-green-400 to-emerald-600' },
  { id: 'theme-4', name: 'Royal Purple', description: 'Premium royal experience', cost: 2200, category: 'themes', icon: '💜', rarity: 'epic', color: 'from-purple-500 to-pink-600' },
  { id: 'theme-5', name: 'Midnight Elite', description: 'Sleek dark mode', cost: 2800, category: 'themes', icon: '🌙', rarity: 'epic', color: 'from-gray-700 to-gray-900' },
  { id: 'theme-6', name: 'Rainbow Wealth', description: 'Vibrant multi-color', cost: 4000, category: 'themes', icon: '🌈', rarity: 'legendary', color: 'from-red-500 via-yellow-500 to-purple-500' },

  // Boosters
  { id: 'booster-1', name: '2x Coins (1 Game)', description: 'Double coins for next game', cost: 300, category: 'boosters', icon: '⚡', rarity: 'common', color: 'from-yellow-300 to-yellow-500' },
  { id: 'booster-2', name: 'Extra Life Pack', description: '3 extra lives bundle', cost: 500, category: 'boosters', icon: '❤️', rarity: 'common', color: 'from-red-400 to-red-600' },
  { id: 'booster-3', name: 'Time Freeze (30s)', description: 'Freeze timer for 30 seconds', cost: 600, category: 'boosters', icon: '⏰', rarity: 'rare', color: 'from-blue-400 to-blue-600' },
  { id: 'booster-4', name: '3x Coins (1 Game)', description: 'Triple coins for next game', cost: 800, category: 'boosters', icon: '💫', rarity: 'rare', color: 'from-purple-400 to-purple-600' },
  { id: 'booster-5', name: 'Lucky Charm', description: 'Increase rare item drops', cost: 1000, category: 'boosters', icon: '🍀', rarity: 'epic', color: 'from-green-400 to-green-600' },
  { id: 'booster-6', name: 'Mega Booster Pack', description: 'All boosters combined', cost: 2500, category: 'boosters', icon: '🎁', rarity: 'legendary', color: 'from-orange-400 to-red-600' },
];

export function RewardShopPage({ onNavigate, userCoins, onPurchase }: RewardShopPageProps) {
  const [purchasedItems, setPurchasedItems] = React.useState<string[]>([]);
  const [selectedCategory, setSelectedCategory] = React.useState<string>('badges');
  const [showPurchaseModal, setShowPurchaseModal] = React.useState(false);
  const [selectedItem, setSelectedItem] = React.useState<RewardItem | null>(null);
  const [showSuccessAnimation, setShowSuccessAnimation] = React.useState(false);

  React.useEffect(() => {
    const saved = localStorage.getItem('purchasedRewards');
    if (saved) {
      setPurchasedItems(JSON.parse(saved));
    }
  }, []);

  const handlePurchaseClick = (item: RewardItem) => {
    if (userCoins >= item.cost && !purchasedItems.includes(item.id)) {
      setSelectedItem(item);
      setShowPurchaseModal(true);
    }
  };

  const confirmPurchase = () => {
    if (selectedItem) {
      const newPurchasedItems = [...purchasedItems, selectedItem.id];
      setPurchasedItems(newPurchasedItems);
      localStorage.setItem('purchasedRewards', JSON.stringify(newPurchasedItems));
      onPurchase(selectedItem.cost);
      setShowPurchaseModal(false);
      setShowSuccessAnimation(true);
      
      setTimeout(() => {
        setShowSuccessAnimation(false);
        setSelectedItem(null);
      }, 2000);
    }
  };

  const getRarityColor = (rarity: string) => {
    switch (rarity) {
      case 'common': return 'border-gray-400 text-gray-600';
      case 'rare': return 'border-blue-500 text-blue-600';
      case 'epic': return 'border-purple-500 text-purple-600';
      case 'legendary': return 'border-orange-500 text-orange-600';
      default: return 'border-gray-400 text-gray-600';
    }
  };

  const getRarityBadgeColor = (rarity: string) => {
    switch (rarity) {
      case 'common': return 'bg-gray-100 text-gray-700 border-gray-300';
      case 'rare': return 'bg-blue-100 text-blue-700 border-blue-300';
      case 'epic': return 'bg-purple-100 text-purple-700 border-purple-300';
      case 'legendary': return 'bg-gradient-to-r from-orange-400 to-red-500 text-white border-orange-300';
      default: return 'bg-gray-100 text-gray-700';
    }
  };

  const categoryIcons = {
    badges: Trophy,
    avatars: Crown,
    themes: Sparkles,
    boosters: Zap,
  };

  const categoryItems = rewards.filter(r => r.category === selectedCategory);

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-pink-50 to-orange-50">
      {/* Header */}
      <div className="bg-gradient-to-r from-[#F37021] to-[#7A1E1E] text-white p-4 shadow-lg sticky top-0 z-40">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <Button
            onClick={() => onNavigate('home')}
            variant="ghost"
            className="text-white hover:bg-white/20"
          >
            <ArrowLeft className="mr-2" /> Back to Home
          </Button>
          <div className="flex items-center gap-2">
            <ShoppingBag size={28} />
            <h1 className="text-2xl">Reward Shop</h1>
          </div>
          <div className="bg-white/20 backdrop-blur-sm rounded-xl px-6 py-2 flex items-center gap-2 border-2 border-white/40">
            <Coins className="text-yellow-300" size={24} />
            <span className="text-xl">{userCoins}</span>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto p-6">
        {/* Hero Banner */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-gradient-to-r from-purple-600 to-pink-600 rounded-3xl shadow-2xl p-8 mb-8 text-white relative overflow-hidden"
        >
          <div className="absolute inset-0 opacity-20">
            <Gift className="absolute top-4 right-4" size={120} />
            <Star className="absolute bottom-4 left-4" size={80} />
          </div>
          <div className="relative z-10 text-center">
            <div className="flex items-center justify-center gap-3 mb-4">
              <Trophy size={48} />
              <h2 className="text-4xl">Spend Your Coins Wisely!</h2>
              <Gift size={48} />
            </div>
            <p className="text-purple-100 text-lg max-w-3xl mx-auto">
              Unlock exclusive badges, avatars, themes, and powerful boosters to enhance your learning journey
            </p>
          </div>
        </motion.div>

        {/* Category Tabs */}
        <Tabs defaultValue="badges" className="w-full" onValueChange={setSelectedCategory}>
          <TabsList className="grid w-full grid-cols-4 mb-6 bg-white rounded-2xl shadow-lg p-2 h-auto">
            <TabsTrigger value="badges" className="flex items-center gap-2 py-3 data-[state=active]:bg-gradient-to-r data-[state=active]:from-yellow-400 data-[state=active]:to-yellow-600 data-[state=active]:text-white rounded-xl">
              <Trophy size={20} />
              <span>Badges</span>
            </TabsTrigger>
            <TabsTrigger value="avatars" className="flex items-center gap-2 py-3 data-[state=active]:bg-gradient-to-r data-[state=active]:from-purple-400 data-[state=active]:to-purple-600 data-[state=active]:text-white rounded-xl">
              <Crown size={20} />
              <span>Avatars</span>
            </TabsTrigger>
            <TabsTrigger value="themes" className="flex items-center gap-2 py-3 data-[state=active]:bg-gradient-to-r data-[state=active]:from-pink-400 data-[state=active]:to-pink-600 data-[state=active]:text-white rounded-xl">
              <Sparkles size={20} />
              <span>Themes</span>
            </TabsTrigger>
            <TabsTrigger value="boosters" className="flex items-center gap-2 py-3 data-[state=active]:bg-gradient-to-r data-[state=active]:from-orange-400 data-[state=active]:to-red-600 data-[state=active]:text-white rounded-xl">
              <Zap size={20} />
              <span>Boosters</span>
            </TabsTrigger>
          </TabsList>

          {/* Items Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <AnimatePresence mode="wait">
              {categoryItems.map((item, index) => {
                const isPurchased = purchasedItems.includes(item.id);
                const canAfford = userCoins >= item.cost;

                return (
                  <motion.div
                    key={item.id}
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.9 }}
                    transition={{ duration: 0.3, delay: index * 0.05 }}
                    whileHover={{ scale: canAfford && !isPurchased ? 1.03 : 1 }}
                    className={`bg-white rounded-2xl shadow-xl overflow-hidden border-4 ${
                      isPurchased ? 'border-green-400' : getRarityColor(item.rarity)
                    }`}
                  >
                    {/* Item Header */}
                    <div className={`bg-gradient-to-r ${item.color} p-6 text-white relative`}>
                      {isPurchased && (
                        <div className="absolute top-3 right-3 bg-green-500 rounded-full p-2 shadow-lg">
                          <Check size={20} />
                        </div>
                      )}
                      <div className="absolute top-3 left-3">
                        <Badge className={`${getRarityBadgeColor(item.rarity)} border-2`}>
                          {item.rarity.toUpperCase()}
                        </Badge>
                      </div>
                      <div className="flex items-center justify-center text-7xl mb-3 mt-6">
                        {item.icon}
                      </div>
                      <h3 className="text-xl text-center">{item.name}</h3>
                    </div>

                    {/* Item Body */}
                    <div className="p-5">
                      <p className="text-gray-600 text-sm text-center mb-4 min-h-[40px]">
                        {item.description}
                      </p>

                      {/* Price & Purchase */}
                      <div className="flex items-center justify-between mb-3">
                        <div className="flex items-center gap-2 bg-yellow-100 rounded-xl px-4 py-2 border-2 border-yellow-300">
                          <Coins className="text-yellow-600" size={20} />
                          <span className="text-yellow-800">{item.cost}</span>
                        </div>

                        {isPurchased ? (
                          <div className="flex items-center gap-2 bg-green-100 rounded-xl px-4 py-2 border-2 border-green-300">
                            <Check className="text-green-600" size={20} />
                            <span className="text-green-700">Owned</span>
                          </div>
                        ) : canAfford ? (
                          <Button
                            onClick={() => handlePurchaseClick(item)}
                            className="bg-gradient-to-r from-[#F37021] to-[#7A1E1E] hover:opacity-90 text-white"
                          >
                            <ShoppingBag className="mr-2" size={18} />
                            Buy
                          </Button>
                        ) : (
                          <div className="flex items-center gap-2 bg-gray-100 rounded-xl px-4 py-2 border-2 border-gray-300">
                            <Lock className="text-gray-500" size={18} />
                            <span className="text-gray-600 text-sm">Locked</span>
                          </div>
                        )}
                      </div>

                      {!canAfford && !isPurchased && (
                        <div className="text-xs text-red-600 text-center bg-red-50 rounded-lg py-2 border border-red-200">
                          Need {item.cost - userCoins} more coins
                        </div>
                      )}
                    </div>
                  </motion.div>
                );
              })}
            </AnimatePresence>
          </div>
        </Tabs>

        {/* Stats Section */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-6"
        >
          <div className="bg-gradient-to-br from-green-400 to-green-600 rounded-2xl p-6 text-white shadow-xl">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-green-100 text-sm mb-1">Total Items Owned</p>
                <p className="text-4xl">{purchasedItems.length}</p>
              </div>
              <Award size={48} className="opacity-50" />
            </div>
          </div>

          <div className="bg-gradient-to-br from-blue-400 to-blue-600 rounded-2xl p-6 text-white shadow-xl">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-blue-100 text-sm mb-1">Total Spent</p>
                <p className="text-4xl">
                  {rewards
                    .filter(r => purchasedItems.includes(r.id))
                    .reduce((sum, r) => sum + r.cost, 0)}
                </p>
              </div>
              <Coins size={48} className="opacity-50" />
            </div>
          </div>

          <div className="bg-gradient-to-br from-purple-400 to-purple-600 rounded-2xl p-6 text-white shadow-xl">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-purple-100 text-sm mb-1">Collection Progress</p>
                <p className="text-4xl">{Math.round((purchasedItems.length / rewards.length) * 100)}%</p>
              </div>
              <Trophy size={48} className="opacity-50" />
            </div>
          </div>
        </motion.div>
      </div>

      {/* Purchase Confirmation Modal */}
      <AnimatePresence>
        {showPurchaseModal && selectedItem && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 p-4"
          >
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              className="bg-white rounded-3xl p-8 max-w-md w-full"
            >
              <div className="text-center">
                <div className={`bg-gradient-to-r ${selectedItem.color} w-24 h-24 rounded-full flex items-center justify-center mx-auto mb-4 text-5xl shadow-xl`}>
                  {selectedItem.icon}
                </div>
                <h2 className="text-3xl text-[#7A1E1E] mb-2">Confirm Purchase</h2>
                <p className="text-gray-600 mb-2">{selectedItem.name}</p>
                <Badge className={`${getRarityBadgeColor(selectedItem.rarity)} border-2 mb-4`}>
                  {selectedItem.rarity.toUpperCase()}
                </Badge>
                <p className="text-gray-600 mb-6">{selectedItem.description}</p>

                <div className="bg-gradient-to-br from-orange-50 to-purple-50 rounded-2xl p-6 mb-6">
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-gray-700">Item Cost:</span>
                    <div className="flex items-center gap-2">
                      <Coins className="text-yellow-600" size={20} />
                      <span className="text-xl text-[#F37021]">{selectedItem.cost}</span>
                    </div>
                  </div>
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-gray-700">Your Balance:</span>
                    <div className="flex items-center gap-2">
                      <Coins className="text-yellow-600" size={20} />
                      <span className="text-xl text-green-600">{userCoins}</span>
                    </div>
                  </div>
                  <div className="border-t-2 border-purple-200 pt-3 flex items-center justify-between">
                    <span className="text-gray-700">After Purchase:</span>
                    <div className="flex items-center gap-2">
                      <Coins className="text-yellow-600" size={20} />
                      <span className="text-xl text-blue-600">{userCoins - selectedItem.cost}</span>
                    </div>
                  </div>
                </div>

                <div className="flex gap-3">
                  <Button
                    onClick={() => setShowPurchaseModal(false)}
                    variant="outline"
                    className="flex-1 border-gray-300 hover:bg-gray-100"
                  >
                    Cancel
                  </Button>
                  <Button
                    onClick={confirmPurchase}
                    className="flex-1 bg-gradient-to-r from-[#F37021] to-[#7A1E1E] hover:opacity-90 text-white"
                  >
                    <ShoppingBag className="mr-2" size={18} />
                    Purchase
                  </Button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Success Animation */}
      <AnimatePresence>
        {showSuccessAnimation && selectedItem && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50"
          >
            <motion.div
              initial={{ scale: 0, rotate: -180 }}
              animate={{ scale: 1, rotate: 0 }}
              exit={{ scale: 0, rotate: 180 }}
              className="bg-white rounded-3xl p-12 text-center"
            >
              <motion.div
                animate={{ scale: [1, 1.2, 1] }}
                transition={{ duration: 0.5, repeat: Infinity }}
                className="text-8xl mb-4"
              >
                {selectedItem.icon}
              </motion.div>
              <h2 className="text-3xl text-green-600 mb-2">Purchase Successful! 🎉</h2>
              <p className="text-gray-600">You now own: {selectedItem.name}</p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
