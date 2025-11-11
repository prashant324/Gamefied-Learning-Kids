import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowLeft, Gamepad2, Brain, TrendingUp, Coins, Scale, Sparkles, Heart, Trophy, Star } from 'lucide-react';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { MemoryMatchGame } from './games/MemoryMatchGame';
import { CoinCatcherGame } from './games/CoinCatcherGame';
import { BudgetBalanceGame } from './games/BudgetBalanceGame';
import { SmartSaverAdventureGame } from './games/SmartSaverAdventureGame';

interface GameZonePageProps {
  onNavigate: (page: string) => void;
}

type GameType = 'memory' | 'catcher' | 'balance' | 'adventure' | null;

const games = [
  {
    id: 'memory',
    title: 'Memory Match',
    description: 'Match banking terms and concepts to test your memory',
    icon: Brain,
    color: 'from-purple-400 to-purple-600',
    difficulty: 'Easy',
    duration: '2-3 min',
    learns: ['Banking Terms', 'Financial Concepts', 'Memory Skills'],
  },
  {
    id: 'catcher',
    title: 'Coin Catcher',
    description: 'Catch coins and savings while avoiding expenses and debt',
    icon: Coins,
    color: 'from-yellow-400 to-orange-600',
    difficulty: 'Medium',
    duration: '3-5 min',
    learns: ['Income vs Expense', 'Quick Decisions', 'Financial Awareness'],
  },
  {
    id: 'balance',
    title: 'Budget Balance',
    description: 'Balance your income and expenses on the scale',
    icon: Scale,
    color: 'from-green-400 to-teal-600',
    difficulty: 'Medium',
    duration: '2-4 min',
    learns: ['Budgeting', 'Financial Planning', 'Balance Management'],
  },
  {
    id: 'adventure',
    title: 'Smart Saver Adventure',
    description: 'Make real money decisions and learn saving, spending, and banking',
    icon: Sparkles,
    color: 'from-blue-400 to-indigo-600',
    difficulty: 'Easy',
    duration: '5-7 min',
    learns: ['Savings vs Spending', 'Banking Products', 'Financial Goals'],
  },
];

const extraLifeQuestions = [
  {
    question: 'What is the primary benefit of a Fixed Deposit (FD)?',
    options: ['Flexible withdrawals', 'Guaranteed interest rate', 'High risk returns', 'No lock-in period'],
    correct: 1,
  },
  {
    question: 'What does KYC stand for in banking?',
    options: ['Keep Your Cash', 'Know Your Customer', 'Key Yearly Credit', 'Keep Your Card'],
    correct: 1,
  },
  {
    question: 'What is the grace period for credit card payments?',
    options: ['7 days', '15 days', '21-30 days', '60 days'],
    correct: 2,
  },
  {
    question: 'Which account earns the highest interest?',
    options: ['Savings Account', 'Current Account', 'Fixed Deposit', 'Checking Account'],
    correct: 2,
  },
  {
    question: 'What is EMI?',
    options: ['Electronic Money Income', 'Equated Monthly Installment', 'Extra Money Interest', 'Efficient Money Investment'],
    correct: 1,
  },
  {
    question: 'What does UPI stand for?',
    options: ['Universal Payment Interface', 'Unified Payments Interface', 'United Payment Information', 'Universal Personal ID'],
    correct: 1,
  },
];

