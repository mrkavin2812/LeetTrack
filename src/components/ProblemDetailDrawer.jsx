import React, { useState } from 'react';
import { 
  X, 
  ExternalLink, 
  Copy, 
  Check, 
  Clock, 
  Cpu, 
  Building2, 
  Tag, 
  Edit3, 
  BookOpen,
  CheckCircle2,
  AlertTriangle,
  RotateCw
} from 'lucide-react';
import { POPULAR_COMPANIES } from '../data/popularCompanies';

export function ProblemDetailDrawer({ 
  problem, 
  onClose, 
  onEdit, 
  onStatusChange 
}) {
  const [copied, setCopied] = useState(false);

  if (!problem) return null;

  const handleCopyCode = () => {
    if (problem.codeSnippet) {
      navigator.clipboard.writeText(problem.codeSnippet);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const getDifficultyBadge = (difficulty) => {
    switch (difficulty) {
      case 'Easy': return 'bg-emerald-500/10 text-emerald-400 border-emerald-500/30';
      case 'Medium': return 'bg-amber-400/10 text-amber-400 border-amber-400/30';
      case 'Hard': return 'bg-rose-500/10 text-rose-400 border-rose-500/30';
      default: return 'bg-slate-500/10 text-slate-400 border-slate-500/30';
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-fadeIn">
      <div className="bg-[#282828] border border-slate-700 rounded-2xl w-full max-w-3xl overflow-hidden shadow-2xl my-6 flex flex-col max-h-[85vh]">
        
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-slate-700 bg-[#1e1e1e]">
          <div className="flex items-center gap-3">
            {problem.problemNumber && (
              <span className="font-mono text-sm font-bold text-slate-400 bg-[#282828] px-2.5 py-1 rounded-lg border border-slate-700">
                #{problem.problemNumber}
              </span>
            )}
            <h3 className="text-xl font-extrabold text-white line-clamp-1">{problem.title}</h3>
            <span className={`px-2.5 py-0.5 rounded-full text-xs font-semibold border ${getDifficultyBadge(problem.difficulty)}`}>
              {problem.difficulty}
            </span>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => onEdit(problem)}
              className="p-1.5 text-slate-400 hover:text-[#ffa116] hover:bg-[#282828] rounded-lg transition-colors"
              title="Edit Problem"
            >
              <Edit3 className="w-5 h-5" />
            </button>
            <button onClick={onClose} className="text-slate-400 hover:text-white p-1 rounded-lg">
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Content Body */}
        <div className="p-6 space-y-6 overflow-y-auto text-sm">
          
          {/* Metadata Row */}
          <div className="flex flex-wrap items-center justify-between gap-4 p-4 bg-[#1e1e1e] rounded-xl border border-slate-700/60">
            <div className="flex items-center gap-3">
              <span className="text-slate-400 text-xs font-medium">Status:</span>
              <select
                value={problem.status}
                onChange={(e) => onStatusChange(problem.id, e.target.value)}
                className="bg-[#282828] text-white border border-slate-700 rounded-lg px-3 py-1 text-xs font-bold focus:outline-none cursor-pointer"
              >
                <option value="To Do">To Do</option>
                <option value="In Progress">In Progress</option>
                <option value="Solved">Solved</option>
                <option value="Needs Revision">Needs Revision</option>
              </select>
            </div>

            {problem.url && (
              <a
                href={problem.url}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#ffa116]/10 text-[#ffa116] border border-[#ffa116]/30 text-xs font-semibold hover:bg-[#ffa116]/20 transition-colors"
              >
                <span>Open on LeetCode</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            )}
          </div>

          {/* Time & Space Complexity */}
          {(problem.timeComplexity || problem.spaceComplexity) && (
            <div className="grid grid-cols-2 gap-3">
              <div className="p-3 bg-[#1e1e1e] rounded-xl border border-slate-700/50 flex items-center gap-3">
                <Cpu className="w-5 h-5 text-[#ffa116]" />
                <div>
                  <span className="text-[11px] font-medium text-slate-400 block">Time Complexity</span>
                  <span className="text-sm font-bold font-mono text-emerald-400">{problem.timeComplexity || 'N/A'}</span>
                </div>
              </div>
              <div className="p-3 bg-[#1e1e1e] rounded-xl border border-slate-700/50 flex items-center gap-3">
                <Cpu className="w-5 h-5 text-amber-400" />
                <div>
                  <span className="text-[11px] font-medium text-slate-400 block">Space Complexity</span>
                  <span className="text-sm font-bold font-mono text-amber-400">{problem.spaceComplexity || 'N/A'}</span>
                </div>
              </div>
            </div>
          )}

          {/* Company & Topic Tags */}
          <div className="space-y-3">
            {problem.companyTags && problem.companyTags.length > 0 && (
              <div>
                <span className="text-xs font-semibold text-slate-400 block mb-1.5">Tagged Companies:</span>
                <div className="flex flex-wrap gap-1.5">
                  {problem.companyTags.map(c => {
                    const compMeta = POPULAR_COMPANIES.find(item => item.name.toLowerCase() === c.toLowerCase());
                    return (
                      <span 
                        key={c}
                        className={`px-2.5 py-1 rounded-lg text-xs font-semibold border flex items-center gap-1 ${
                          compMeta ? `${compMeta.bg} ${compMeta.text} ${compMeta.border}` : 'bg-purple-500/10 text-purple-300 border-purple-500/20'
                        }`}
                      >
                        <Building2 className="w-3 h-3" />
                        {c}
                      </span>
                    );
                  })}
                </div>
              </div>
            )}

            {problem.topicTags && problem.topicTags.length > 0 && (
              <div>
                <span className="text-xs font-semibold text-slate-400 block mb-1.5">Topic Tags:</span>
                <div className="flex flex-wrap gap-1.5">
                  {problem.topicTags.map(t => (
                    <span key={t} className="px-2.5 py-1 bg-[#1e1e1e] text-slate-300 rounded-lg text-xs font-medium border border-slate-700">
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Approach Notes */}
          {problem.notes && (
            <div>
              <h4 className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2 flex items-center gap-1.5">
                <BookOpen className="w-4 h-4 text-[#ffa116]" />
                Solution Approach Notes
              </h4>
              <div className="p-4 bg-[#1e1e1e] rounded-xl border border-slate-700/60 text-slate-200 leading-relaxed whitespace-pre-wrap text-xs sm:text-sm">
                {problem.notes}
              </div>
            </div>
          )}

          {/* Code Snippet Preview */}
          {problem.codeSnippet && (
            <div>
              <div className="flex items-center justify-between mb-2">
                <h4 className="text-xs font-semibold text-slate-400 uppercase tracking-wider flex items-center gap-1.5">
                  <Cpu className="w-4 h-4 text-emerald-400" />
                  Code Solution
                </h4>
                <button
                  onClick={handleCopyCode}
                  className="flex items-center gap-1 text-xs text-slate-400 hover:text-white bg-[#1e1e1e] px-2.5 py-1 rounded-lg border border-slate-700 transition-colors"
                >
                  {copied ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-emerald-400" />
                      <span className="text-emerald-400">Copied!</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" />
                      <span>Copy Code</span>
                    </>
                  )}
                </button>
              </div>

              <pre className="p-4 bg-[#141414] rounded-xl border border-slate-800 text-emerald-400 font-mono text-xs overflow-x-auto leading-relaxed">
                <code>{problem.codeSnippet}</code>
              </pre>
            </div>
          )}

        </div>

      </div>
    </div>
  );
}
