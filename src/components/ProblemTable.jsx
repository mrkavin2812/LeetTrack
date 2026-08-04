import React from 'react';
import { 
  ExternalLink, 
  BookOpen, 
  Edit3, 
  Trash2, 
  CheckCircle2, 
  AlertTriangle, 
  RotateCw, 
  Circle,
  Building2
} from 'lucide-react';
import { POPULAR_COMPANIES } from '../data/popularCompanies';

export function ProblemTable({ 
  problems, 
  onViewDetail, 
  onEdit, 
  onDelete, 
  onStatusChange 
}) {
  const getDifficultyClass = (difficulty) => {
    switch (difficulty) {
      case 'Easy': return 'text-emerald-400 font-semibold';
      case 'Medium': return 'text-amber-400 font-semibold';
      case 'Hard': return 'text-rose-400 font-semibold';
      default: return 'text-slate-400';
    }
  };

  const getStatusBadge = (status) => {
    switch (status) {
      case 'Solved': return 'bg-emerald-500/10 text-emerald-400 border-emerald-500/30';
      case 'In Progress': return 'bg-purple-500/10 text-purple-400 border-purple-500/30';
      case 'Needs Revision': return 'bg-amber-500/10 text-amber-400 border-amber-500/30';
      default: return 'bg-slate-700/30 text-slate-400 border-slate-700';
    }
  };

  return (
    <div className="bg-[#282828] border border-slate-700/60 rounded-2xl overflow-hidden shadow-lg">
      <div className="overflow-x-auto">
        <table className="w-full text-left text-xs text-slate-300">
          <thead className="bg-[#1e1e1e] text-slate-400 uppercase font-semibold text-[11px] border-b border-slate-700">
            <tr>
              <th className="py-3.5 px-4 font-mono">#</th>
              <th className="py-3.5 px-4">Title</th>
              <th className="py-3.5 px-4">Difficulty</th>
              <th className="py-3.5 px-4">Status</th>
              <th className="py-3.5 px-4">Topic Tags</th>
              <th className="py-3.5 px-4">Companies</th>
              <th className="py-3.5 px-4">Time / Space</th>
              <th className="py-3.5 px-4 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-700/50">
            {problems.map((p) => (
              <tr key={p.id} className="hover:bg-[#202020] transition-colors group">
                {/* Problem # */}
                <td className="py-3.5 px-4 font-mono font-bold text-slate-400">
                  {p.problemNumber ? `#${p.problemNumber}` : '-'}
                </td>

                {/* Title */}
                <td className="py-3.5 px-4">
                  <div className="flex items-center gap-2">
                    <span 
                      onClick={() => onViewDetail(p)}
                      className="font-bold text-white group-hover:text-[#ffa116] cursor-pointer transition-colors"
                    >
                      {p.title}
                    </span>
                    {p.url && (
                      <a 
                        href={p.url} 
                        target="_blank" 
                        rel="noopener noreferrer" 
                        className="text-slate-500 hover:text-[#ffa116]"
                      >
                        <ExternalLink className="w-3.5 h-3.5" />
                      </a>
                    )}
                  </div>
                </td>

                {/* Difficulty */}
                <td className={`py-3.5 px-4 ${getDifficultyClass(p.difficulty)}`}>
                  {p.difficulty}
                </td>

                {/* Status Dropdown */}
                <td className="py-3.5 px-4">
                  <select
                    value={p.status}
                    onChange={(e) => onStatusChange(p.id, e.target.value)}
                    className={`px-2 py-1 rounded-md border text-xs font-semibold bg-[#1e1e1e] cursor-pointer focus:outline-none ${getStatusBadge(p.status)}`}
                  >
                    <option value="To Do" className="bg-[#1e1e1e] text-slate-300">To Do</option>
                    <option value="In Progress" className="bg-[#1e1e1e] text-purple-400">In Progress</option>
                    <option value="Solved" className="bg-[#1e1e1e] text-emerald-400">Solved</option>
                    <option value="Needs Revision" className="bg-[#1e1e1e] text-amber-400">Needs Revision</option>
                  </select>
                </td>

                {/* Topic Tags */}
                <td className="py-3.5 px-4">
                  <div className="flex flex-wrap gap-1 max-w-xs">
                    {p.topicTags?.map((tag) => (
                      <span key={tag} className="px-1.5 py-0.5 bg-[#1e1e1e] text-slate-300 rounded text-[10px] border border-slate-700">
                        {tag}
                      </span>
                    ))}
                  </div>
                </td>

                {/* Companies */}
                <td className="py-3.5 px-4">
                  <div className="flex flex-wrap gap-1">
                    {p.companyTags?.map((c) => (
                      <span key={c} className="px-1.5 py-0.5 bg-purple-500/10 text-purple-300 rounded text-[10px] border border-purple-500/20">
                        {c}
                      </span>
                    ))}
                  </div>
                </td>

                {/* Complexity */}
                <td className="py-3.5 px-4 font-mono text-[11px] text-slate-400">
                  {p.timeComplexity || p.spaceComplexity ? (
                    <span>{p.timeComplexity} / {p.spaceComplexity}</span>
                  ) : (
                    '-'
                  )}
                </td>

                {/* Actions */}
                <td className="py-3.5 px-4 text-right">
                  <div className="flex items-center justify-end gap-1">
                    <button
                      onClick={() => onViewDetail(p)}
                      className="p-1.5 text-slate-400 hover:text-white hover:bg-slate-700 rounded-md"
                      title="View Solution"
                    >
                      <BookOpen className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() => onEdit(p)}
                      className="p-1.5 text-slate-400 hover:text-[#ffa116] hover:bg-slate-700 rounded-md"
                      title="Edit Problem"
                    >
                      <Edit3 className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() => onDelete(p.id)}
                      className="p-1.5 text-slate-400 hover:text-rose-400 hover:bg-rose-500/10 rounded-md"
                      title="Delete"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
