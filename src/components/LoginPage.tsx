import React from 'react';
import { motion } from 'motion/react';
import { IndianRupee, CreditCard, TrendingUp, Lock, Mail } from 'lucide-react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';

interface LoginPageProps {
  onNavigate: (page: string) => void;
}

export function LoginPage({ onNavigate }: LoginPageProps) {
  const [email, setEmail] = React.useState('');
  const [password, setPassword] = React.useState('');

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    onNavigate('home');
  };

  const floatingIcons = [
    { Icon: IndianRupee, delay: 0, x: 100, y: 100 },
    { Icon: CreditCard, delay: 1, x: 300, y: 200 },
    { Icon: TrendingUp, delay: 2, x: 200, y: 300 },
    { Icon: IndianRupee, delay: 1.5, x: 400, y: 150 },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 via-white to-orange-100 relative overflow-hidden flex items-center justify-center">
      {/* Floating Background Icons */}
      {floatingIcons.map((item, index) => (
        <motion.div
          key={index}
          className="absolute text-orange-200 opacity-30"
          initial={{ x: item.x, y: item.y, scale: 0.8 }}
          animate={{
            y: [item.y, item.y - 30, item.y],
            scale: [0.8, 1, 0.8],
          }}
          transition={{
            duration: 3,
            delay: item.delay,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        >
          <item.Icon size={48} />
        </motion.div>
      ))}

      {/* Abstract Wave Background */}
      <div className="absolute inset-0 opacity-10">
        <svg className="w-full h-full" viewBox="0 0 1440 800" fill="none">
          <path
            d="M0,400 Q360,300 720,400 T1440,400 L1440,800 L0,800 Z"
            fill="#F37021"
          />
          <path
            d="M0,500 Q360,450 720,500 T1440,500 L1440,800 L0,800 Z"
            fill="#7A1E1E"
          />
        </svg>
      </div>

      {/* Login Card */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="bg-white rounded-3xl shadow-2xl p-8 md:p-12 w-full max-w-md relative z-10 mx-4"
      >
        {/* Logo and Tagline */}
        <div className="text-center mb-8">
          <motion.div
            initial={{ scale: 0.8 }}
            animate={{ scale: 1 }}
            transition={{ duration: 0.5 }}
            className="inline-block"
          >
            <div className="bg-gradient-to-r from-[#F37021] to-[#7A1E1E] text-white px-8 py-3 rounded-xl mb-4">
              <h1 className="text-3xl">ICICI Bank</h1>
            </div>
          </motion.div>
          <p className="text-gray-600">Empower your finances through learning.</p>
        </div>

        {/* Login Form */}
        <form onSubmit={handleLogin} className="space-y-6">
          <div className="space-y-2">
            <Label htmlFor="email">Email / Username</Label>
            <div className="relative">
              <Mail className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
              <Input
                id="email"
                type="text"
                placeholder="Enter your email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="pl-10 py-6 rounded-xl border-gray-300 focus:border-[#F37021] focus:ring-[#F37021]"
              />
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="password">Password</Label>
            <div className="relative">
              <Lock className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
              <Input
                id="password"
                type="password"
                placeholder="Enter your password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="pl-10 py-6 rounded-xl border-gray-300 focus:border-[#F37021] focus:ring-[#F37021]"
              />
            </div>
          </div>

          <div className="text-right">
            <button
              type="button"
              className="text-[#F37021] hover:text-[#7A1E1E] transition-colors"
            >
              Forgot Password?
            </button>
          </div>

          <div className="space-y-3">
            <Button
              type="submit"
              className="w-full bg-[#F37021] hover:bg-[#d95f1a] text-white py-6 rounded-xl shadow-lg hover:shadow-xl transition-all"
            >
              Login
            </Button>

            <Button
              type="button"
              onClick={() => onNavigate('register')}
              variant="outline"
              className="w-full border-2 border-[#7A1E1E] text-[#7A1E1E] hover:bg-[#7A1E1E] hover:text-white py-6 rounded-xl transition-all"
            >
              Register
            </Button>
          </div>
        </form>
      </motion.div>
    </div>
  );
}
