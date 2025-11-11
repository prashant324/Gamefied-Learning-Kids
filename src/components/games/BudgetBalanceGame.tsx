import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Scale, Coins, TrendingUp, TrendingDown, DollarSign, ShoppingCart, Home, Car, Utensils, Smartphone, Zap, Wifi, Heart, Briefcase, GraduationCap, Plane } from 'lucide-react';
import { Button } from '../ui/button';

interface BalanceItem {
  id: number;
  type: 'income' | 'expense';
  name: string;
  amount: number;
  icon: any;
  color: string;
}

interface BudgetBalanceGameProps {
  onGameEnd: (score: number) => void;
}

const incomeItems = [
  { name: 'Monthly Salary', amount: 50000, icon: DollarSign, color: 'bg-blue-500' },
  { name: 'Freelance Work', amount: 15000, icon: Briefcase, color: 'bg-purple-500' },
  { name: 'Investment Returns', amount: 12000, icon: TrendingUp, color: 'bg-green-500' },
  { name: 'Bonus', amount: 20000, icon: Coins, color: 'bg-yellow-500' },
  { name: 'Rent Income', amount: 18000, icon: Home, color: 'bg-indigo-500' },
];

const expenseItems = [
  { name: 'House Rent', amount: 20000, icon: Home, color: 'bg-red-500' },
  { name: 'Car EMI', amount: 15000, icon: Car, color: 'bg-orange-500' },
  { name: 'Groceries', amount: 8000, icon: ShoppingCart, color: 'bg-pink-500' },
  { name: 'Utilities Bill', amount: 5000, icon: Zap, color: 'bg-yellow-600' },
  { name: 'Internet & Phone', amount: 3000, icon: Wifi, color: 'bg-cyan-500' },
  { name: 'Dining Out', amount: 6000, icon: Utensils, color: 'bg-rose-500' },
  { name: 'Insurance Premium', amount: 4000, icon: Heart, color: 'bg-purple-600' },
  { name: 'Education', amount: 10000, icon: GraduationCap, color: 'bg-blue-600' },
];

