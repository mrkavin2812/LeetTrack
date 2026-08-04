import React from 'react';
import { 
  ExternalLink, 
  Clock, 
  Edit3, 
  Trash2, 
  BookOpen, 
  CheckCircle2, 
  AlertTriangle, 
  RotateCw, 
  Circle,
  Building2,
  Cpu
} from 'lucide-react';
import { POPULAR_COMPANIES } from '../data/popularCompanies';

export function ProblemCard({ 
  problem, 
  onViewDetail, 
  onEdit, 
  onDelete, 
  onStatusChange 
}) {
  const getDifficultyBadge = (difficulty) => {
    switch (difficulty) {
      case 'Easy':
        return 'bg-emerald-500/10 text-emerald-400 border-emerald-500/30';
      case 'Medium':
        return 'bg-amber-400/10 text-amber-400 border-amber-400/30';
      case 'Hard':
        return 'bg-rose-500/10 text-rose-400 border-rose-500/30';
      default:
        return 'bg-slate-500/10 text-slate-400 border-slate-500/30';
    }
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case 'Solved':
        return <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />;
      case 'In Progress':
        return <RotateCw className="w-3.5 h-3.5 text-purple-400 animate-spin-slow" />;
      case 'Needs Revision':
        return <AlertTriangle className="w-3.5 h-3.5 text-amber-400" />;
      default:
        return <Circle className="w-3.5 h-3.5 text-slate-500" />;
    }
  };

  const getStatusBadge = (status) => {
    switch (status) {
      case 'Solved':
        return 'bg-emerald-500/10 text-emerald-400 border-emerald-500/30';
      case 'In Progress':
        return 'bg-purple-500/10 text-purple-400 border-purple-500/30';
      case 'Needs Revision':
        return 'bg-amber-500/10 text-amber-400 border-amber-500/30';
      default:
        return 'bg-slate-700/30 text-slate-400 border-slate-700';
    }
  };

  return (
    <div className="bg-[#282828] border border-slate-700/60 rounded-2xl p-5 flex flex-col justify-between hover:border-[#ffa116]/50 hover:shadow-xl hover:shadow-[#ffa116]/5 transition-all duration-200 group">
      
      {/* Header: Problem Number, Title, Difficulty */}
      <div>
        <div className="flex items-start justify-between gap-3 mb-2">
          
          <div className="flex items-center gap-2 flex-wrap">
            {problem.problemNumber && (
              <span className="font-mono text-xs font-bold text-slate-400 bg-[#1e1e1e] px-2 py-0.5 rounded-md border border-slate-700">
                #{problem.problemNumber}
              </span>
            )}
            <span className={`px-2.5 py-0.5 rounded-full text-xs font-semibold border ${getDifficultyBadge(problem.difficulty)}`}>
              {problem.difficulty}
            </span>
          </div>

          {/* Direct LeetCode Link */}
          {problem.url && (
            <a
              href={problem.url}
              target="_blank"
              rel="noopener noreferrer"
              className="text-slate-400 hover:text-[#ffa116] p-1 rounded-lg hover:bg-[#1e1e1e] transition-colors"
              title="Open in LeetCode"
            >
              <ExternalLink className="w-4 h-4" />
            </a>
          )}
        </div>

        {/* Title */}
        <h3 
          onClick={() => onViewDetail(problem)}
          className="text-base font-bold text-white group-hover:text-[#ffa116] cursor-pointer transition-colors line-clamp-1 mb-2"
        >
          {problem.title}
        </h3>

        {/* Status Dropdown */}
        <div className="mb-4">
          <div className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg border text-xs font-medium ${getStatusBadge(problem.status)}`}>
            {getStatusIcon(problem.status)}
            <select
              value={problem.status}
              onChange={(e) => onStatusChange(problem.id, e.target.value)}
              className="bg-transparent text-current focus:outline-none cursor-pointer font-semibold text-xs"
            >
              <option value="To Do" className="bg-[#1e1e1e] text-slate-300">To Do</option>
              <option value="In Progress" className="bg-[#1e1e1e] text-purple-400">In Progress</option>
              <option value="Solved" className="bg-[#1e1e1e] text-emerald-400">Solved</option>
              <option value="Needs Revision" className="bg-[#1e1e1e] text-amber-400">Needs Revision</option>
            </select>
          </div>
        </div>

        {/* Topic Tags */}
        {problem.topicTags && problem.topicTags.length > 0 && (
          <div className="flex flex-wrap gap-1.5 mb-3">
            {problem.topicTags.map((tag) => (
              <span 
                key={tag} 
                className="px-2 py-0.5 bg-[#1e1e1e] text-slate-300 text-[11px] font-medium rounded-md border border-slate-700/60"
              >
                {tag}
              </span>
            ))}
          </div>
        )}

        {/* Company Tags */}
        {problem.companyTags && problem.companyTags.length > 0 && (
          <div className="flex flex-wrap gap-1 mb-3">
            {problem.companyTags.map((comp) => {
              const compMeta = POPULAR_COMPANIES.find(c => c.name.toLowerCase() === comp.toLowerCase());
              return (
                <span 
                  key={comp}
                  className={`px-2 py-0.5 rounded text-[10px] font-semibold border flex items-center gap-1 ${
                    compMeta ? `${compMeta.bg} ${compMeta.text} ${compMeta.border}` : 'bg-purple-500/10 text-purple-300 border-purple-500/20'
                  }`}
                >
                  <Building2 className="w-2.5 h-2.5" />
                  {comp}
                </span>
              );
            })}
          </div>
        )}

        {/* Time / Space Complexity chips */}
        {(problem.timeComplexity || problem.spaceComplexity) && (
          <div className="flex items-center gap-2 text-[11px] font-mono text-slate-400 mb-3 bg-[#1e1e1e]/60 p-2 rounded-lg border border-slate-700/40">
            <Cpu className="w-3.5 h-3.5 text-[#ffa116]" />
            {problem.timeComplexity && <span>Time: {problem.timeComplexity}</span>}
            {problem.timeComplexity && problem.spaceComplexity && <span>•</span>}
            {problem.spaceComplexity && <span>Space: {problem.spaceComplexity}</span>}
          </div>
        )}
      </div>

      {/* Footer Actions & Revision Date */}
      <div className="pt-3 border-t border-slate-700/60 flex items-center justify-between text-xs text-slate-400">
        
        <span className="flex items-center gap-1 text-[11px]">
          <Clock className="w-3 h-3 text-slate-500" />
          {problem.lastRevised ? `Revised ${problem.lastRevised}` : 'Not revised'}
        </span>

        <div className="flex items-center gap-1">
          <button
            onClick={() => onViewDetail(problem)}
            className="p-1.5 text-slate-400 hover:text-white hover:bg-[#1e1e1e] rounded-lg transition-colors"
            title="View Solution Approach"
          >
            <BookOpen className="w-4 h-4" />
          </button>
          <button
            onClick={() => onEdit(problem)}
            className="p-1.5 text-slate-400 hover:text-[#ffa116] hover:bg-[#1e1e1e] rounded-lg transition-colors"
            title="Edit Problem"
          >
            <Edit3 className="w-4 h-4" />
          </button>
          <button
            onClick={() => onDelete(problem.id)}
            className="p-1.5 text-slate-400 hover:text-rose-400 hover:bg-rose-500/10 rounded-lg transition-colors"
            title="Delete Problem"
          >
            <Trash2 className="w-4 h-4" />
          </button>
        </div>

      </div>

    </div>
  );
}
