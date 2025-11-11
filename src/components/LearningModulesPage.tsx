import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowLeft, BookOpen, GraduationCap, CreditCard, PiggyBank, TrendingUp, Shield, Building2, Wallet, MessageCircle, X, Send, Sparkles, CheckCircle } from 'lucide-react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Badge } from './ui/badge';
import { Progress } from './ui/progress';
import { ScrollArea } from './ui/scroll-area';

interface LearningModulesPageProps {
  onNavigate: (page: string) => void;
}

const learningModules = [
  {
    id: 'savings',
    title: 'Savings Account',
    icon: PiggyBank,
    color: 'from-green-400 to-emerald-600',
    description: 'Learn about savings accounts, interest rates, and how to maximize your savings',
    lessons: 5,
    duration: '30 min',
    level: 'Beginner',
    topics: ['Account Types', 'Interest Calculation', 'Minimum Balance', 'ATM Services', 'Online Banking'],
  },
  {
    id: 'fd',
    title: 'Fixed Deposit (FD)',
    icon: TrendingUp,
    color: 'from-blue-400 to-cyan-600',
    description: 'Understand fixed deposits, tenure options, and guaranteed returns',
    lessons: 4,
    duration: '25 min',
    level: 'Beginner',
    topics: ['FD Benefits', 'Interest Rates', 'Tenure Options', 'Premature Withdrawal'],
  },
  {
    id: 'credit-card',
    title: 'Credit Cards',
    icon: CreditCard,
    color: 'from-purple-400 to-pink-600',
    description: 'Master credit card usage, rewards, billing cycles, and credit scores',
    lessons: 6,
    duration: '40 min',
    level: 'Intermediate',
    topics: ['Card Types', 'Credit Limit', 'Billing Cycle', 'Rewards Program', 'Credit Score', 'EMI Options'],
  },
  {
    id: 'loans',
    title: 'Loans & EMI',
    icon: Wallet,
    color: 'from-orange-400 to-red-600',
    description: 'Learn about different loan types, EMI calculation, and repayment strategies',
    lessons: 5,
    duration: '35 min',
    level: 'Intermediate',
    topics: ['Loan Types', 'EMI Calculation', 'Interest Rates', 'Documentation', 'Repayment'],
  },
  {
    id: 'investments',
    title: 'Investment Basics',
    icon: TrendingUp,
    color: 'from-yellow-400 to-orange-600',
    description: 'Introduction to mutual funds, stocks, and investment strategies',
    lessons: 7,
    duration: '50 min',
    level: 'Advanced',
    topics: ['Asset Classes', 'Risk Management', 'Mutual Funds', 'Stock Market', 'SIP', 'Diversification', 'Tax Benefits'],
  },
  {
    id: 'insurance',
    title: 'Insurance Products',
    icon: Shield,
    color: 'from-indigo-400 to-purple-600',
    description: 'Understand life insurance, health insurance, and protection planning',
    lessons: 5,
    duration: '30 min',
    level: 'Intermediate',
    topics: ['Life Insurance', 'Health Insurance', 'Term Plans', 'Premium Calculation', 'Claims Process'],
  },
  {
    id: 'digital-banking',
    title: 'Digital Banking',
    icon: Building2,
    color: 'from-pink-400 to-rose-600',
    description: 'Master online banking, mobile apps, UPI, and digital payments',
    lessons: 4,
    duration: '20 min',
    level: 'Beginner',
    topics: ['Internet Banking', 'Mobile Banking', 'UPI Payments', 'Security Tips'],
  },
  {
    id: 'financial-planning',
    title: 'Financial Planning',
    icon: GraduationCap,
    color: 'from-teal-400 to-green-600',
    description: 'Create budgets, set financial goals, and plan for your future',
    lessons: 6,
    duration: '45 min',
    level: 'Advanced',
    topics: ['Budgeting', 'Goal Setting', 'Emergency Fund', 'Retirement Planning', 'Tax Planning', 'Wealth Creation'],
  },
];

