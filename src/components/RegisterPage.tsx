import React from 'react';
import { motion } from 'motion/react';
import { User, Mail, Lock, CheckCircle, ArrowLeft } from 'lucide-react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Checkbox } from './ui/checkbox';
import { ImageWithFallback } from './figma/ImageWithFallback';

interface RegisterPageProps {
  onNavigate: (page: string) => void;
}

export function RegisterPage({ onNavigate }: RegisterPageProps) {
  const [formData, setFormData] = React.useState({
    fullName: '',
    email: '',
    password: '',
    confirmPassword: '',
    agreeTerms: false,
  });
  const [showSuccess, setShowSuccess] = React.useState(false);

  const handleRegister = (e: React.FormEvent) => {
    e.preventDefault();
    setShowSuccess(true);
    setTimeout(() => {
      onNavigate('home');
    }, 2000);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#F37021] via-orange-400 to-[#7A1E1E] relative overflow-hidden flex items-center justify-center p-4">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-20 left-10 w-64 h-64 bg-white rounded-full blur-3xl"></div>
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-white rounded-full blur-3xl"></div>
      </div>

      {/* Back Button */}
      <Button
        onClick={() => onNavigate('login')}
        variant="ghost"
        className="absolute top-8 left-8 text-white hover:bg-white/20 rounded-xl"
      >
        <ArrowLeft className="mr-2" /> Back
      </Button>

      <div className="w-full max-w-5xl relative z-10 grid md:grid-cols-2 gap-8 items-center">
        {/* Left Side - Illustration */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
          className="hidden md:flex flex-col items-center justify-center text-white space-y-6"
        >
          <div className="bg-white/10 backdrop-blur-md rounded-3xl p-8 border border-white/20">
            <ImageWithFallback
              src="https://images.unsplash.com/photo-1609741200064-2ef87d5eb200?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmaW5hbmNpYWwlMjBsZWFybmluZyUyMGVkdWNhdGlvbnxlbnwxfHx8fDE3NjIyMzkyMTJ8MA&ixlib=rb-4.1.0&q=80&w=1080"
              alt="Learning Illustration"
              className="w-full h-64 object-cover rounded-2xl"
            />
          </div>
          <div className="text-center">
            <h2 className="text-3xl mb-2">Join the Learning Revolution</h2>
            <p className="text-white/90">Master financial skills through gaming</p>
          </div>
        </motion.div>

        {/* Right Side - Form */}
        <motion.div
          initial={{ opacity: 0, x: 30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
          className="bg-white rounded-3xl shadow-2xl p-8 md:p-10"
        >
          <div className="mb-6">
            <h2 className="text-3xl text-[#7A1E1E] mb-2">Create Account</h2>
            <p className="text-gray-600">Start your learning journey today</p>
          </div>

          <form onSubmit={handleRegister} className="space-y-5">
            <div className="space-y-2">
              <Label htmlFor="fullName">Full Name</Label>
              <div className="relative">
                <User className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
                <Input
                  id="fullName"
                  type="text"
                  placeholder="Enter your full name"
                  value={formData.fullName}
                  onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                  className="pl-10 py-6 rounded-xl border-gray-300 focus:border-[#F37021] focus:ring-[#F37021]"
                  required
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="email">Email ID</Label>
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
                <Input
                  id="email"
                  type="email"
                  placeholder="your.email@example.com"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="pl-10 py-6 rounded-xl border-gray-300 focus:border-[#F37021] focus:ring-[#F37021]"
                  required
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
                  placeholder="Create a password"
                  value={formData.password}
                  onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                  className="pl-10 py-6 rounded-xl border-gray-300 focus:border-[#F37021] focus:ring-[#F37021]"
                  required
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="confirmPassword">Confirm Password</Label>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
                <Input
                  id="confirmPassword"
                  type="password"
                  placeholder="Re-enter password"
                  value={formData.confirmPassword}
                  onChange={(e) => setFormData({ ...formData, confirmPassword: e.target.value })}
                  className="pl-10 py-6 rounded-xl border-gray-300 focus:border-[#F37021] focus:ring-[#F37021]"
                  required
                />
              </div>
            </div>

            <div className="flex items-center space-x-2">
              <Checkbox
                id="terms"
                checked={formData.agreeTerms}
                onCheckedChange={(checked) => setFormData({ ...formData, agreeTerms: checked as boolean })}
                className="border-[#F37021]"
              />
              <label htmlFor="terms" className="text-sm text-gray-700">
                I agree to Terms & Conditions
              </label>
            </div>

            <Button
              type="submit"
              disabled={!formData.agreeTerms}
              className="w-full bg-[#F37021] hover:bg-[#d95f1a] text-white py-6 rounded-xl shadow-lg hover:shadow-xl transition-all disabled:opacity-50"
            >
              Create Account
            </Button>
          </form>

          {showSuccess && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="mt-6 bg-green-50 border border-green-200 rounded-xl p-4 flex items-center gap-3"
            >
              <CheckCircle className="text-green-600" size={24} />
              <div>
                <p className="text-green-800">Welcome to ICICI Gamified Learning!</p>
                <p className="text-green-600 text-sm">Redirecting to dashboard...</p>
              </div>
            </motion.div>
          )}
        </motion.div>
      </div>
    </div>
  );
}
