import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Sparkles, Trophy, Star, Coins, PiggyBank, ShoppingBag, Home, BookOpen, Gamepad, Heart, TrendingUp, AlertCircle, CheckCircle, Target, Zap } from 'lucide-react';
import { Button } from '../ui/button';
import { Progress } from '../ui/progress';

interface SmartSaverAdventureGameProps {
  onGameEnd: (score: number) => void;
}

interface GameState {
  wallet: number;
  savings: number;
  fixedDeposit: number;
  day: number;
  happiness: number;
  knowledge: number;
  goals: Goal[];
}

interface Goal {
  id: string;
  name: string;
  cost: number;
  emoji: string;
  completed: boolean;
}

interface Scenario {
  id: number;
  day: number;
  title: string;
  description: string;
  emoji: string;
  type: 'earn' | 'spend' | 'save' | 'learn' | 'goal';
  options: Option[];
  teachingPoint: string;
}

interface Option {
  text: string;
  impact: {
    wallet?: number;
    savings?: number;
    fixedDeposit?: number;
    happiness?: number;
    knowledge?: number;
  };
  explanation: string;
  isGood: boolean;
  icon: any;
}

const initialGoals: Goal[] = [
  { id: 'toy', name: 'New Toy', cost: 500, emoji: '🎮', completed: false },
  { id: 'book', name: 'Story Book', cost: 300, emoji: '📚', completed: false },
  { id: 'cycle', name: 'Bicycle', cost: 2000, emoji: '🚲', completed: false },
];

