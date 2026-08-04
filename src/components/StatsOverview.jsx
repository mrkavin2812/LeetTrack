import React from 'react';
import { 
  CheckCircle2, 
  Flame, 
  AlertTriangle, 
  TrendingUp, 
  Building2, 
  Layers, 
  BarChart3,
  Award
} from 'lucide-react';

export function StatsOverview({ problems, profileData, streakCount }) {
  const total = problems.length;
  const solved = problems.filter(p => p.status === 'Solved').length;
  const inProgress = problems.filter(p => p.status === 'In Progress').length;
  const needsRevision = problems.filter(p => p.status === 'Needs Revision').length;
  const toDo = problems.filter(p => p.status === 'To Do').length;

  const easySolved = problems.filter(p => p.difficulty === 'Easy' && p.status === 'Solved').length;
  const easyTotal = problems.filter(p => p.difficulty === 'Easy').length;

  const medSolved = problems.filter(p => p.difficulty === 'Medium' && p.status === 'Solved').length;
  const medTotal = problems.filter(p => p.difficulty === 'Medium').length;

  const hardSolved = problems.filter(p => p.difficulty === 'Hard' && p.status === 'Solved').length;
  const hardTotal = problems.filter(p => p.difficulty === 'Hard').length;

  const targetGoal = profileData?.totalSolved || Math.max(total, 100);
  const completionRate = total > 0 ? Math.round((solved / total) * 100) : 0;

  // Extract top company tags
  const companyCounts = {};
  problems.forEach(p => {
    p.companyTags?.forEach(c => {
      companyCounts[c] = (companyCounts[c] || 0) + 1;
    });
  });
  const topCompanies = Object.entries(companyCounts)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 4);

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
      
      {/* 1. Overall Progress */}
      <div className="bg-[#282828] border border-slate-700/60 rounded-2xl p-5 relative overflow-hidden group hover:border-[#ffa116]/40 transition-all">
        <div className="flex items-center justify-between mb-3">
          <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Solved Progress</span>
          <div className="w-8 h-8 rounded-lg bg-emerald-500/10 flex items-center justify-center text-emerald-400">
            <CheckCircle2 className="w-4 h-4" />
          </div>
        </div>
        
        <div className="flex items-baseline gap-2 mb-2">
          <span className="text-3xl font-extrabold text-white font-mono">{solved}</span>
          <span className="text-sm text-slate-400">/ {total} tracked</span>
        </div>

        {/* Progress Bar */}
        <div className="w-full bg-[#1e1e1e] h-2.5 rounded-full overflow-hidden mb-2">
          <div 
            className="bg-gradient-to-r from-emerald-500 via-[#ffa116] to-amber-400 h-full rounded-full transition-all duration-500" 
            style={{ width: `${completionRate}%` }} 
          />
        </div>
        <p className="text-xs text-slate-400 flex items-center justify-between">
          <span>Completion Rate</span>
          <span className="font-semibold text-emerald-400">{completionRate}%</span>
        </p>
      </div>

      {/* 2. Difficulty Breakdown */}
      <div className="bg-[#282828] border border-slate-700/60 rounded-2xl p-5 hover:border-slate-600 transition-all">
        <div className="flex items-center justify-between mb-3">
          <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Difficulty Split</span>
          <div className="w-8 h-8 rounded-lg bg-[#ffa116]/10 flex items-center justify-center text-[#ffa116]">
            <BarChart3 className="w-4 h-4" />
          </div>
        </div>

        <div className="space-y-2 text-xs">
          {/* Easy */}
          <div>
            <div className="flex justify-between mb-1">
              <span className="font-medium text-emerald-400">Easy ({easySolved}/{easyTotal})</span>
              <span className="text-slate-400">{easyTotal > 0 ? Math.round((easySolved / easyTotal) * 100) : 0}%</span>
            </div>
            <div className="w-full bg-[#1e1e1e] h-1.5 rounded-full overflow-hidden">
              <div 
                className="bg-emerald-500 h-full rounded-full transition-all duration-300"
                style={{ width: `${easyTotal > 0 ? (easySolved / easyTotal) * 100 : 0}%` }}
              />
            </div>
          </div>

          {/* Medium */}
          <div>
            <div className="flex justify-between mb-1">
              <span className="font-medium text-amber-400">Medium ({medSolved}/{medTotal})</span>
              <span className="text-slate-400">{medTotal > 0 ? Math.round((medSolved / medTotal) * 100) : 0}%</span>
            </div>
            <div className="w-full bg-[#1e1e1e] h-1.5 rounded-full overflow-hidden">
              <div 
                className="bg-amber-400 h-full rounded-full transition-all duration-300"
                style={{ width: `${medTotal > 0 ? (medSolved / medTotal) * 100 : 0}%` }}
              />
            </div>
          </div>

          {/* Hard */}
          <div>
            <div className="flex justify-between mb-1">
              <span className="font-medium text-rose-400">Hard ({hardSolved}/{hardTotal})</span>
              <span className="text-slate-400">{hardTotal > 0 ? Math.round((hardSolved / hardTotal) * 100) : 0}%</span>
            </div>
            <div className="w-full bg-[#1e1e1e] h-1.5 rounded-full overflow-hidden">
              <div 
                className="bg-rose-500 h-full rounded-full transition-all duration-300"
                style={{ width: `${hardTotal > 0 ? (hardSolved / hardTotal) * 100 : 0}%` }}
              />
            </div>
          </div>
        </div>
      </div>

      {/* 3. Streak & Revision Alert */}
      <div className="bg-[#282828] border border-slate-700/60 rounded-2xl p-5 hover:border-amber-500/40 transition-all flex flex-col justify-between">
        <div className="flex items-center justify-between">
          <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Practice Streak</span>
          <div className="w-8 h-8 rounded-lg bg-amber-500/10 flex items-center justify-center text-amber-400">
            <Flame className="w-4 h-4 text-[#ffa116] fill-[#ffa116]" />
          </div>
        </div>

        <div className="my-2">
          <div className="flex items-baseline gap-2">
            <span className="text-3xl font-extrabold text-amber-400 font-mono">{streakCount}</span>
            <span className="text-xs font-medium text-slate-300">Active Days</span>
          </div>
          <p className="text-[11px] text-slate-400 mt-1">Keep solving daily to maintain momentum!</p>
        </div>

        <div className="pt-2 border-t border-slate-700/50 flex items-center justify-between text-xs">
          <span className="text-rose-400 flex items-center gap-1 font-medium">
            <AlertTriangle className="w-3.5 h-3.5" />
            {needsRevision} Needs Revision
          </span>
          <span className="text-slate-400">{inProgress} In Progress</span>
        </div>
      </div>

      {/* 4. Top Tagged Companies */}
      <div className="bg-[#282828] border border-slate-700/60 rounded-2xl p-5 hover:border-purple-500/40 transition-all">
        <div className="flex items-center justify-between mb-3">
          <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Target Companies</span>
          <div className="w-8 h-8 rounded-lg bg-purple-500/10 flex items-center justify-center text-purple-400">
            <Building2 className="w-4 h-4" />
          </div>
        </div>

        <div className="space-y-2">
          {topCompanies.length > 0 ? (
            topCompanies.map(([comp, count]) => (
              <div key={comp} className="flex items-center justify-between text-xs">
                <span className="font-medium text-slate-300">{comp}</span>
                <span className="px-2 py-0.5 rounded-full bg-[#1e1e1e] text-purple-400 font-mono font-bold text-[10px]">
                  {count} {count === 1 ? 'prob' : 'probs'}
                </span>
              </div>
            ))
          ) : (
            <p className="text-xs text-slate-500 italic py-2">No company tags assigned yet.</p>
          )}
        </div>
      </div>

    </div>
  );
}
