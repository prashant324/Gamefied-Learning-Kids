import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Coins, Heart, TrendingDown, PiggyBank, CreditCard, Zap, Shield, Landmark, Wallet, ShoppingBag, Home, Receipt, Gift, AlertTriangle } from 'lucide-react';

interface FallingItem {
  id: number;
  type: 'savings' | 'salary' | 'bonus' | 'investment' | 'bill' | 'shopping' | 'rent' | 'debt';
  x: number;
  y: number;
  points: number;
  icon: any;
  label: string;
}

interface CoinCatcherGameProps {
  onGameEnd: (score: number) => void;
}

const itemTypes = [
  // Good items (green)
  { type: 'savings', points: 50, icon: PiggyBank, chance: 0.20, color: 'from-green-400 to-green-600', label: 'Savings' },
  { type: 'salary', points: 100, icon: Wallet, chance: 0.15, color: 'from-blue-400 to-blue-600', label: 'Salary' },
  { type: 'bonus', points: 150, icon: Gift, chance: 0.10, color: 'from-purple-400 to-purple-600', label: 'Bonus' },
  { type: 'investment', points: 80, icon: TrendingDown, chance: 0.12, color: 'from-yellow-400 to-yellow-600', label: 'Returns' },
  
  // Bad items (red)
  { type: 'bill', points: -40, icon: Receipt, chance: 0.15, color: 'from-orange-400 to-orange-600', label: 'Bill' },
  { type: 'shopping', points: -60, icon: ShoppingBag, chance: 0.15, color: 'from-red-400 to-red-600', label: 'Shopping' },
  { type: 'rent', points: -50, icon: Home, chance: 0.08, color: 'from-pink-400 to-pink-600', label: 'Rent' },
  { type: 'debt', points: -100, icon: AlertTriangle, chance: 0.05, color: 'from-gray-700 to-gray-900', label: 'Debt!' },
];