const scenarios: Scenario[] = [
  {
    id: 1,
    day: 1,
    title: 'Welcome to Your Money Journey!',
    description: 'You received ₹1000 as pocket money. What should you do with it?',
    emoji: '💰',
    type: 'save',
    teachingPoint: 'Saving a portion of money you receive is a smart habit!',
    options: [
      {
        text: 'Spend all ₹1000 on toys and games',
        impact: { wallet: 1000, happiness: 10 },
        explanation: 'Spending everything leaves no savings for future goals.',
        isGood: false,
        icon: ShoppingBag,
      },
      {
        text: 'Save ₹700 in savings account, keep ₹300',
        impact: { wallet: 300, savings: 700, knowledge: 15 },
        explanation: 'Great! Saving 70% helps you reach your goals faster.',
        isGood: true,
        icon: PiggyBank,
      },
      {
        text: 'Save ₹500, keep ₹500',
        impact: { wallet: 500, savings: 500, knowledge: 10 },
        explanation: 'Good balance! Saving 50% is the recommended minimum.',
        isGood: true,
        icon: PiggyBank,
      },
    ],
  },
  {
    id: 2,
    day: 3,
    title: 'Friend\'s Birthday Party',
    description: 'Your friend\'s birthday is coming. A nice gift costs ₹200.',
    emoji: '🎂',
    type: 'spend',
    teachingPoint: 'Spending on others is good, but plan within your budget!',
    options: [
      {
        text: 'Buy expensive gift for ₹400',
        impact: { wallet: -400, happiness: 5 },
        explanation: 'Overspending can hurt your savings goals.',
        isGood: false,
        icon: ShoppingBag,
      },
      {
        text: 'Buy gift for ₹200 from wallet',
        impact: { wallet: -200, happiness: 15, knowledge: 10 },
        explanation: 'Perfect! You spent within budget from your wallet.',
        isGood: true,
        icon: CheckCircle,
      },
      {
        text: 'Make a handmade gift (₹50)',
        impact: { wallet: -50, happiness: 20, knowledge: 15 },
        explanation: 'Excellent! Thoughtful and budget-friendly!',
        isGood: true,
        icon: Heart,
      },
    ],
  },
  {
    id: 3,
    day: 5,
    title: 'Learning About Fixed Deposits',
    description: 'Bank offers Fixed Deposit with 8% interest for 30 days. You have savings.',
    emoji: '🏦',
    type: 'learn',
    teachingPoint: 'Fixed Deposits earn higher interest than savings accounts!',
    options: [
      {
        text: 'Keep all money in savings account (4% interest)',
        impact: { knowledge: 5 },
        explanation: 'Savings accounts give lower interest than FDs.',
        isGood: false,
        icon: PiggyBank,
      },
      {
        text: 'Put ₹500 in Fixed Deposit',
        impact: { savings: -500, fixedDeposit: 500, knowledge: 20 },
        explanation: 'Smart! FDs give better returns for fixed periods.',
        isGood: true,
        icon: TrendingUp,
      },
      {
        text: 'Learn more, decide later',
        impact: { knowledge: 10 },
        explanation: 'Good to learn, but you\'re missing earning opportunity!',
        isGood: false,
        icon: BookOpen,
      },
    ],
  },
  {
    id: 4,
    day: 7,
    title: 'Earn Extra Money!',
    description: 'You can earn ₹300 by helping with household chores for a week.',
    emoji: '💪',
    type: 'earn',
    teachingPoint: 'Working hard and earning money is better than just spending!',
    options: [
      {
        text: 'Do the chores and earn ₹300',
        impact: { wallet: 300, happiness: 15, knowledge: 15 },
        explanation: 'Excellent! Earning through hard work teaches valuable lessons.',
        isGood: true,
        icon: Coins,
      },
      {
        text: 'Too lazy, skip it',
        impact: { happiness: -10 },
        explanation: 'Missing opportunities to earn means slower progress to goals.',
        isGood: false,
        icon: AlertCircle,
      },
    ],
  },
  {
    id: 5,
    day: 9,
    title: 'New Video Game Released!',
    description: 'A new video game costs ₹800. All your friends are buying it.',
    emoji: '🎮',
    type: 'spend',
    teachingPoint: 'Needs vs Wants - Don\'t spend on every want immediately!',
    options: [
      {
        text: 'Buy it now from savings',
        impact: { savings: -800, happiness: 10, knowledge: -10 },
        explanation: 'Breaking savings for wants can delay important goals.',
        isGood: false,
        icon: Gamepad,
      },
      {
        text: 'Save up in wallet first, then buy',
        impact: { happiness: 5, knowledge: 20 },
        explanation: 'Great decision! Save in wallet, don\'t touch savings.',
        isGood: true,
        icon: Target,
      },
      {
        text: 'Wait for price drop or birthday gift',
        impact: { happiness: 15, knowledge: 25 },
        explanation: 'Excellent patience! Delayed gratification is a key skill.',
        isGood: true,
        icon: Star,
      },
    ],
  },
  {
    id: 6,
    day: 12,
    title: 'School Book Fair',
    description: 'Book fair at school! Educational books cost ₹250.',
    emoji: '📚',
    type: 'spend',
    teachingPoint: 'Investing in education is always a smart choice!',
    options: [
      {
        text: 'Skip it, books are boring',
        impact: { knowledge: -5 },
        explanation: 'Learning and reading expand your knowledge.',
        isGood: false,
        icon: AlertCircle,
      },
      {
        text: 'Buy books from wallet',
        impact: { wallet: -250, happiness: 20, knowledge: 30 },
        explanation: 'Excellent! Investing in knowledge always pays back.',
        isGood: true,
        icon: BookOpen,
      },
      {
        text: 'Borrow from library instead',
        impact: { happiness: 15, knowledge: 25 },
        explanation: 'Smart! Free resources are great alternatives.',
        isGood: true,
        icon: CheckCircle,
      },
    ],
  },
  {
    id: 7,
    day: 15,
    title: 'Emergency - Broken Bicycle',
    description: 'Your bicycle chain broke! Repair costs ₹150.',
    emoji: '🔧',
    type: 'spend',
    teachingPoint: 'Emergency funds help deal with unexpected expenses!',
    options: [
      {
        text: 'Use money from wallet',
        impact: { wallet: -150, knowledge: 15 },
        explanation: 'Good! Wallet money is for daily needs and emergencies.',
        isGood: true,
        icon: CheckCircle,
      },
      {
        text: 'Break Fixed Deposit (penalty ₹50)',
        impact: { fixedDeposit: -200, wallet: 50, knowledge: -10 },
        explanation: 'Breaking FD early means penalties. Use wallet first!',
        isGood: false,
        icon: AlertCircle,
      },
      {
        text: 'Ask parents and learn to keep emergency fund',
        impact: { wallet: 150, knowledge: 25, happiness: 10 },
        explanation: 'Learning to maintain emergency funds is crucial!',
        isGood: true,
        icon: Sparkles,
      },
    ],
  },
  {
    id: 8,
    day: 18,
    title: 'Interest Payment Day!',
    description: 'Your savings earned ₹40 interest and FD earned ₹33 interest!',
    emoji: '💵',
    type: 'earn',
    teachingPoint: 'Saved money grows with interest - that\'s the power of banking!',
    options: [
      {
        text: 'Add interest to savings',
        impact: { savings: 73, knowledge: 20, happiness: 15 },
        explanation: 'Perfect! Reinvesting interest helps money grow faster.',
        isGood: true,
        icon: TrendingUp,
      },
      {
        text: 'Spend interest on snacks',
        impact: { happiness: 5, knowledge: 5 },
        explanation: 'Interest can grow if reinvested instead of spent.',
        isGood: false,
        icon: ShoppingBag,
      },
    ],
  },
  {
    id: 9,
    day: 20,
    title: 'Help a Friend in Need',
    description: 'Your friend forgot lunch money. They need ₹50.',
    emoji: '🤝',
    type: 'spend',
    teachingPoint: 'Helping others is good, but do it from your budget!',
    options: [
      {
        text: 'Give ₹50 from wallet',
        impact: { wallet: -50, happiness: 20, knowledge: 10 },
        explanation: 'Kind and generous! Helping friends is important.',
        isGood: true,
        icon: Heart,
      },
      {
        text: 'Give ₹100 from savings',
        impact: { savings: -100, happiness: 15, knowledge: -5 },
        explanation: 'Generous but breaking savings isn\'t ideal. Use wallet!',
        isGood: false,
        icon: AlertCircle,
      },
      {
        text: 'Share your lunch instead',
        impact: { happiness: 25, knowledge: 15 },
        explanation: 'Creative solution! Helping without spending money.',
        isGood: true,
        icon: Sparkles,
      },
    ],
  },
  {
    id: 10,
    day: 25,
    title: 'Goal Achievement Check!',
    description: 'Time to review your goals. Do you have enough saved?',
    emoji: '🎯',
    type: 'goal',
    teachingPoint: 'Setting and achieving financial goals builds discipline!',
    options: [
      {
        text: 'Check my progress',
        impact: { knowledge: 20, happiness: 10 },
        explanation: 'Regular goal review helps you stay on track!',
        isGood: true,
        icon: Target,
      },
    ],
  },
];

