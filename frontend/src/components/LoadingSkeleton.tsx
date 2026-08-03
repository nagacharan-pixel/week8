import React from 'react';

export const LoadingSkeleton: React.FC = () => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 animate-pulse">
      {[1, 2, 3].map((col) => (
        <div key={col} className="rounded-3xl bg-slate-200/60 dark:bg-slate-900/60 p-4 min-h-[500px] space-y-4">
          <div className="h-6 w-32 bg-slate-300 dark:bg-slate-800 rounded-lg"></div>
          {[1, 2, 3].map((card) => (
            <div key={card} className="h-32 bg-slate-300/70 dark:bg-slate-800/70 rounded-2xl p-4 space-y-3">
              <div className="h-4 w-20 bg-slate-400/50 dark:bg-slate-700/50 rounded"></div>
              <div className="h-5 w-48 bg-slate-400/50 dark:bg-slate-700/50 rounded"></div>
              <div className="h-4 w-36 bg-slate-400/50 dark:bg-slate-700/50 rounded"></div>
            </div>
          ))}
        </div>
      ))}
    </div>
  );
};
