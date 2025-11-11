import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { LogOut, X } from 'lucide-react';
import { Button } from './ui/button';

interface LogoutModalProps {
  onNavigate: (page: string) => void;
  onCancel: () => void;
}

export function LogoutModal({ onNavigate, onCancel }: LogoutModalProps) {
  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4"
        onClick={onCancel}
      >
        {/* ICICI Logo Watermark */}
        <div className="absolute inset-0 flex items-center justify-center opacity-5 pointer-events-none">
          <div className="text-9xl text-white">ICICI Bank</div>
        </div>

        <motion.div
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 0.9, opacity: 0 }}
          transition={{ type: 'spring', stiffness: 300, damping: 30 }}
          onClick={(e) => e.stopPropagation()}
          className="bg-white rounded-3xl shadow-2xl p-8 max-w-md w-full relative"
        >
          {/* Close Button */}
          <button
            onClick={onCancel}
            className="absolute top-4 right-4 text-gray-400 hover:text-gray-600 transition-colors"
          >
            <X size={24} />
          </button>

          {/* Icon */}
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.1, type: 'spring', stiffness: 200 }}
            className="bg-gradient-to-br from-[#F37021] to-[#7A1E1E] w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6"
          >
            <LogOut className="text-white" size={36} />
          </motion.div>

          {/* Content */}
          <div className="text-center mb-8">
            <h2 className="text-3xl text-[#7A1E1E] mb-3">Logout</h2>
            <p className="text-gray-600">
              Are you sure you want to logout?
            </p>
            <p className="text-gray-500 text-sm mt-2">
              Your progress has been saved automatically.
            </p>
          </div>

          {/* Buttons */}
          <div className="flex gap-4">
            <Button
              onClick={onCancel}
              variant="outline"
              className="flex-1 border-2 border-gray-300 text-gray-700 hover:bg-gray-100 py-6 rounded-xl"
            >
              Cancel
            </Button>
            <Button
              onClick={() => onNavigate('login')}
              className="flex-1 bg-[#F37021] hover:bg-[#d95f1a] text-white py-6 rounded-xl shadow-lg"
            >
              Logout
            </Button>
          </div>

          {/* Footer Message */}
          <div className="mt-6 text-center">
            <p className="text-sm text-gray-500">
              Thank you for learning with ICICI Bank! 🎓
            </p>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}