const aiSuggestions = [
  'Tell me about savings accounts',
  'How do credit cards work?',
  'What is a Fixed Deposit?',
  'Explain EMI calculation',
  'How to invest in mutual funds?',
  'Compare different loan types',
];

export function LearningModulesPage({ onNavigate }: LearningModulesPageProps) {
  const [showAIAssistant, setShowAIAssistant] = React.useState(false);
  const [messages, setMessages] = React.useState<Array<{role: 'user' | 'ai', text: string}>>([
    { role: 'ai', text: 'Hello! 👋 I\'m your ICICI Learning Assistant. I can help you understand banking concepts and guide you to the right learning modules. What would you like to learn about today?' }
  ]);
  const [inputMessage, setInputMessage] = React.useState('');
  const [selectedModule, setSelectedModule] = React.useState<string | null>(null);

  const handleSendMessage = (message?: string) => {
    const textToSend = message || inputMessage;
    if (!textToSend.trim()) return;

    setMessages(prev => [...prev, { role: 'user', text: textToSend }]);
    setInputMessage('');

    // Simulate AI response
    setTimeout(() => {
      const response = getAIResponse(textToSend);
      setMessages(prev => [...prev, { role: 'ai', text: response }]);
    }, 1000);
  };

  const getAIResponse = (userMessage: string) => {
    const lowerMessage = userMessage.toLowerCase();
    
    if (lowerMessage.includes('saving') || lowerMessage.includes('savings account')) {
      return '💰 Savings Account is perfect for keeping your money safe and earning interest! Key benefits include:\n\n• Safe deposit with guaranteed interest\n• Easy access to funds\n• Online and mobile banking\n• ATM withdrawals\n\nWould you like to start the "Savings Account" module? It\'s a 30-minute beginner course with 5 lessons!';
    } else if (lowerMessage.includes('credit card') || lowerMessage.includes('card')) {
      return '💳 Credit Cards offer convenient purchasing power and rewards! Important aspects:\n\n• Build credit score\n• Earn rewards and cashback\n• Interest-free period of 21-30 days\n• EMI options available\n\nI recommend the "Credit Cards" module - it\'s 40 minutes and covers everything from card types to credit scores!';
    } else if (lowerMessage.includes('fd') || lowerMessage.includes('fixed deposit')) {
      return '📈 Fixed Deposit (FD) offers guaranteed returns! Benefits include:\n\n• Fixed interest rate\n• Flexible tenure (7 days to 10 years)\n• Higher interest than savings\n• Loan against FD available\n\nCheck out our "Fixed Deposit (FD)" module - 25 minutes, 4 lessons for beginners!';
    } else if (lowerMessage.includes('emi') || lowerMessage.includes('loan')) {
      return '💵 EMI (Equated Monthly Installment) makes big purchases manageable! Key points:\n\n• Fixed monthly payment\n• Interest + Principal repayment\n• Various loan types available\n• Calculate before borrowing\n\nOur "Loans & EMI" module is perfect - 35 minutes, intermediate level!';
    } else if (lowerMessage.includes('invest') || lowerMessage.includes('mutual fund')) {
      return '📊 Investments help grow your wealth! Options include:\n\n• Mutual Funds - Diversified portfolios\n• SIP - Systematic Investment Plan\n• Stocks - Equity markets\n• Risk and return balance\n\nThe "Investment Basics" module covers all this in 50 minutes!';
    } else {
      return '🤔 I can help you with:\n\n• Savings Accounts\n• Fixed Deposits\n• Credit Cards\n• Loans & EMI\n• Investments\n• Insurance\n• Digital Banking\n• Financial Planning\n\nJust ask me about any topic, and I\'ll guide you to the right learning module!';
    }
  };

  const handleModuleClick = (moduleId: string) => {
    setSelectedModule(moduleId);
  };

  const closeModuleDetail = () => {
    setSelectedModule(null);
  };

  const selectedModuleData = learningModules.find(m => m.id === selectedModule);

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50">
      {/* Header */}
      <div className="bg-gradient-to-r from-[#F37021] to-[#7A1E1E] text-white p-4 shadow-lg">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <Button
            onClick={() => onNavigate('home')}
            variant="ghost"
            className="text-white hover:bg-white/20"
          >
            <ArrowLeft className="mr-2" /> Back to Home
          </Button>
          <h1 className="text-2xl">📚 Learning Modules</h1>
          <div className="w-24"></div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto p-6">
        {/* Welcome Banner */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-gradient-to-r from-purple-600 to-pink-600 rounded-3xl shadow-2xl p-8 mb-8 text-white text-center relative overflow-hidden"
        >
          <div className="absolute inset-0 opacity-20">
            <BookOpen className="absolute top-4 right-4" size={120} />
          </div>
          <div className="relative z-10">
            <GraduationCap className="mx-auto mb-4" size={64} />
            <h2 className="text-4xl mb-3">Master Banking & Finance</h2>
            <p className="text-purple-100 text-lg max-w-2xl mx-auto">
              Explore comprehensive learning modules designed to enhance your financial knowledge
            </p>
          </div>
        </motion.div>

        {/* Learning Modules Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
          {learningModules.map((module, index) => (
            <motion.div
              key={module.id}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: index * 0.1 }}
              whileHover={{ scale: 1.03, y: -5 }}
              onClick={() => handleModuleClick(module.id)}
              className="cursor-pointer"
            >
              <div className="bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-shadow p-6 h-full">
                <div className={`bg-gradient-to-br ${module.color} w-14 h-14 rounded-2xl flex items-center justify-center mb-4 shadow-lg`}>
                  <module.icon className="text-white" size={28} />
                </div>

                <h3 className="text-xl text-[#7A1E1E] mb-2">{module.title}</h3>
                <p className="text-gray-600 text-sm mb-4">{module.description}</p>

                <div className="flex flex-wrap gap-2 mb-4">
                  <Badge variant="outline" className="border-[#F37021] text-[#F37021]">
                    {module.lessons} Lessons
                  </Badge>
                  <Badge variant="outline" className="border-purple-600 text-purple-600">
                    {module.duration}
                  </Badge>
                  <Badge variant="outline" className="border-gray-400 text-gray-600">
                    {module.level}
                  </Badge>
                </div>

                <Button className="w-full bg-gradient-to-r from-[#F37021] to-[#7A1E1E] hover:opacity-90 text-white">
                  Start Learning
                </Button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* AI Assistant Button */}
      <motion.button
        onClick={() => setShowAIAssistant(true)}
        className="fixed bottom-8 right-8 bg-gradient-to-r from-[#F37021] to-[#7A1E1E] text-white w-16 h-16 rounded-full shadow-2xl flex items-center justify-center hover:scale-110 transition-transform z-40"
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.95 }}
      >
        <MessageCircle size={28} />
      </motion.button>

      {/* AI Assistant Chat */}
      <AnimatePresence>
        {showAIAssistant && (
          <motion.div
            initial={{ opacity: 0, y: 100 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 100 }}
            className="fixed bottom-8 right-8 w-96 bg-white rounded-3xl shadow-2xl z-50 overflow-hidden"
          >
            {/* Header */}
            <div className="bg-gradient-to-r from-[#F37021] to-[#7A1E1E] text-white p-4 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="bg-white/20 backdrop-blur-sm w-10 h-10 rounded-full flex items-center justify-center">
                  <Sparkles size={20} />
                </div>
                <div>
                  <h3>AI Learning Assistant</h3>
                  <p className="text-xs text-orange-100">Ask me anything!</p>
                </div>
              </div>
              <button
                onClick={() => setShowAIAssistant(false)}
                className="hover:bg-white/20 p-2 rounded-lg transition-colors"
              >
                <X size={20} />
              </button>
            </div>

            {/* Messages */}
            <ScrollArea className="h-96 p-4">
              <div className="space-y-4">
                {messages.map((msg, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
                  >
                    <div
                      className={`max-w-[80%] p-3 rounded-2xl ${
                        msg.role === 'user'
                          ? 'bg-gradient-to-r from-[#F37021] to-[#7A1E1E] text-white'
                          : 'bg-gray-100 text-gray-800'
                      }`}
                    >
                      <p className="text-sm whitespace-pre-line">{msg.text}</p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </ScrollArea>

            {/* Quick Suggestions */}
            <div className="px-4 py-2 bg-gray-50 border-t">
              <p className="text-xs text-gray-500 mb-2">Quick suggestions:</p>
              <div className="flex gap-2 overflow-x-auto pb-2">
                {aiSuggestions.slice(0, 3).map((suggestion, index) => (
                  <button
                    key={index}
                    onClick={() => handleSendMessage(suggestion)}
                    className="bg-white border border-gray-200 px-3 py-1 rounded-full text-xs hover:bg-orange-50 hover:border-[#F37021] transition-colors whitespace-nowrap"
                  >
                    {suggestion}
                  </button>
                ))}
              </div>
            </div>

            {/* Input */}
            <div className="p-4 border-t flex gap-2">
              <Input
                placeholder="Ask about any banking topic..."
                value={inputMessage}
                onChange={(e) => setInputMessage(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
                className="flex-1"
              />
              <Button
                onClick={() => handleSendMessage()}
                className="bg-[#F37021] hover:bg-[#d95f1a]"
              >
                <Send size={18} />
              </Button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Module Detail Modal */}
      <AnimatePresence>
        {selectedModule && selectedModuleData && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4"
            onClick={closeModuleDetail}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-white rounded-3xl shadow-2xl p-8 max-w-2xl w-full max-h-[90vh] overflow-y-auto"
            >
              <div className="flex items-start justify-between mb-6">
                <div className="flex items-center gap-4">
                  <div className={`bg-gradient-to-br ${selectedModuleData.color} w-16 h-16 rounded-2xl flex items-center justify-center shadow-lg`}>
                    <selectedModuleData.icon className="text-white" size={32} />
                  </div>
                  <div>
                    <h2 className="text-3xl text-[#7A1E1E]">{selectedModuleData.title}</h2>
                    <p className="text-gray-600">{selectedModuleData.description}</p>
                  </div>
                </div>
                <button onClick={closeModuleDetail} className="text-gray-400 hover:text-gray-600">
                  <X size={24} />
                </button>
              </div>

              <div className="grid grid-cols-3 gap-4 mb-6">
                <div className="bg-orange-50 rounded-xl p-4 text-center">
                  <p className="text-2xl text-[#F37021] mb-1">{selectedModuleData.lessons}</p>
                  <p className="text-sm text-gray-600">Lessons</p>
                </div>
                <div className="bg-purple-50 rounded-xl p-4 text-center">
                  <p className="text-2xl text-purple-600 mb-1">{selectedModuleData.duration}</p>
                  <p className="text-sm text-gray-600">Duration</p>
                </div>
                <div className="bg-blue-50 rounded-xl p-4 text-center">
                  <p className="text-2xl text-blue-600 mb-1">{selectedModuleData.level}</p>
                  <p className="text-sm text-gray-600">Level</p>
                </div>
              </div>

              <div className="mb-6">
                <h3 className="text-xl text-[#7A1E1E] mb-4">Topics Covered</h3>
                <div className="space-y-2">
                  {selectedModuleData.topics.map((topic, index) => (
                    <div key={index} className="flex items-center gap-3 bg-gray-50 p-3 rounded-xl">
                      <CheckCircle className="text-green-600" size={20} />
                      <span className="text-gray-700">{topic}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="bg-gradient-to-r from-orange-50 to-purple-50 rounded-2xl p-6 mb-6">
                <h4 className="text-[#7A1E1E] mb-2">What You'll Learn</h4>
                <p className="text-gray-600 text-sm">
                  This comprehensive module will help you understand all aspects of {selectedModuleData.title.toLowerCase()}. 
                  You'll gain practical knowledge through interactive lessons, quizzes, and real-world examples.
                </p>
              </div>

              <Button
                className="w-full bg-gradient-to-r from-[#F37021] to-[#7A1E1E] hover:opacity-90 text-white py-6 text-lg"
                onClick={() => {/* Start the module */}}
              >
                <GraduationCap className="mr-2" size={24} />
                Start This Module
              </Button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
