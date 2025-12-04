import React, { useState, useEffect } from 'react';
import Header from './Header';
import DayCard from './DayCard';
import Modal from './Modal';
import { lessons } from '../data/lessons';
import {
  getCurrentDay,
  getCompletedDays,
  markDayComplete,
  getDayStatus,
  isDemoMode
} from '../utils/unlockLogic';

const AdventCalendar = () => {
  const [selectedDay, setSelectedDay] = useState(null);
  const [completedDays, setCompletedDays] = useState([]);
  const [demoMode, setDemoMode] = useState(false);

  useEffect(() => {
    // Load completed days from localStorage on mount
    setCompletedDays(getCompletedDays());
    setDemoMode(isDemoMode());
  }, []);

  const handleMarkComplete = (dayNumber) => {
    const updated = markDayComplete(dayNumber);
    setCompletedDays(updated);
  };

  const handleCardClick = (lesson) => {
    setSelectedDay(lesson);
  };

  // Group lessons by week
  const weeks = [
    {
      title: 'Week 1: Foundations',
      lessons: lessons.slice(0, 5)
    },
    {
      title: 'Week 2: Analysis & Automation',
      lessons: lessons.slice(5, 10)
    },
    {
      title: 'Week 3: Building & Shipping',
      lessons: lessons.slice(10, 15)
    }
  ];

  // Decorative SVG for week dividers
  const WeekDivider = ({ variant = 1 }) => {
    const variants = [
      <svg width="100" height="20" className="mt-1.5">
        <path d="M 0 10 Q 25 5 50 10 T 100 10" stroke="#FF4438" strokeWidth="2" fill="none" />
        <circle cx="20" cy="8" r="4" fill="#FF4438" />
        <path d="M 40 15 L 45 10 L 40 5" stroke="#000" strokeWidth="2" fill="none" strokeLinecap="round" />
        <circle cx="70" cy="12" r="3" fill="#000" />
      </svg>,
      <svg width="100" height="20" className="mt-1.5">
        <path d="M 0 10 Q 25 5 50 10 T 100 10" stroke="#FF4438" strokeWidth="2" fill="none" />
        <circle cx="30" cy="7" r="3" fill="#000" />
        <circle cx="60" cy="13" r="4" fill="#FF4438" />
      </svg>,
      <svg width="100" height="20" className="mt-1.5">
        <path d="M 0 10 Q 25 5 50 10 T 100 10" stroke="#FF4438" strokeWidth="2" fill="none" />
        <path d="M 15 8 L 20 13 L 25 8" stroke="#FF4438" strokeWidth="2" fill="none" strokeLinecap="round" />
        <circle cx="50" cy="10" r="4" fill="#000" />
        <circle cx="80" cy="8" r="3" fill="#FF4438" />
      </svg>
    ];
    return variants[variant - 1];
  };

  return (
    <div
      className="min-h-screen bg-off-white font-inter py-10 px-5"
      style={{
        backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23000000' fill-opacity='0.02'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`
      }}
    >
      {/* Header */}
      <Header completionCount={completedDays.length} demoMode={demoMode} />

      {/* Calendar Grid */}
      <div className="max-w-[1200px] mx-auto px-5">
        {weeks.map((week, weekIndex) => (
          <div key={weekIndex} className="mb-20">
            {/* Week Header */}
            <div className="flex items-center mb-8">
              <h2 className="font-sora text-xl font-bold mr-4">
                {week.title}
              </h2>
              <WeekDivider variant={weekIndex + 1} />
            </div>

            {/* Days Grid */}
            <div className="grid grid-cols-5 gap-5">
              {week.lessons.map((lesson) => {
                const status = getDayStatus(lesson.day, completedDays, demoMode);
                return (
                  <DayCard
                    key={lesson.day}
                    lesson={lesson}
                    status={status}
                    onClick={() => handleCardClick(lesson)}
                  />
                );
              })}
            </div>
          </div>
        ))}
      </div>

      {/* Celebration Message for Completion */}
      {completedDays.length === 15 && (
        <div className="max-w-[1200px] mx-auto px-5 mt-12">
          <div className="bg-white border-3 border-black rounded-xl p-8 text-center shadow-lg">
            <div className="text-6xl mb-4">🎉</div>
            <h2 className="font-sora text-3xl font-bold mb-4">Congratulations!</h2>
            <p className="text-lg text-text-gray mb-6">
              You've completed all 15 days of AI! You're now part of the elite group of AI practitioners who ship, not just learn.
            </p>
            <div className="flex gap-4 justify-center">
              <button className="bg-primary-red text-white font-sora font-bold py-3 px-6 border-2 border-black rounded-lg hover:bg-red-600 transition-colors">
                Download Certificate 📜
              </button>
              <button className="bg-white text-black font-sora font-semibold py-3 px-6 border-2 border-black rounded-lg hover:bg-gray-100 transition-colors">
                Explore 30 Days of AI →
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Modal */}
      {selectedDay && (
        <Modal
          lesson={selectedDay}
          onClose={() => setSelectedDay(null)}
          onMarkComplete={handleMarkComplete}
          isCompleted={completedDays.includes(selectedDay.day)}
        />
      )}
    </div>
  );
};

export default AdventCalendar;
