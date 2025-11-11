import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Coins, Heart, Trophy, RotateCcw, Sparkles } from 'lucide-react';
import { Button } from '../ui/button';

interface Card {
  id: number;
  term: string;
  match: string;
  isFlipped: boolean;
  isMatched: boolean;
}

interface MemoryMatchGameProps {
  onGameEnd: (score: number) => void;
}

const bankingPairs = [
  { term: '💰 Savings Account', match: 'Earns interest daily' },
  { term: '💳 Credit Card', match: 'Revolving credit limit' },
  { term: '🏦 Fixed Deposit', match: 'Guaranteed returns' },
  { term: '📊 Mutual Funds', match: 'Diversified portfolio' },
  { term: '🔒 EMI', match: 'Equated Monthly Installment' },
  { term: '🎯 CIBIL Score', match: 'Credit worthiness 300-900' },
  { term: '💎 KYC', match: 'Know Your Customer' },
  { term: '⚡ UPI', match: 'Unified Payments Interface' },
  { term: '🏠 Home Loan', match: 'Property financing' },
  { term: '🚗 Auto Loan', match: 'Vehicle purchase finance' },
  { term: '💼 SIP', match: 'Systematic Investment Plan' },
  { term: '🛡️ Term Insurance', match: 'Life protection coverage' },
];

