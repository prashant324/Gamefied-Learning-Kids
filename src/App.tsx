import React from 'react';
import { LoginPage } from './components/LoginPage';
import { RegisterPage } from './components/RegisterPage';
import { HomePage } from './components/HomePage';
import { GameZonePage } from './components/GameZonePage';
import { QuizArenaPage } from './components/QuizArenaPage';
import { LeaderboardPage } from './components/LeaderboardPage';
import { ProfilePage } from './components/ProfilePage';
import { LogoutModal } from './components/LogoutModal';
import { LearningModulesPage } from './components/LearningModulesPage';
import { RewardShopPage } from './components/RewardShopPage';
import { Toaster } from './components/ui/sonner';

type Page = 'login' | 'register' | 'home' | 'game' | 'quiz' | 'leaderboard' | 'profile' | 'logout' | 'learning' | 'shop';

export default function App() {
  const [currentPage, setCurrentPage] = React.useState<Page>('login');
  const [userName, setUserName] = React.useState('Learner');
  const [userCoins, setUserCoins] = React.useState(5000); // Starting coins

  const handleNavigate = (page: Page) => {
    setCurrentPage(page);
  };

  const handleCancelLogout = () => {
    setCurrentPage('profile');
  };

  const handlePurchase = (cost: number) => {
    setUserCoins(prev => prev - cost);
  };

  // Load coins from localStorage on mount
  React.useEffect(() => {
    const savedCoins = localStorage.getItem('userCoins');
    if (savedCoins) {
      setUserCoins(parseInt(savedCoins));
    }
  }, []);

  // Save coins to localStorage whenever they change
  React.useEffect(() => {
    localStorage.setItem('userCoins', userCoins.toString());
  }, [userCoins]);

  return (
    <div className="app-container">
      {currentPage === 'login' && (
        <LoginPage onNavigate={handleNavigate} />
      )}
      
      {currentPage === 'register' && (
        <RegisterPage onNavigate={handleNavigate} />
      )}
      
      {currentPage === 'home' && (
        <HomePage onNavigate={handleNavigate} userName={userName} />
      )}
      
      {currentPage === 'learning' && (
        <LearningModulesPage onNavigate={handleNavigate} />
      )}
      
      {currentPage === 'game' && (
        <GameZonePage onNavigate={handleNavigate} />
      )}
      
      {currentPage === 'quiz' && (
        <QuizArenaPage onNavigate={handleNavigate} />
      )}
      
      {currentPage === 'leaderboard' && (
        <LeaderboardPage onNavigate={handleNavigate} />
      )}
      
      {currentPage === 'profile' && (
        <ProfilePage onNavigate={handleNavigate} userName={userName} />
      )}
      
      {currentPage === 'shop' && (
        <RewardShopPage onNavigate={handleNavigate} userCoins={userCoins} onPurchase={handlePurchase} />
      )}
      
      {currentPage === 'logout' && (
        <LogoutModal onNavigate={handleNavigate} onCancel={handleCancelLogout} />
      )}

      <Toaster />
    </div>
  );
}
