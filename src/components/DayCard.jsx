import React from 'react';
import { motion } from 'framer-motion';

const DayCard = ({ lesson, status, onClick }) => {
  const isLocked = status === 'locked';
  const isCurrent = status === 'current';
  const isCompleted = status === 'completed';
  const isUnlocked = status === 'unlocked';

  // Day-specific emoji mappings
  const dayEmojis = {
    1: '📝', 2: '💡', 3: '🎤', 4: '📚', 5: '🔧',
    6: '📊', 7: '📈', 8: '🗺️', 9: '🤖', 10: '⚡',
    11: '🏗️', 12: '✈️', 13: '🚀', 14: '💫', 15: '🎉'
  };

  return (
    <motion.div
      onClick={!isLocked ? onClick : undefined}
      className={`
        relative flex flex-col p-5 rounded-lg transition-all duration-300
        ${isLocked ? 'bg-card-gray opacity-60 cursor-not-allowed grayscale' : 'bg-white cursor-pointer hover:shadow-lg'}
        ${isCurrent ? 'border-4 border-primary-red' : 'border-2 border-black'}
      `}
      style={{ aspectRatio: '5/6' }}
      whileHover={!isLocked ? { scale: 1.02 } : {}}
      animate={isCurrent ? {
        scale: [1, 1.02, 1],
      } : {}}
      transition={isCurrent ? {
        duration: 2,
        repeat: Infinity,
        ease: "easeInOut"
      } : {}}
    >
      {/* Day Number */}
      <div className={`font-sora text-[32px] font-extrabold mb-2.5 ${isCurrent ? 'text-primary-red' : 'text-black'}`}>
        {lesson.day}
      </div>

      {/* Illustration Placeholder */}
      <div className="flex-1 flex items-center justify-center mb-4 relative">
        <div className={`
          w-20 h-20 border-2 border-black rounded-full flex items-center justify-center text-4xl
          ${isLocked ? 'opacity-50' : ''}
        `}>
          {isLocked ? '🔒' : dayEmojis[lesson.day]}
        </div>
      </div>

      {/* Title */}
      <div className="font-inter text-[13px] font-semibold text-black leading-tight mb-2 min-h-[35px]">
        {lesson.title}
      </div>

      {/* Framework Badge */}
      {lesson.framework && !isLocked && (
        <div className="inline-block bg-primary-red text-white text-[10px] font-semibold px-2 py-1 rounded-xl border border-black mb-2 self-start">
          {lesson.framework}
        </div>
      )}

      {/* Time */}
      <div className="text-[11px] text-text-gray font-inter">
        ~15 min
      </div>

      {/* Checkmark for completed */}
      {isCompleted && (
        <div className="absolute top-4 right-4 w-6 h-6 bg-primary-red rounded-full flex items-center justify-center border-2 border-black">
          <span className="text-white text-sm font-bold">✓</span>
        </div>
      )}

      {/* Red star for current day */}
      {isCurrent && (
        <motion.div
          className="absolute top-2.5 right-2.5 text-2xl"
          animate={{ rotate: [0, 10, -10, 0] }}
          transition={{ duration: 1, repeat: Infinity }}
        >
          ⭐
        </motion.div>
      )}
    </motion.div>
  );
};

export default DayCard;