export function CoinCatcherGame({ onGameEnd }: CoinCatcherGameProps) {
  const [score, setScore] = React.useState(1000); // Start with initial balance
  const [lives, setLives] = React.useState(3);
  const [basketPosition, setBasketPosition] = React.useState(50);
  const [fallingItems, setFallingItems] = React.useState<FallingItem[]>([]);
  const [isPlaying, setIsPlaying] = React.useState(true);
  const [level, setLevel] = React.useState(1);
  const [combo, setCombo] = React.useState(0);
  const [itemsCaught, setItemsCaught] = React.useState(0);
  const gameAreaRef = React.useRef<HTMLDivElement>(null);

  // Spawn items
  React.useEffect(() => {
    if (!isPlaying) return;

    const spawnInterval = setInterval(() => {
      const rand = Math.random();
      let cumulative = 0;
      let selectedType = itemTypes[0];

      for (const type of itemTypes) {
        cumulative += type.chance;
        if (rand <= cumulative) {
          selectedType = type;
          break;
        }
      }

      const newItem: FallingItem = {
        id: Date.now() + Math.random(),
        type: selectedType.type as any,
        x: Math.random() * 85 + 7.5,
        y: -10,
        points: selectedType.points,
        icon: selectedType.icon,
        label: selectedType.label,
      };

      setFallingItems(prev => [...prev, newItem]);
    }, Math.max(800 - (level * 50), 400));

    return () => clearInterval(spawnInterval);
  }, [isPlaying, level]);

  // Move items down
  React.useEffect(() => {
    if (!isPlaying) return;

    const moveInterval = setInterval(() => {
      setFallingItems(prev => 
        prev
          .map(item => ({ ...item, y: item.y + (1.5 + level * 0.2) }))
          .filter(item => item.y < 105)
      );
    }, 30);

    return () => clearInterval(moveInterval);
  }, [isPlaying, level]);

  // Check collisions
  React.useEffect(() => {
    fallingItems.forEach(item => {
      if (Math.abs(item.x - basketPosition) < 10 && item.y > 75 && item.y < 88) {
        // Caught!
        setFallingItems(prev => prev.filter(i => i.id !== item.id));
        setItemsCaught(prev => prev + 1);
        
        if (item.points > 0) {
          setScore(prev => prev + item.points + (combo * 10));
          setCombo(prev => prev + 1);
        } else {
          setScore(prev => Math.max(0, prev + item.points));
          setLives(prev => Math.max(0, prev - 1));
          setCombo(0);
        }
      }
    });
  }, [fallingItems, basketPosition, combo]);

  // Level up
  React.useEffect(() => {
    const newLevel = Math.floor(itemsCaught / 15) + 1;
    if (newLevel > level && newLevel <= 10) {
      setLevel(newLevel);
    }
  }, [itemsCaught, level]);

  // Game over
  React.useEffect(() => {
    if (lives <= 0 && isPlaying) {
      setIsPlaying(false);
      onGameEnd(score);
    }
  }, [lives, isPlaying, score]);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!isPlaying) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    setBasketPosition(Math.max(8, Math.min(92, x)));
  };

  const handleTouchMove = (e: React.TouchEvent<HTMLDivElement>) => {
    if (!isPlaying) return;
    e.preventDefault();
    const touch = e.touches[0];
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((touch.clientX - rect.left) / rect.width) * 100;
    setBasketPosition(Math.max(8, Math.min(92, x)));
  };

  const getItemInfo = (type: string) => {
    return itemTypes.find(t => t.type === type);
  };

  return (
    <div className="h-full flex flex-col">
      {/* Stats */}
      <div className="flex justify-between items-center mb-4 flex-wrap gap-3">
        <div className="flex items-center gap-3">
          <div className="bg-gradient-to-r from-green-400 to-green-600 rounded-xl px-5 py-2 shadow-lg">
            <div className="flex items-center gap-2">
              <Wallet className="text-white" size={20} />
              <div className="text-white">
                <div className="text-xs opacity-80">Balance</div>
                <div className="text-lg">₹{score}</div>
              </div>
            </div>
          </div>
          <div className="bg-white rounded-xl px-4 py-2 shadow-lg border-2 border-red-200 flex items-center gap-2">
            {[...Array(3)].map((_, i) => (
              <Heart
                key={i}
                className={i < lives ? 'text-red-500 fill-red-500' : 'text-gray-300'}
                size={22}
              />
            ))}
          </div>
        </div>

        <div className="flex items-center gap-3">
          {combo > 2 && (
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              className="bg-gradient-to-r from-orange-400 to-red-500 text-white rounded-xl px-4 py-2 shadow-lg"
            >
              🔥 {combo}x Combo!
            </motion.div>
          )}
          <div className="bg-gradient-to-r from-purple-400 to-purple-600 text-white rounded-xl px-4 py-2 shadow-lg">
            <span className="text-sm">Level {level}</span>
          </div>
        </div>
      </div>

      {/* Game Area */}
      <div
        ref={gameAreaRef}
        className="flex-1 bg-gradient-to-b from-sky-200 via-sky-100 to-blue-50 rounded-3xl relative overflow-hidden border-4 border-blue-200 shadow-2xl"
        onMouseMove={handleMouseMove}
        onTouchMove={handleTouchMove}
        style={{ minHeight: '500px', touchAction: 'none' }}
      >
        {/* Background decorations */}
        <div className="absolute top-8 left-8 bg-white/40 w-24 h-16 rounded-full blur-md"></div>
        <div className="absolute top-16 right-12 bg-white/40 w-32 h-20 rounded-full blur-md"></div>
        <div className="absolute bottom-20 left-16 bg-white/30 w-28 h-18 rounded-full blur-md"></div>
        
        {/* Bank building decoration */}
        <div className="absolute bottom-0 right-8 opacity-10">
          <Landmark size={100} className="text-blue-900" />
        </div>

        {/* Falling Items */}
        <AnimatePresence>
          {fallingItems.map(item => {
            const itemInfo = getItemInfo(item.type);
            return (
              <motion.div
                key={item.id}
                initial={{ scale: 0, rotate: 0 }}
                animate={{ scale: 1, rotate: 360 }}
                exit={{ scale: 0 }}
                transition={{ duration: 0.3 }}
                className="absolute"
                style={{
                  left: `${item.x}%`,
                  top: `${item.y}%`,
                  transform: 'translate(-50%, -50%)',
                }}
              >
                <div className={`bg-gradient-to-br ${itemInfo?.color} p-3 rounded-2xl shadow-2xl border-2 border-white relative`}>
                  <item.icon className="text-white" size={28} />
                  <div className="absolute -top-2 -right-2 bg-white rounded-full px-2 py-0.5 text-xs shadow-md">
                    {item.points > 0 ? `+${item.points}` : item.points}
                  </div>
                </div>
              </motion.div>
            );
          })}
        </AnimatePresence>

        {/* Basket */}
        {isPlaying && (
          <motion.div
            className="absolute bottom-8"
            style={{
              left: `${basketPosition}%`,
              transform: 'translateX(-50%)',
            }}
            transition={{ type: 'spring', stiffness: 400, damping: 30 }}
          >
            <div className="relative">
              <motion.div 
                className="bg-gradient-to-br from-[#F37021] to-[#7A1E1E] w-24 h-20 rounded-t-3xl shadow-2xl flex flex-col items-center justify-center border-4 border-white relative"
                animate={{ y: [0, -5, 0] }}
                transition={{ duration: 0.5, repeat: Infinity }}
              >
                <PiggyBank className="text-white" size={36} />
                <div className="absolute -top-1 left-1/2 -translate-x-1/2 bg-yellow-400 text-xs px-2 py-0.5 rounded-full border-2 border-white shadow-md">
                  ₹{score}
                </div>
              </motion.div>
              <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 w-28 h-3 bg-black/20 rounded-full blur-md"></div>
            </div>
          </motion.div>
        )}

        {/* Instructions */}
        {isPlaying && itemsCaught < 3 && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="absolute top-8 left-1/2 -translate-x-1/2 bg-white/95 backdrop-blur-sm rounded-2xl px-6 py-4 shadow-2xl border-2 border-blue-200 max-w-md"
          >
            <p className="text-center">
              <span className="block text-sm text-gray-700 mb-2">Move your mouse/finger to catch items!</span>
              <span className="text-xs text-green-600">✅ Catch: Income, Savings, Bonus</span>
              <span className="text-xs text-red-600 ml-3">❌ Avoid: Bills, Debt, Expenses</span>
            </p>
          </motion.div>
        )}
      </div>

      {/* Legend */}
      <div className="mt-4 bg-gradient-to-r from-purple-50 to-pink-50 rounded-2xl p-4 border-2 border-purple-200">
        <div className="grid grid-cols-4 gap-3 text-xs">
          {itemTypes.slice(0, 4).map(item => (
            <div key={item.type} className="flex items-center gap-2">
              <div className={`w-8 h-8 bg-gradient-to-r ${item.color} rounded-lg flex items-center justify-center shadow-md`}>
                <item.icon className="text-white" size={16} />
              </div>
              <div>
                <div className="text-gray-700">{item.label}</div>
                <div className={item.points > 0 ? 'text-green-600' : 'text-red-600'}>
                  {item.points > 0 ? `+${item.points}` : item.points}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