export function SmartSaverAdventureGame({ onGameEnd }: SmartSaverAdventureGameProps) {
  const [gameState, setGameState] = React.useState<GameState>({
    wallet: 0,
    savings: 0,
    fixedDeposit: 0,
    day: 1,
    happiness: 50,
    knowledge: 0,
    goals: [...initialGoals],
  });
  const [currentScenario, setCurrentScenario] = React.useState(0);
  const [showFeedback, setShowFeedback] = React.useState(false);
  const [selectedOption, setSelectedOption] = React.useState<Option | null>(null);
  const [isPlaying, setIsPlaying] = React.useState(true);
  const [totalScore, setTotalScore] = React.useState(0);
  const [completedGoals, setCompletedGoals] = React.useState(0);

  const scenario = scenarios[currentScenario];
  const totalMoney = gameState.wallet + gameState.savings + gameState.fixedDeposit;

  const handleChoice = (option: Option) => {
    if (showFeedback) return;

    // Check if user has enough money for negative impacts
    if (option.impact.wallet && option.impact.wallet < 0 && Math.abs(option.impact.wallet) > gameState.wallet) {
      alert('Not enough money in wallet! Choose another option.');
      return;
    }
    if (option.impact.savings && option.impact.savings < 0 && Math.abs(option.impact.savings) > gameState.savings) {
      alert('Not enough money in savings! Choose another option.');
      return;
    }

    setSelectedOption(option);
    setShowFeedback(true);

    // Update game state
    setGameState(prev => ({
      ...prev,
      wallet: Math.max(0, prev.wallet + (option.impact.wallet || 0)),
      savings: Math.max(0, prev.savings + (option.impact.savings || 0)),
      fixedDeposit: Math.max(0, prev.fixedDeposit + (option.impact.fixedDeposit || 0)),
      happiness: Math.min(100, Math.max(0, prev.happiness + (option.impact.happiness || 0))),
      knowledge: Math.min(100, Math.max(0, prev.knowledge + (option.impact.knowledge || 0))),
      day: scenario.day,
    }));

    setTimeout(() => {
      setShowFeedback(false);
      setSelectedOption(null);
      
      if (currentScenario >= scenarios.length - 1) {
        finishGame();
      } else {
        setCurrentScenario(prev => prev + 1);
      }
    }, 3000);
  };

  const finishGame = () => {
    const newGameState = {
      ...gameState,
      wallet: Math.max(0, gameState.wallet + (selectedOption?.impact.wallet || 0)),
      savings: Math.max(0, gameState.savings + (selectedOption?.impact.savings || 0)),
      fixedDeposit: Math.max(0, gameState.fixedDeposit + (selectedOption?.impact.fixedDeposit || 0)),
      knowledge: Math.min(100, Math.max(0, gameState.knowledge + (selectedOption?.impact.knowledge || 0))),
    };

    const finalTotal = newGameState.wallet + newGameState.savings + newGameState.fixedDeposit;
    const goalsCompleted = newGameState.goals.filter(g => finalTotal >= g.cost).length;
    
    const score = finalTotal + (newGameState.knowledge * 5) + (goalsCompleted * 200) + (newGameState.happiness * 2);
    
    setTotalScore(score);
    setCompletedGoals(goalsCompleted);
    setIsPlaying(false);
    onGameEnd(score);
  };

  const checkGoalCompletion = (goal: Goal) => {
    const canAfford = totalMoney >= goal.cost;
    return canAfford;
  };

  const restartGame = () => {
    setGameState({
      wallet: 0,
      savings: 0,
      fixedDeposit: 0,
      day: 1,
      happiness: 50,
      knowledge: 0,
      goals: [...initialGoals],
    });
    setCurrentScenario(0);
    setShowFeedback(false);
    setSelectedOption(null);
    setIsPlaying(true);
    setTotalScore(0);
    setCompletedGoals(0);
  };

  if (!isPlaying) {
    const finalTotal = gameState.wallet + gameState.savings + gameState.fixedDeposit;
    const goalsAchieved = gameState.goals.filter(g => finalTotal >= g.cost);

    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="h-full flex items-center justify-center overflow-y-auto p-4"
      >
        <div className="bg-white rounded-3xl p-8 md:p-12 text-center shadow-2xl max-w-3xl w-full">
          <Trophy className="mx-auto mb-6 text-yellow-500" size={80} />
          <h2 className="text-3xl md:text-4xl text-[#7A1E1E] mb-4">Adventure Complete! 🎉</h2>
          <p className="text-gray-600 mb-8 text-lg">
            You've learned valuable money lessons!
          </p>

          {/* Financial Summary */}
          <div className="grid grid-cols-3 gap-4 mb-6">
            <div className="bg-gradient-to-r from-green-50 to-green-100 rounded-2xl p-4 border-2 border-green-200">
              <div className="text-sm text-gray-600 mb-1">Wallet</div>
              <div className="text-2xl text-green-600">₹{gameState.wallet}</div>
            </div>
            <div className="bg-gradient-to-r from-blue-50 to-blue-100 rounded-2xl p-4 border-2 border-blue-200">
              <div className="text-sm text-gray-600 mb-1">Savings</div>
              <div className="text-2xl text-blue-600">₹{gameState.savings}</div>
            </div>
            <div className="bg-gradient-to-r from-purple-50 to-purple-100 rounded-2xl p-4 border-2 border-purple-200">
              <div className="text-sm text-gray-600 mb-1">Fixed Deposit</div>
              <div className="text-2xl text-purple-600">₹{gameState.fixedDeposit}</div>
            </div>
          </div>

          <div className="bg-gradient-to-r from-yellow-50 to-orange-50 rounded-2xl p-6 mb-6 border-2 border-yellow-200">
            <div className="text-sm text-gray-600 mb-2">Total Money Saved</div>
            <div className="text-5xl text-[#F37021] mb-2">₹{finalTotal}</div>
            <div className="text-sm text-gray-500">Final Score: {totalScore} points</div>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 gap-4 mb-6">
            <div className="bg-pink-50 rounded-xl p-4 border-2 border-pink-200">
              <div className="flex items-center justify-center gap-2 mb-2">
                <Heart className="text-pink-500" size={20} />
                <span className="text-sm text-gray-600">Happiness</span>
              </div>
              <div className="text-2xl text-pink-600">{gameState.happiness}%</div>
            </div>
            <div className="bg-indigo-50 rounded-xl p-4 border-2 border-indigo-200">
              <div className="flex items-center justify-center gap-2 mb-2">
                <BookOpen className="text-indigo-500" size={20} />
                <span className="text-sm text-gray-600">Knowledge</span>
              </div>
              <div className="text-2xl text-indigo-600">{gameState.knowledge}%</div>
            </div>
          </div>

          {/* Goals Achieved */}
          <div className="bg-gradient-to-r from-purple-50 to-pink-50 rounded-2xl p-6 mb-6 border-2 border-purple-200">
            <h3 className="text-lg text-gray-800 mb-4">🎯 Goals Status</h3>
            <div className="space-y-3">
              {gameState.goals.map(goal => {
                const achieved = finalTotal >= goal.cost;
                return (
                  <div key={goal.id} className={`flex items-center justify-between p-3 rounded-xl ${
                    achieved ? 'bg-green-100 border-2 border-green-300' : 'bg-gray-100 border-2 border-gray-300'
                  }`}>
                    <div className="flex items-center gap-3">
                      <span className="text-2xl">{goal.emoji}</span>
                      <span className="text-gray-800">{goal.name}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="text-sm text-gray-600">₹{goal.cost}</span>
                      {achieved ? (
                        <CheckCircle className="text-green-600" size={20} />
                      ) : (
                        <AlertCircle className="text-gray-400" size={20} />
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Key Learnings */}
          <div className="bg-blue-50 rounded-2xl p-6 mb-8 border-2 border-blue-200">
            <h4 className="text-lg text-gray-800 mb-4">📚 What You Learned:</h4>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-sm text-gray-700 text-left">
              <div className="flex items-center gap-2">
                <Star className="text-yellow-500 fill-yellow-500" size={16} />
                <span>Savings vs Spending</span>
              </div>
              <div className="flex items-center gap-2">
                <Star className="text-yellow-500 fill-yellow-500" size={16} />
                <span>Fixed Deposits earn more</span>
              </div>
              <div className="flex items-center gap-2">
                <Star className="text-yellow-500 fill-yellow-500" size={16} />
                <span>Needs vs Wants</span>
              </div>
              <div className="flex items-center gap-2">
                <Star className="text-yellow-500 fill-yellow-500" size={16} />
                <span>Emergency Fund importance</span>
              </div>
              <div className="flex items-center gap-2">
                <Star className="text-yellow-500 fill-yellow-500" size={16} />
                <span>Setting financial goals</span>
              </div>
              <div className="flex items-center gap-2">
                <Star className="text-yellow-500 fill-yellow-500" size={16} />
                <span>Interest grows money</span>
              </div>
            </div>
          </div>

          <Button
            onClick={restartGame}
            className="bg-gradient-to-r from-[#F37021] to-[#7A1E1E] hover:opacity-90 text-white px-8 py-6 text-lg"
            size="lg"
          >
            🔄 Start New Adventure
          </Button>
        </div>
      </motion.div>
    );
  }

  return (
    <div className="h-full flex flex-col">
      {/* Stats Header */}
      <div className="mb-4">
        <div className="flex justify-between items-center mb-3">
          <div className="bg-gradient-to-r from-[#F37021] to-[#7A1E1E] text-white px-5 py-2 rounded-2xl shadow-lg">
            <div className="flex items-center gap-2">
              <Sparkles size={20} />
              <span>Day {gameState.day} of 25</span>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <div className="bg-gradient-to-r from-yellow-400 to-orange-500 text-white px-4 py-2 rounded-xl shadow-lg">
              <span className="text-sm">Total: ₹{totalMoney}</span>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-5 gap-2">
          <div className="bg-white rounded-xl p-2 shadow-lg border-2 border-green-200">
            <div className="flex items-center gap-1 mb-1">
              <Coins className="text-green-500" size={16} />
              <span className="text-xs text-gray-600">Wallet</span>
            </div>
            <div className="text-lg text-green-600">₹{gameState.wallet}</div>
          </div>

          <div className="bg-white rounded-xl p-2 shadow-lg border-2 border-blue-200">
            <div className="flex items-center gap-1 mb-1">
              <PiggyBank className="text-blue-500" size={16} />
              <span className="text-xs text-gray-600">Savings</span>
            </div>
            <div className="text-lg text-blue-600">₹{gameState.savings}</div>
          </div>

          <div className="bg-white rounded-xl p-2 shadow-lg border-2 border-purple-200">
            <div className="flex items-center gap-1 mb-1">
              <TrendingUp className="text-purple-500" size={16} />
              <span className="text-xs text-gray-600">FD</span>
            </div>
            <div className="text-lg text-purple-600">₹{gameState.fixedDeposit}</div>
          </div>

          <div className="bg-white rounded-xl p-2 shadow-lg border-2 border-pink-200">
            <div className="flex items-center gap-1 mb-1">
              <Heart className="text-pink-500" size={16} />
              <span className="text-xs text-gray-600">Happy</span>
            </div>
            <div className="text-lg text-pink-600">{gameState.happiness}%</div>
          </div>

          <div className="bg-white rounded-xl p-2 shadow-lg border-2 border-indigo-200">
            <div className="flex items-center gap-1 mb-1">
              <BookOpen className="text-indigo-500" size={16} />
              <span className="text-xs text-gray-600">Know</span>
            </div>
            <div className="text-lg text-indigo-600">{gameState.knowledge}%</div>
          </div>
        </div>
      </div>

      {/* Game Area */}
      <div className="flex-1 bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50 rounded-3xl overflow-hidden border-4 border-purple-200 shadow-2xl">
        <div className="h-full overflow-y-auto p-6">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentScenario}
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -50 }}
            >
              {/* Scenario Card */}
              <div className="bg-white rounded-3xl shadow-2xl p-6 md:p-8 mb-6">
                <div className="text-center mb-6">
                  <div className="text-6xl md:text-7xl mb-4">{scenario.emoji}</div>
                  <h3 className="text-2xl md:text-3xl text-[#7A1E1E] mb-3">{scenario.title}</h3>
                  <p className="text-gray-600 text-lg">{scenario.description}</p>
                </div>

                {/* Options */}
                <div className="space-y-4">
                  {scenario.options.map((option, idx) => {
                    const Icon = option.icon;
                    const isSelected = selectedOption === option;

                    return (
                      <motion.button
                        key={idx}
                        onClick={() => handleChoice(option)}
                        disabled={showFeedback}
                        whileHover={!showFeedback ? { scale: 1.02, x: 5 } : {}}
                        whileTap={!showFeedback ? { scale: 0.98 } : {}}
                        className={`w-full p-5 md:p-6 rounded-2xl border-3 transition-all text-left ${
                          showFeedback && isSelected
                            ? option.isGood
                              ? 'bg-green-100 border-green-500'
                              : 'bg-orange-100 border-orange-500'
                            : 'bg-gradient-to-r from-blue-50 to-purple-50 border-blue-200 hover:border-[#F37021] hover:shadow-lg'
                        }`}
                      >
                        <div className="flex items-start gap-4">
                          <div className={`w-12 h-12 rounded-full flex items-center justify-center ${
                            showFeedback && isSelected
                              ? option.isGood
                                ? 'bg-green-500'
                                : 'bg-orange-500'
                              : 'bg-gradient-to-r from-[#F37021] to-[#7A1E1E]'
                          } text-white flex-shrink-0`}>
                            <Icon size={24} />
                          </div>
                          <div className="flex-1">
                            <p className="text-gray-800 text-base md:text-lg mb-2">{option.text}</p>
                            
                            {showFeedback && isSelected && (
                              <motion.div
                                initial={{ opacity: 0, y: -10 }}
                                animate={{ opacity: 1, y: 0 }}
                              >
                                <p className={`text-sm mb-2 ${option.isGood ? 'text-green-700' : 'text-orange-700'}`}>
                                  {option.explanation}
                                </p>
                                <div className="flex flex-wrap gap-2 text-xs">
                                  {option.impact.wallet && (
                                    <span className={`px-2 py-1 rounded-lg ${option.impact.wallet > 0 ? 'bg-green-200 text-green-800' : 'bg-red-200 text-red-800'}`}>
                                      Wallet: {option.impact.wallet > 0 ? '+' : ''}₹{option.impact.wallet}
                                    </span>
                                  )}
                                  {option.impact.savings && (
                                    <span className={`px-2 py-1 rounded-lg ${option.impact.savings > 0 ? 'bg-blue-200 text-blue-800' : 'bg-red-200 text-red-800'}`}>
                                      Savings: {option.impact.savings > 0 ? '+' : ''}₹{option.impact.savings}
                                    </span>
                                  )}
                                  {option.impact.knowledge && (
                                    <span className={`px-2 py-1 rounded-lg ${option.impact.knowledge > 0 ? 'bg-purple-200 text-purple-800' : 'bg-orange-200 text-orange-800'}`}>
                                      Knowledge: {option.impact.knowledge > 0 ? '+' : ''}{option.impact.knowledge}%
                                    </span>
                                  )}
                                </div>
                              </motion.div>
                            )}
                          </div>
                        </div>
                      </motion.button>
                    );
                  })}
                </div>

                {/* Teaching Point */}
                {showFeedback && (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="mt-6 bg-gradient-to-r from-yellow-50 to-orange-50 border-2 border-yellow-300 rounded-2xl p-5"
                  >
                    <div className="flex items-start gap-3">
                      <Zap className="text-yellow-600 flex-shrink-0 mt-1" size={24} />
                      <div>
                        <h4 className="text-sm text-yellow-900 mb-1">💡 Money Lesson:</h4>
                        <p className="text-sm text-yellow-800">{scenario.teachingPoint}</p>
                      </div>
                    </div>
                  </motion.div>
                )}
              </div>

              {/* Progress */}
              <div className="bg-white rounded-2xl p-4 shadow-lg">
                <div className="flex justify-between text-sm text-gray-600 mb-2">
                  <span>Adventure Progress</span>
                  <span>{Math.round(((currentScenario + 1) / scenarios.length) * 100)}%</span>
                </div>
                <Progress value={((currentScenario + 1) / scenarios.length) * 100} className="h-3" />
              </div>

              {/* Goals Preview */}
              <div className="mt-4 bg-white rounded-2xl p-4 shadow-lg">
                <h4 className="text-sm text-gray-700 mb-3 flex items-center gap-2">
                  <Target size={18} className="text-purple-500" />
                  Your Goals
                </h4>
                <div className="grid grid-cols-3 gap-2">
                  {gameState.goals.map(goal => {
                    const canAfford = totalMoney >= goal.cost;
                    return (
                      <div key={goal.id} className={`text-center p-2 rounded-xl ${canAfford ? 'bg-green-50 border-2 border-green-300' : 'bg-gray-50 border-2 border-gray-200'}`}>
                        <div className="text-2xl mb-1">{goal.emoji}</div>
                        <div className="text-xs text-gray-600">{goal.name}</div>
                        <div className="text-xs text-gray-500">₹{goal.cost}</div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