export function MemoryMatchGame({ onGameEnd }: MemoryMatchGameProps) {
  const [cards, setCards] = React.useState<Card[]>([]);
  const [flippedIndices, setFlippedIndices] = React.useState<number[]>([]);
  const [score, setScore] = React.useState(0);
  const [moves, setMoves] = React.useState(0);
  const [matches, setMatches] = React.useState(0);
  const [timeLeft, setTimeLeft] = React.useState(120);
  const [isPlaying, setIsPlaying] = React.useState(false);
  const [streak, setStreak] = React.useState(0);

  React.useEffect(() => {
    initializeGame();
  }, []);

  React.useEffect(() => {
    if (!isPlaying || timeLeft <= 0) return;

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
  }, [isPlaying, timeLeft]);

  const initializeGame = () => {
    // Select 8 random pairs
    const selectedPairs = [...bankingPairs]
      .sort(() => Math.random() - 0.5)
      .slice(0, 8);

    const shuffledCards: Card[] = [];
    selectedPairs.forEach((pair, index) => {
      shuffledCards.push({
        id: index * 2,
        term: pair.term,
        match: pair.match,
        isFlipped: false,
        isMatched: false,
      });
      shuffledCards.push({
        id: index * 2 + 1,
        term: pair.match,
        match: pair.term,
        isFlipped: false,
        isMatched: false,
      });
    });

    // Shuffle
    for (let i = shuffledCards.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [shuffledCards[i], shuffledCards[j]] = [shuffledCards[j], shuffledCards[i]];
    }

    setCards(shuffledCards);
    setScore(0);
    setMoves(0);
    setMatches(0);
    setTimeLeft(120);
    setFlippedIndices([]);
    setStreak(0);
    setIsPlaying(true);
  };

  const handleCardClick = (index: number) => {
    if (!isPlaying || flippedIndices.length === 2 || cards[index].isFlipped || cards[index].isMatched) {
      return;
    }

    const newFlipped = [...flippedIndices, index];
    setFlippedIndices(newFlipped);

    const newCards = [...cards];
    newCards[index].isFlipped = true;
    setCards(newCards);

    if (newFlipped.length === 2) {
      setMoves(prev => prev + 1);
      const [first, second] = newFlipped;
      const firstCard = newCards[first];
      const secondCard = newCards[second];

      // Check if match
      if (firstCard.term === secondCard.match || firstCard.match === secondCard.term) {
        // Match found!
        setTimeout(() => {
          const matchedCards = [...newCards];
          matchedCards[first].isMatched = true;
          matchedCards[second].isMatched = true;
          setCards(matchedCards);
          setMatches(prev => prev + 1);
          setStreak(prev => prev + 1);
          
          const basePoints = 100;
          const streakBonus = streak * 25;
          const timeBonus = timeLeft > 60 ? 50 : 0;
          const totalPoints = basePoints + streakBonus + timeBonus;
          
          setScore(prev => prev + totalPoints);
          setFlippedIndices([]);

          // Check if all matched
          if (matchedCards.every(c => c.isMatched)) {
            setTimeout(() => {
              setIsPlaying(false);
              const finalScore = score + totalPoints + (timeLeft * 10);
              onGameEnd(finalScore);
            }, 500);
          }
        }, 600);
      } else {
        // No match
        setStreak(0);
        setTimeout(() => {
          const resetCards = [...newCards];
          resetCards[first].isFlipped = false;
          resetCards[second].isFlipped = false;
          setCards(resetCards);
          setFlippedIndices([]);
        }, 1200);
      }
    }
  };

  return (
    <div className="h-full flex flex-col">
      {/* Game Stats */}
      <div className="flex justify-between items-center mb-4 flex-wrap gap-3">
        <div className="flex items-center gap-3">
          <div className="bg-gradient-to-r from-yellow-400 to-yellow-600 rounded-xl px-4 py-2 shadow-lg flex items-center gap-2">
            <Coins className="text-white" size={20} />
            <span className="text-white">{score}</span>
          </div>
          <div className="bg-white rounded-xl px-4 py-2 shadow-lg border-2 border-purple-200">
            <span className="text-sm text-gray-700">Matches: {matches}/8</span>
          </div>
        </div>

        <div className="flex items-center gap-3">
          {streak > 1 && (
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              className="bg-gradient-to-r from-orange-400 to-red-500 text-white rounded-xl px-4 py-2 shadow-lg"
            >
              🔥 {streak}x Streak!
            </motion.div>
          )}
          <div className="bg-white rounded-xl px-4 py-2 shadow-lg border-2 border-blue-200">
            <span className="text-sm text-gray-700">Moves: {moves}</span>
          </div>
          <div className={`rounded-xl px-4 py-2 shadow-lg border-2 ${
            timeLeft < 30 ? 'bg-red-100 border-red-300 text-red-700' : 'bg-white border-green-300 text-gray-700'
          }`}>
            <span className="text-sm">⏰ {timeLeft}s</span>
          </div>
        </div>
      </div>

      {/* Cards Grid */}
      <div className="grid grid-cols-4 gap-4 flex-1 mb-4">
        {cards.map((card, index) => (
          <motion.div
            key={card.id}
            onClick={() => handleCardClick(index)}
            className="cursor-pointer"
            whileHover={{ scale: isPlaying && !card.isFlipped && !card.isMatched ? 1.05 : 1 }}
            whileTap={{ scale: isPlaying && !card.isFlipped && !card.isMatched ? 0.95 : 1 }}
          >
            <motion.div
              className="relative h-full min-h-[120px]"
              initial={false}
              animate={{ rotateY: card.isFlipped || card.isMatched ? 180 : 0 }}
              transition={{ duration: 0.4, ease: 'easeInOut' }}
              style={{ transformStyle: 'preserve-3d' }}
            >
              {/* Front */}
              <div
                className="absolute inset-0 bg-gradient-to-br from-[#F37021] via-[#F37021] to-[#7A1E1E] rounded-2xl shadow-xl flex flex-col items-center justify-center border-4 border-white"
                style={{ backfaceVisibility: 'hidden' }}
              >
                <span className="text-5xl mb-2">🏦</span>
                <span className="text-white text-xs">ICICI Bank</span>
              </div>

              {/* Back */}
              <div
                className={`absolute inset-0 ${
                  card.isMatched 
                    ? 'bg-gradient-to-br from-green-400 to-green-600' 
                    : 'bg-gradient-to-br from-white to-gray-50'
                } rounded-2xl shadow-xl flex items-center justify-center p-3 text-center border-4 ${
                  card.isMatched ? 'border-green-200' : 'border-purple-200'
                }`}
                style={{
                  backfaceVisibility: 'hidden',
                  transform: 'rotateY(180deg)',
                }}
              >
                {card.isMatched && (
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    className="absolute top-2 right-2 bg-white rounded-full p-1"
                  >
                    ✅
                  </motion.div>
                )}
                <span className={`${
                  card.isMatched ? 'text-white text-base' : 'text-gray-800 text-sm'
                } break-words leading-tight`}>
                  {card.term}
                </span>
              </div>
            </motion.div>
          </motion.div>
        ))}
      </div>

      {/* Game Info & Restart */}
      <div className="flex justify-between items-center bg-gradient-to-r from-purple-50 to-pink-50 rounded-2xl p-4 border-2 border-purple-200">
        <div className="flex items-center gap-2 text-sm text-gray-700">
          <Sparkles className="text-purple-600" size={18} />
          <span>Match banking terms with their definitions!</span>
        </div>
        <Button
          onClick={initializeGame}
          className="bg-gradient-to-r from-[#F37021] to-[#7A1E1E] hover:opacity-90 text-white"
        >
          <RotateCcw className="mr-2" size={18} />
          New Game
        </Button>
      </div>
    </div>
  );
}
