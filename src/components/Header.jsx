import React from 'react';

const Header = ({ completionCount, demoMode }) => {
  const progressPercentage = (completionCount / 15) * 100;

  return (
    <div className="max-w-[1200px] mx-auto mb-12 px-5">
      {demoMode && (
        <div className="bg-primary-red text-white px-4 py-2 rounded-lg mb-4 text-center font-semibold border-2 border-black">
          🎪 Demo Mode - All Days Unlocked
        </div>
      )}

      <div className="flex justify-between items-center mb-5">
        <div className="text-sm font-semibold text-black">100SCHOOL</div>
        <div className="text-sm text-text-gray">
          <span className="font-semibold text-primary-red">{completionCount}</span>/15 Complete
          <div className="w-[120px] h-[6px] bg-gray-300 rounded-[3px] mt-1.5 border border-black">
            <div
              className="h-full bg-primary-red rounded-[2px] transition-all duration-300"
              style={{ width: `${progressPercentage}%` }}
            />
          </div>
        </div>
      </div>

      <h1 className="font-sora text-[64px] font-extrabold mb-2.5 text-black tracking-[-2px] leading-none">
        15 Days of AI
      </h1>

      <p className="font-edu text-2xl text-text-gray italic m-0">
        Your AI Advent Calendar
      </p>

      <p className="mt-4 text-base text-text-gray max-w-2xl">
        Build real AI skills in 15 minutes a day this December. Unlock a new lesson each day from Dec 1-15, learn practical frameworks, and ship tangible artifacts.
      </p>
    </div>
  );
};

export default Header;
