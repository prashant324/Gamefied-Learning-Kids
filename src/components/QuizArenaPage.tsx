import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowLeft, CheckCircle, XCircle, Award, Trophy, Star } from 'lucide-react';
import { Button } from './ui/button';
import { Progress } from './ui/progress';
import { Badge } from './ui/badge';

interface QuizArenaPageProps {
  onNavigate: (page: string) => void;
}

const quizQuestions = [
  {
    id: 1,
    question: 'What is the primary purpose of a savings account?',
    options: [
      'To store money safely and earn interest',
      'To invest in stocks',
      'To pay bills automatically',
      'To borrow money',
    ],
    correct: 0,
    icon: '💰',
  },
  {
    id: 2,
    question: 'What does EMI stand for?',
    options: [
      'Easy Money Investment',
      'Equated Monthly Installment',
      'Electronic Money Interface',
      'Enhanced Monetary Income',
    ],
    correct: 1,
    icon: '💳',
  },
  {
    id: 3,
    question: 'Which is considered a good debt-to-income ratio?',
    options: [
      '50% or higher',
      '60-70%',
      '30-36%',
      '80% or higher',
    ],
    correct: 2,
    icon: '📊',
  },
  {
    id: 4,
    question: 'What is compound interest?',
    options: [
      'Interest on the principal only',
      'Interest on principal plus accumulated interest',
      'A fixed interest rate',
      'Interest paid monthly',
    ],
    correct: 1,
    icon: '📈',
  },
  {
    id: 5,
    question: 'What is a credit score?',
    options: [
      'Your total bank balance',
      'A numerical representation of creditworthiness',
      'The number of credit cards you own',
      'Your monthly income',
    ],
    correct: 1,
    icon: '⭐',
  },
];