export function BudgetBalanceGame({ onGameEnd }: BudgetBalanceGameProps) {
  const [score, setScore] = React.useState(0);
  const [level, setLevel] = React.useState(1);
  const [leftWeight, setLeftWeight] = React.useState(0);
  const [rightWeight, setRightWeight] = React.useState(0);
  const [placedItems, setPlacedItems] = React.useState<BalanceItem[]>([]);
  const [availableItems, setAvailableItems] = React.useState<BalanceItem[]>([]);
  const [timeLeft, setTimeLeft] = React.useState(90);
  const [isPlaying, setIsPlaying] = React.useState(true);
  const [balanceStatus, setBalanceStatus] = React.useState<'balanced' | 'left' | 'right'>('balanced');
  const [roundsCompleted, setRoundsCompleted] = React.useState(0);

  React.useEffect(() => {
    generateNewRound();
  }, []);

  React.useEffect(() => {
    if (!isPlaying) return;

    const timer = setInterval(() => {
      setTimeLeft(prev => {
        if (prev <= 1) {
          setIsPlaying(false);
          onGameEnd(score);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [isPlaying, timeLeft, score]);

  React.useEffect(() => {
    const diff = leftWeight - rightWeight;
    const tolerance = 2000;

    if (Math.abs(diff) <= tolerance) {
      setBalanceStatus('balanced');
    } else if (diff > 0) {
      setBalanceStatus('left');
    } else {
      setBalanceStatus('right');
    }
  }, [leftWeight, rightWeight]);

  const generateNewRound = () => {
    const items: BalanceItem[] = [];
    
    // Add 3-4 random income items
    const numIncome = 3 + Math.floor(Math.random() * 2);
    const shuffledIncome = [...incomeItems].sort(() => Math.random() - 0.5).slice(0, numIncome);
    shuffledIncome.forEach((item, index) => {
      items.push({
        id: Date.now() + index,
        type: 'income',
        name: item.name,
        amount: item.amount,
        icon: item.icon,
        color: item.color,
      });
    });

    // Add 4-5 random expense items
    const numExpenses = 4 + Math.floor(Math.random() * 2);
    const shuffledExpenses = [...expenseItems].sort(() => Math.random() - 0.5).slice(0, numExpenses);
    shuffledExpenses.forEach((item, index) => {
      items.push({
        id: Date.now() + index + 100,
        type: 'expense',
        name: item.name,
        amount: item.amount,
        icon: item.icon,
        color: item.color,
      });
    });

    setAvailableItems(items.sort(() => Math.random() - 0.5));
  };

  const handlePlaceItem = (item: BalanceItem, side: 'left' | 'right') => {
    // Validation: income should go to left, expenses to right
    const isCorrect = (item.type === 'income' && side === 'left') || (item.type === 'expense' && side === 'right');

    setPlacedItems(prev => [...prev, { ...item }]);
    setAvailableItems(prev => prev.filter(i => i.id !== item.id));

    if (side === 'left') {
      setLeftWeight(prev => prev + item.amount);
    } else {
      setRightWeight(prev => prev + item.amount);
    }

    if (isCorrect) {
      setScore(prev => prev + 50);
    }

    // Check if all items placed
    if (availableItems.length === 1) {
      setTimeout(() => {
        const finalDiff = Math.abs(
          (side === 'left' ? leftWeight + item.amount : leftWeight) -
          (side === 'right' ? rightWeight + item.amount : rightWeight)
        );

        if (finalDiff <= 2000) {
          // Balanced! Success
          const balanceBonus = 300;
          const timeBonus = timeLeft * 5;
          setScore(prev => prev + balanceBonus + timeBonus);
          setRoundsCompleted(prev => prev + 1);
          setLevel(prev => prev + 1);
          
          // Reset for next round
          setTimeout(() => {
            setPlacedItems([]);
            setLeftWeight(0);
            setRightWeight(0);
            generateNewRound();
          }, 1500);
        } else {
          // Not balanced - game continues but no bonus
          setTimeout(() => {
            setPlacedItems([]);
            setLeftWeight(0);
            setRightWeight(0);
            generateNewRound();
          }, 1500);
        }
      }, 500);
    }
  };

  const handleRemoveItem = (item: BalanceItem) => {
    const placedItem = placedItems.find(i => i.id === item.id);
    if (!placedItem) return;

    setPlacedItems(prev => prev.filter(i => i.id !== item.id));
    setAvailableItems(prev => [...prev, item]);

    const side = placedItems.indexOf(placedItem) < placedItems.filter(i => i.type === 'income').length ? 'left' : 'right';
    
    if (leftWeight >= item.amount && rightWeight < item.amount) {
      setLeftWeight(prev => prev - item.amount);
    } else {
      setRightWeight(prev => prev - item.amount);
    }
  };

  const tilt = React.useMemo(() => {
    const diff = leftWeight - rightWeight;
    return Math.max(-25, Math.min(25, diff / 1000));
  }, [leftWeight, rightWeight]);

  const savingsAmount = leftWeight - rightWeight;

  return (
    <div className="h-full flex flex-col">
      {/* Stats */}
      <div className="flex justify-between items-center mb-4 flex-wrap gap-3">
        <div className="flex items-center gap-3">
          <div className="bg-gradient-to-r from-yellow-400 to-yellow-600 rounded-xl px-5 py-2 shadow-lg">
            <div className="flex items-center gap-2">
              <Coins className="text-white" size={20} />
              <span className="text-white text-lg">{score}</span>
            </div>
          </div>
          <div className="bg-gradient-to-r from-purple-400 to-purple-600 text-white rounded-xl px-4 py-2 shadow-lg">
            <span className="text-sm">Level {level}</span>
          </div>
          <div className="bg-white rounded-xl px-4 py-2 shadow-lg border-2 border-blue-200">
            <span className="text-sm text-gray-700">Rounds: {roundsCompleted}</span>
          </div>
        </div>

        <div className={`rounded-xl px-5 py-2 shadow-lg border-2 ${
          timeLeft < 30 ? 'bg-red-100 border-red-300 text-red-700' : 'bg-white border-green-300 text-gray-700'
        }`}>
          <span className="text-sm">⏰ {timeLeft}s</span>
        </div>
      </div>

      {/* Balance Scale */}
      <div className="flex-1 flex flex-col items-center justify-start mb-4 relative bg-gradient-to-b from-sky-50 to-blue-50 rounded-3xl p-6 border-2 border-blue-200">
        <motion.div
          className="relative w-full max-w-5xl mt-12"
          animate={{ rotate: tilt }}
          transition={{ type: 'spring', stiffness: 100, damping: 20 }}
        >
          {/* Scale Bar */}
          <div className="bg-gradient-to-r from-[#7A1E1E] via-[#F37021] to-[#7A1E1E] h-6 rounded-full shadow-2xl border-2 border-white"></div>

          {/* Center Pivot */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-10 h-10 bg-gradient-to-br from-gray-600 to-gray-800 rounded-full shadow-2xl border-4 border-white z-10"></div>

          {/* Left Side (Income) */}
          <div className="absolute -left-12 top-0 -translate-y-full mb-2">
            <div className="bg-gradient-to-br from-green-50 to-green-100 border-4 border-green-500 rounded-2xl p-4 w-80 min-h-[220px] shadow-2xl">
              <div className="flex items-center gap-2 mb-3 pb-3 border-b-2 border-green-500">
                <TrendingUp className="text-green-600" size={24} />
                <div className="flex-1">
                  <div className="text-green-800 text-sm">Total Income</div>
                  <div className="text-green-700 text-xl">₹{leftWeight.toLocaleString()}</div>
                </div>
              </div>
              <div className="space-y-2 max-h-40 overflow-y-auto">
                {placedItems.filter(i => i.type === 'income').map(item => (
                  <motion.div
                    key={item.id}
                    initial={{ scale: 0, x: -50 }}
                    animate={{ scale: 1, x: 0 }}
                    onClick={() => handleRemoveItem(item)}
                    className="bg-white rounded-xl p-3 flex items-center justify-between cursor-pointer hover:bg-green-50 transition-all shadow-md border-2 border-green-200"
                  >
                    <div className="flex items-center gap-2">
                      <div className={`${item.color} p-1.5 rounded-lg`}>
                        <item.icon size={18} className="text-white" />
                      </div>
                      <span className="text-sm text-gray-800">{item.name}</span>
                    </div>
                    <span className="text-sm text-green-700 font-semibold">₹{item.amount.toLocaleString()}</span>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>

          {/* Right Side (Expenses) */}
          <div className="absolute -right-12 top-0 -translate-y-full mb-2">
            <div className="bg-gradient-to-br from-red-50 to-red-100 border-4 border-red-500 rounded-2xl p-4 w-80 min-h-[220px] shadow-2xl">
              <div className="flex items-center gap-2 mb-3 pb-3 border-b-2 border-red-500">
                <TrendingDown className="text-red-600" size={24} />
                <div className="flex-1">
                  <div className="text-red-800 text-sm">Total Expenses</div>
                  <div className="text-red-700 text-xl">₹{rightWeight.toLocaleString()}</div>
                </div>
              </div>
              <div className="space-y-2 max-h-40 overflow-y-auto">
                {placedItems.filter(i => i.type === 'expense').map(item => (
                  <motion.div
                    key={item.id}
                    initial={{ scale: 0, x: 50 }}
                    animate={{ scale: 1, x: 0 }}
                    onClick={() => handleRemoveItem(item)}
                    className="bg-white rounded-xl p-3 flex items-center justify-between cursor-pointer hover:bg-red-50 transition-all shadow-md border-2 border-red-200"
                  >
                    <div className="flex items-center gap-2">
                      <div className={`${item.color} p-1.5 rounded-lg`}>
                        <item.icon size={18} className="text-white" />
                      </div>
                      <span className="text-sm text-gray-800">{item.name}</span>
                    </div>
                    <span className="text-sm text-red-700 font-semibold">₹{item.amount.toLocaleString()}</span>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </motion.div>

        {/* Balance Status & Savings */}
        <motion.div
          className="mt-20 flex flex-col items-center gap-3"
          animate={{ scale: balanceStatus === 'balanced' ? [1, 1.05, 1] : 1 }}
        >
          <div className={`px-8 py-4 rounded-2xl shadow-2xl border-4 ${
            balanceStatus === 'balanced'
              ? 'bg-gradient-to-r from-green-400 to-green-600 border-green-200 text-white'
              : 'bg-gradient-to-r from-orange-400 to-orange-600 border-orange-200 text-white'
          }`}>
            <div className="text-center">
              <div className="text-3xl mb-1">{balanceStatus === 'balanced' ? '✅' : '⚖️'}</div>
              <div className="text-sm opacity-90">
                {balanceStatus === 'balanced' ? 'Budget Balanced!' : 'Keep Balancing...'}
              </div>
            </div>
          </div>
          
          <div className={`px-6 py-3 rounded-xl shadow-lg ${
            savingsAmount > 0 ? 'bg-green-100 border-2 border-green-400' : 'bg-red-100 border-2 border-red-400'
          }`}>
            <div className="text-center">
              <div className="text-xs text-gray-600">Net Savings</div>
              <div className={`text-2xl ${savingsAmount > 0 ? 'text-green-700' : 'text-red-700'}`}>
                ₹{Math.abs(savingsAmount).toLocaleString()}
              </div>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Available Items */}
      <div className="bg-white rounded-2xl shadow-2xl p-4 border-2 border-purple-200">
        <h3 className="text-center mb-3 text-gray-700 flex items-center justify-center gap-2">
          <Scale className="text-purple-600" size={20} />
          <span>Click to place items on the scale:</span>
        </h3>
        <div className="grid grid-cols-4 gap-3">
          {availableItems.map(item => (
            <motion.div
              key={item.id}
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className={`${
                item.type === 'income' ? 'bg-green-50 border-green-300' : 'bg-red-50 border-red-300'
              } border-2 rounded-xl p-3 shadow-lg relative`}
            >
              <div className="flex flex-col items-center text-center">
                <div className={`${item.color} p-2 rounded-xl mb-2`}>
                  <item.icon className="text-white" size={24} />
                </div>
                <p className="text-xs mb-1 text-gray-800">{item.name}</p>
                <p className={`text-sm mb-2 ${item.type === 'income' ? 'text-green-700' : 'text-red-700'}`}>
                  ₹{item.amount.toLocaleString()}
                </p>
              </div>

              {/* Action Buttons */}
              <div className="flex gap-1">
                <button
                  onClick={() => handlePlaceItem(item, 'left')}
                  className={`flex-1 ${
                    item.type === 'income' 
                      ? 'bg-green-500 hover:bg-green-600' 
                      : 'bg-gray-400 hover:bg-gray-500'
                  } text-white text-xs py-1.5 rounded-lg transition-colors`}
                >
                  Income
                </button>
                <button
                  onClick={() => handlePlaceItem(item, 'right')}
                  className={`flex-1 ${
                    item.type === 'expense' 
                      ? 'bg-red-500 hover:bg-red-600' 
                      : 'bg-gray-400 hover:bg-gray-500'
                  } text-white text-xs py-1.5 rounded-lg transition-colors`}
                >
                  Expense
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