export function GameZonePage({ onNavigate }: GameZonePageProps) {
  const [currentGame, setCurrentGame] = React.useState<GameType>(null);
  const [finalScore, setFinalScore] = React.useState(0);
  const [showExtraLifeQuestion, setShowExtraLifeQuestion] = React.useState(false);
  const [currentQuestion, setCurrentQuestion] = React.useState(0);
  const [hasUsedExtraLife, setHasUsedExtraLife] = React.useState(false);
  const [showGameOverModal, setShowGameOverModal] = React.useState(false);

  const handleGameEnd = (score: number) => {
    if (!hasUsedExtraLife && score > 0) {
      setFinalScore(score);
      setShowExtraLifeQuestion(true);
      setCurrentQuestion(Math.floor(Math.random() * extraLifeQuestions.length));
    } else {
      setFinalScore(score);
      setShowGameOverModal(true);
    }
  };

  const handleExtraLifeAnswer = (answerIndex: number) => {
    const isCorrect = answerIndex === extraLifeQuestions[currentQuestion].correct;
    
    setShowExtraLifeQuestion(false);
    setHasUsedExtraLife(true);

    if (isCorrect) {
      // Continue playing - just close modal, game will reset with extra life
      setTimeout(() => {
        // Game components will handle their own restart logic
      }, 500);
    } else {
      setShowGameOverModal(true);
    }
  };

  const handleBackToSelection = () => {
    setCurrentGame(null);
    setHasUsedExtraLife(false);
    setShowGameOverModal(false);
    setFinalScore(0);
  };

  const handlePlayAgain = () => {
    setShowGameOverModal(false);
    setHasUsedExtraLife(false);
    // Game will restart automatically
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 via-purple-50 to-pink-50">
      {/* Header */}
      <div className="bg-gradient-to-r from-[#F37021] to-[#7A1E1E] text-white p-4 shadow-lg">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <Button
            onClick={() => currentGame ? handleBackToSelection() : onNavigate('home')}
            variant="ghost"
            className="text-white hover:bg-white/20"
          >
            <ArrowLeft className="mr-2" /> {currentGame ? 'Back to Games' : 'Back to Home'}
          </Button>
          <h1 className="text-2xl">🎮 Game Zone</h1>
          <div className="w-24"></div>
        </div>
      </div>

      {/* Game Selection Screen */}
      {!currentGame && (
        <div className="max-w-7xl mx-auto p-6">
          {/* Hero Banner */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-gradient-to-r from-purple-600 to-pink-600 rounded-3xl shadow-2xl p-8 mb-8 text-white text-center relative overflow-hidden"
          >
            <div className="absolute inset-0 opacity-20">
              <Gamepad2 className="absolute top-4 right-4" size={120} />
            </div>
            <div className="relative z-10">
              <Trophy className="mx-auto mb-4" size={64} />
              <h2 className="text-4xl mb-3">Choose Your Financial Challenge</h2>
              <p className="text-purple-100 text-lg max-w-2xl mx-auto">
                Play engaging games while learning essential banking and financial concepts
              </p>
            </div>
          </motion.div>

          {/* Games Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {games.map((game, index) => (
              <motion.div
                key={game.id}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: index * 0.1 }}
                whileHover={{ scale: 1.02, y: -5 }}
                onClick={() => setCurrentGame(game.id as GameType)}
                className="cursor-pointer"
              >
                <div className="bg-white rounded-3xl shadow-xl hover:shadow-2xl transition-all overflow-hidden h-full">
                  <div className={`bg-gradient-to-r ${game.color} p-6 text-white`}>
                    <div className="flex items-start justify-between mb-4">
                      <game.icon size={48} />
                      <div className="flex gap-2">
                        <Badge variant="secondary" className="bg-white/20 text-white border-none">
                          {game.difficulty}
                        </Badge>
                        <Badge variant="secondary" className="bg-white/20 text-white border-none">
                          {game.duration}
                        </Badge>
                      </div>
                    </div>
                    <h3 className="text-2xl mb-2">{game.title}</h3>
                    <p className="text-white/90">{game.description}</p>
                  </div>

                  <div className="p-6">
                    <h4 className="text-sm text-gray-600 mb-3">What You'll Learn:</h4>
                    <div className="space-y-2">
                      {game.learns.map((learn, idx) => (
                        <div key={idx} className="flex items-center gap-2 text-sm text-gray-700">
                          <Star className="text-yellow-500 fill-yellow-500" size={16} />
                          {learn}
                        </div>
                      ))}
                    </div>

                    <Button
                      className={`w-full mt-6 bg-gradient-to-r ${game.color} hover:opacity-90 text-white`}
                      size="lg"
                    >
                      Play Now
                    </Button>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Info Banner */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
            className="mt-8 bg-gradient-to-r from-orange-100 to-pink-100 rounded-2xl p-6 text-center"
          >
            <div className="flex items-center justify-center gap-3 text-[#7A1E1E]">
              <Heart className="fill-red-500 text-red-500" size={24} />
              <p className="text-lg">
                <strong>Tip:</strong> Answer a banking question correctly after game over to earn an extra life!
              </p>
            </div>
          </motion.div>
        </div>
      )}

      {/* Game Play Area */}
      {currentGame && !showExtraLifeQuestion && !showGameOverModal && (
        <div className="max-w-7xl mx-auto p-6">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-white rounded-3xl shadow-2xl p-6 min-h-[600px]"
          >
            {currentGame === 'memory' && <MemoryMatchGame onGameEnd={handleGameEnd} />}
            {currentGame === 'catcher' && <CoinCatcherGame onGameEnd={handleGameEnd} />}
            {currentGame === 'balance' && <BudgetBalanceGame onGameEnd={handleGameEnd} />}
            {currentGame === 'adventure' && <SmartSaverAdventureGame onGameEnd={handleGameEnd} />}
          </motion.div>
        </div>
      )}

      {/* Extra Life Question Modal */}
      <AnimatePresence>
        {showExtraLifeQuestion && (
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
              className="bg-white rounded-3xl p-8 max-w-2xl w-full"
            >
              <div className="text-center mb-6">
                <div className="bg-gradient-to-r from-[#F37021] to-[#7A1E1E] text-white w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Heart className="fill-white" size={40} />
                </div>
                <h2 className="text-3xl text-[#7A1E1E] mb-2">Get an Extra Life!</h2>
                <p className="text-gray-600">Answer this banking question correctly to continue playing</p>
              </div>

              <div className="bg-gradient-to-br from-orange-50 to-purple-50 rounded-2xl p-6 mb-6">
                <p className="text-xl text-[#7A1E1E] text-center mb-6">
                  {extraLifeQuestions[currentQuestion].question}
                </p>

                <div className="space-y-3">
                  {extraLifeQuestions[currentQuestion].options.map((option, index) => (
                    <motion.button
                      key={index}
                      onClick={() => handleExtraLifeAnswer(index)}
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      className="w-full p-4 bg-white hover:bg-orange-100 border-2 border-orange-200 hover:border-[#F37021] rounded-xl text-left transition-all"
                    >
                      <span className="text-[#F37021] mr-3">{String.fromCharCode(65 + index)}.</span>
                      {option}
                    </motion.button>
                  ))}
                </div>
              </div>

              <div className="text-center text-sm text-gray-500">
                💡 Use your banking knowledge to continue playing!
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Game Over Modal */}
      <AnimatePresence>
        {showGameOverModal && (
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
              className="bg-white rounded-3xl p-8 max-w-md w-full text-center"
            >
              <Trophy className="mx-auto mb-4 text-yellow-500" size={64} />
              <h2 className="text-3xl text-[#7A1E1E] mb-2">Game Over!</h2>
              <p className="text-gray-600 mb-6">Great effort! Keep learning and improving.</p>

              <div className="bg-gradient-to-r from-orange-50 to-purple-50 rounded-2xl p-6 mb-6">
                <p className="text-sm text-gray-600 mb-2">Your Score</p>
                <p className="text-5xl text-[#F37021] mb-2">{finalScore}</p>
                <p className="text-sm text-gray-600">Coins Earned</p>
              </div>

              <div className="flex gap-3">
                <Button
                  onClick={handleBackToSelection}
                  variant="outline"
                  className="flex-1 border-[#F37021] text-[#F37021] hover:bg-orange-50"
                >
                  Choose Game
                </Button>
                <Button
                  onClick={handlePlayAgain}
                  className="flex-1 bg-gradient-to-r from-[#F37021] to-[#7A1E1E] hover:opacity-90 text-white"
                >
                  Play Again
                </Button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}