export function QuizArenaPage({ onNavigate }: QuizArenaPageProps) {
  const [currentQuestion, setCurrentQuestion] = React.useState(0);
  const [selectedAnswer, setSelectedAnswer] = React.useState<number | null>(null);
  const [score, setScore] = React.useState(0);
  const [showResult, setShowResult] = React.useState(false);
  const [quizComplete, setQuizComplete] = React.useState(false);
  const [earnedBadges, setEarnedBadges] = React.useState<string[]>([]);

  const handleAnswer = (index: number) => {
    if (selectedAnswer !== null) return;
    
    setSelectedAnswer(index);
    const isCorrect = index === quizQuestions[currentQuestion].correct;
    
    if (isCorrect) {
      setScore(score + 100);
    }

    setTimeout(() => {
      if (currentQuestion < quizQuestions.length - 1) {
        setCurrentQuestion(currentQuestion + 1);
        setSelectedAnswer(null);
      } else {
        setQuizComplete(true);
        // Award badges based on score
        const finalScore = isCorrect ? score + 100 : score;
        const badges = [];
        if (finalScore >= 300) badges.push('Budget Master');
        if (finalScore >= 400) badges.push('Investment Pro');
        if (finalScore === 500) badges.push('Financial Genius');
        setEarnedBadges(badges);
      }
    }, 1500);
  };

  const resetQuiz = () => {
    setCurrentQuestion(0);
    setSelectedAnswer(null);
    setScore(0);
    setQuizComplete(false);
    setEarnedBadges([]);
  };

  const progress = ((currentQuestion + 1) / quizQuestions.length) * 100;

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-100 via-pink-50 to-orange-100">
      {/* Header */}
      <div className="bg-gradient-to-r from-purple-600 to-pink-600 text-white p-4 shadow-lg">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <Button
            onClick={() => onNavigate('home')}
            variant="ghost"
            className="text-white hover:bg-white/20"
          >
            <ArrowLeft className="mr-2" /> Back to Home
          </Button>
          <h1 className="text-2xl">🧠 Quiz Arena</h1>
          <div className="bg-white/20 backdrop-blur-sm px-4 py-2 rounded-xl">
            <p className="text-sm">Score: {score}</p>
          </div>
        </div>
      </div>

      <div className="max-w-4xl mx-auto p-6">
        {!quizComplete ? (
          <>
            {/* Progress Bar */}
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-white rounded-2xl shadow-lg p-6 mb-6"
            >
              <div className="flex justify-between items-center mb-3">
                <p className="text-gray-600">
                  Question {currentQuestion + 1} of {quizQuestions.length}
                </p>
                <p className="text-sm text-gray-500">{Math.round(progress)}%</p>
              </div>
              <Progress value={progress} className="h-3 bg-gray-200" />
            </motion.div>

            {/* Question Card */}
            <AnimatePresence mode="wait">
              <motion.div
                key={currentQuestion}
                initial={{ opacity: 0, x: 100 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -100 }}
                transition={{ duration: 0.3 }}
                className="bg-white rounded-3xl shadow-2xl p-8 mb-6"
              >
                <div className="text-center mb-8">
                  <div className="text-6xl mb-4">{quizQuestions[currentQuestion].icon}</div>
                  <h2 className="text-2xl text-[#7A1E1E] mb-2">
                    {quizQuestions[currentQuestion].question}
                  </h2>
                </div>

                <div className="space-y-4">
                  {quizQuestions[currentQuestion].options.map((option, index) => {
                    const isSelected = selectedAnswer === index;
                    const isCorrect = index === quizQuestions[currentQuestion].correct;
                    const showFeedback = selectedAnswer !== null;

                    let bgColor = 'bg-gray-50 hover:bg-gray-100 border-gray-200';
                    if (showFeedback) {
                      if (isSelected && isCorrect) {
                        bgColor = 'bg-green-100 border-green-500';
                      } else if (isSelected && !isCorrect) {
                        bgColor = 'bg-red-100 border-red-500';
                      } else if (isCorrect) {
                        bgColor = 'bg-green-50 border-green-300';
                      }
                    }

                    return (
                      <motion.button
                        key={index}
                        whileHover={{ scale: selectedAnswer === null ? 1.02 : 1 }}
                        whileTap={{ scale: 0.98 }}
                        onClick={() => handleAnswer(index)}
                        disabled={selectedAnswer !== null}
                        className={`w-full p-5 rounded-2xl border-2 ${bgColor} text-left transition-all flex items-center justify-between group`}
                      >
                        <span className="text-lg">{option}</span>
                        {showFeedback && (
                          <motion.div
                            initial={{ scale: 0 }}
                            animate={{ scale: 1 }}
                          >
                            {isSelected && isCorrect && (
                              <CheckCircle className="text-green-600" size={28} />
                            )}
                            {isSelected && !isCorrect && (
                              <XCircle className="text-red-600" size={28} />
                            )}
                            {!isSelected && isCorrect && (
                              <CheckCircle className="text-green-600" size={28} />
                            )}
                          </motion.div>
                        )}
                      </motion.button>
                    );
                  })}
                </div>
              </motion.div>
            </AnimatePresence>
          </>
        ) : (
          /* Results Screen */
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-white rounded-3xl shadow-2xl p-8 text-center"
          >
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.2, type: 'spring', stiffness: 200 }}
            >
              <Trophy className="mx-auto text-yellow-500 mb-4" size={80} />
            </motion.div>

            <h2 className="text-4xl text-[#7A1E1E] mb-4">Quiz Complete! 🎉</h2>
            
            <div className="bg-gradient-to-r from-[#F37021] to-[#7A1E1E] text-white rounded-2xl p-6 mb-6 inline-block">
              <p className="text-lg mb-2">Your Score</p>
              <p className="text-5xl">{score}</p>
              <p className="text-sm text-orange-100 mt-2">
                {score === 500 ? 'Perfect Score!' : score >= 300 ? 'Great Job!' : 'Keep Learning!'}
              </p>
            </div>

            {/* Earned Badges */}
            {earnedBadges.length > 0 && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
                className="mb-6"
              >
                <h3 className="text-xl text-[#7A1E1E] mb-4">🏆 Badges Earned</h3>
                <div className="flex justify-center gap-3 flex-wrap">
                  {earnedBadges.map((badge, index) => (
                    <motion.div
                      key={badge}
                      initial={{ opacity: 0, scale: 0 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ delay: 0.6 + index * 0.1 }}
                    >
                      <Badge className="bg-gradient-to-r from-yellow-400 to-orange-500 text-white px-4 py-2 text-base">
                        <Award className="mr-2" size={18} />
                        {badge}
                      </Badge>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            )}

            {/* Stats */}
            <div className="grid grid-cols-3 gap-4 mb-8">
              <div className="bg-purple-50 rounded-xl p-4">
                <p className="text-purple-600">Questions</p>
                <p className="text-2xl text-purple-800">{quizQuestions.length}</p>
              </div>
              <div className="bg-green-50 rounded-xl p-4">
                <p className="text-green-600">Correct</p>
                <p className="text-2xl text-green-800">{score / 100}</p>
              </div>
              <div className="bg-orange-50 rounded-xl p-4">
                <p className="text-orange-600">Accuracy</p>
                <p className="text-2xl text-orange-800">{(score / 500 * 100).toFixed(0)}%</p>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex gap-4 justify-center">
              <Button
                onClick={resetQuiz}
                className="bg-[#F37021] hover:bg-[#d95f1a] text-white px-8 py-6 rounded-xl"
              >
                Take Again
              </Button>
              <Button
                onClick={() => onNavigate('leaderboard')}
                variant="outline"
                className="border-2 border-[#7A1E1E] text-[#7A1E1E] hover:bg-[#7A1E1E] hover:text-white px-8 py-6 rounded-xl"
              >
                View Leaderboard
              </Button>
            </div>
          </motion.div>
        )}
      </div>
    </div>
  );
}
