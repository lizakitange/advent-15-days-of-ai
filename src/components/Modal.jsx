import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const Modal = ({ lesson, onClose, onMarkComplete, isCompleted }) => {
  if (!lesson) return null;

  const getAIQColor = (aiq) => {
    switch (aiq) {
      case 'Mindset':
        return '#FF4438';
      case 'Usage':
        return '#FF6B5E';
      case 'Impact':
        return '#FF8A80';
      default:
        return '#FF4438';
    }
  };

  // Day-specific emoji mappings (same as DayCard)
  const dayEmojis = {
    1: '📝', 2: '💡', 3: '🎤', 4: '📚', 5: '🔧',
    6: '📊', 7: '📈', 8: '🗺️', 9: '🤖', 10: '⚡',
    11: '🏗️', 12: '✈️', 13: '🚀', 14: '💫', 15: '🎉'
  };

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 bg-black bg-opacity-70 flex items-center justify-center z-50 p-5"
        onClick={onClose}
      >
        <motion.div
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 0.9, opacity: 0 }}
          transition={{ type: "spring", duration: 0.3 }}
          className="bg-off-white rounded-xl border-3 border-black max-w-[700px] w-full max-h-[90vh] overflow-auto relative"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23000000' fill-opacity='0.02'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`
          }}
          onClick={(e) => e.stopPropagation()}
        >
          {/* Close Button */}
          <button
            onClick={onClose}
            className="absolute top-5 right-5 bg-transparent border-none text-[32px] cursor-pointer text-black font-bold leading-none p-0 w-10 h-10 flex items-center justify-center transition-colors hover:text-primary-red"
          >
            ×
          </button>

          <div className="p-10">
            {/* Hero Illustration */}
            <div className="w-[200px] h-[200px] mx-auto mb-8 border-3 border-black rounded-xl flex items-center justify-center bg-white text-[80px]">
              {dayEmojis[lesson.day]}
            </div>

            {/* Day & Title */}
            <div className="font-sora text-5xl font-extrabold text-black mb-2.5 text-center">
              Day {lesson.day}
            </div>

            <h2 className="font-sora text-[32px] font-bold text-black mb-5 text-center leading-tight">
              {lesson.title}
            </h2>

            {/* Framework Badge */}
            {lesson.framework && (
              <div className="inline-block bg-primary-red text-white text-sm font-semibold px-4 py-2 rounded-[20px] border-2 border-black mb-5">
                Framework: {lesson.framework}
              </div>
            )}

            {/* I Can Statement */}
            <div className="font-edu text-xl text-gray-800 mb-8 italic leading-relaxed p-5 bg-white border-2 border-black rounded-lg">
              "{lesson.iCan}"
            </div>

            {/* Artifact */}
            <div className="mb-5">
              <div className="font-sora text-sm font-bold text-black mb-2 uppercase tracking-wider">
                You'll Create:
              </div>
              <div className="font-inter text-base text-black leading-relaxed">
                {lesson.artifact}
              </div>
            </div>

            {/* AIQ Badge */}
            <div
              className="inline-block text-white text-xs font-semibold px-3 py-1.5 rounded-2xl border-2 border-black mb-8"
              style={{ backgroundColor: getAIQColor(lesson.aiq) }}
            >
              AIQ: {lesson.aiq}
            </div>

            {/* Action Buttons */}
            <div className="space-y-3">
              {/* Start Lesson Button */}
              <button
                className="w-full bg-primary-red text-white font-sora text-lg font-bold py-4 px-8 border-3 border-black rounded-lg cursor-pointer transition-all shadow-[4px_4px_0_#000] hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-[2px_2px_0_#000]"
                onClick={() => {
                  // In production, this would link to the actual lesson content
                  alert(`Starting Day ${lesson.day}: ${lesson.title}\n\nIn production, this would redirect to the lesson content.`);
                }}
              >
                Start Lesson →
              </button>

              {/* Mark Complete Button */}
              {!isCompleted && (
                <button
                  className="w-full bg-white text-black font-sora text-base font-semibold py-3 px-6 border-2 border-black rounded-lg cursor-pointer transition-all hover:bg-gray-100"
                  onClick={() => {
                    onMarkComplete(lesson.day);
                    onClose();
                  }}
                >
                  Mark as Complete ✓
                </button>
              )}

              {isCompleted && (
                <div className="w-full text-center py-3 text-green-600 font-semibold">
                  ✓ Completed
                </div>
              )}
            </div>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
};

export default Modal;
