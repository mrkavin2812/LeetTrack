import React from 'react';
import { 
  Search, 
  Filter, 
  LayoutGrid, 
  Table as TableIcon, 
  SlidersHorizontal,
  X,
  Building2,
  Tag
} from 'lucide-react';
import { POPULAR_COMPANIES, POPULAR_TOPICS } from '../data/popularCompanies';

export function FilterBar({
  searchQuery,
  setSearchQuery,
  selectedDifficulty,
  setSelectedDifficulty,
  selectedStatus,
  setSelectedStatus,
  selectedCompany,
  setSelectedCompany,
  selectedTopic,
  setSelectedTopic,
  sortBy,
  setSortBy,
  viewMode,
  setViewMode,
  onResetFilters
}) {
  const hasActiveFilters = searchQuery || selectedDifficulty !== 'All' || selectedStatus !== 'All' || selectedCompany || selectedTopic;

  return (
    <div className="bg-[#282828] border border-[#333] rounded-2xl p-4 mb-6 shadow-lg space-y-4">
      
      {/* Top Row: Search + Sort + View Toggle */}
      <div className="flex flex-col md:flex-row items-stretch md:items-center justify-between gap-3">
        
        {/* Search */}
        <div className="relative flex-1">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-3" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search problems by name, number, notes, tags..."
            className="w-full bg-[#1e1e1e] border border-slate-700 rounded-xl pl-10 pr-4 py-2 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-[#ffa116] focus:ring-1 focus:ring-[#ffa116]"
          />
          {searchQuery && (
            <button 
              onClick={() => setSearchQuery('')}
              className="absolute right-3 top-2.5 text-slate-400 hover:text-white"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>

        {/* Right side controls */}
        <div className="flex items-center gap-2 self-end md:self-auto">
          
          {/* Sort By */}
          <div className="flex items-center gap-1.5 bg-[#1e1e1e] border border-slate-700 rounded-xl px-3 py-1.5 text-xs">
            <SlidersHorizontal className="w-3.5 h-3.5 text-slate-400" />
            <span className="text-slate-400 hidden sm:inline">Sort:</span>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="bg-transparent text-white focus:outline-none font-medium text-xs cursor-pointer"
            >
              <option value="problemNumber" className="bg-[#1e1e1e]">Problem #</option>
              <option value="difficulty" className="bg-[#1e1e1e]">Difficulty</option>
              <option value="lastRevised" className="bg-[#1e1e1e]">Recently Revised</option>
              <option value="title" className="bg-[#1e1e1e]">Title (A-Z)</option>
            </select>
          </div>

          {/* View Mode */}
          <div className="flex items-center bg-[#1e1e1e] border border-slate-700 rounded-xl p-1">
            <button
              onClick={() => setViewMode('grid')}
              className={`p-1.5 rounded-lg transition-all ${
                viewMode === 'grid' 
                  ? 'bg-[#ffa116] text-slate-950 shadow-sm' 
                  : 'text-slate-400 hover:text-white'
              }`}
              title="Grid Card View"
            >
              <LayoutGrid className="w-4 h-4" />
            </button>
            <button
              onClick={() => setViewMode('table')}
              className={`p-1.5 rounded-lg transition-all ${
                viewMode === 'table' 
                  ? 'bg-[#ffa116] text-slate-950 shadow-sm' 
                  : 'text-slate-400 hover:text-white'
              }`}
              title="Table View"
            >
              <TableIcon className="w-4 h-4" />
            </button>
          </div>

        </div>
      </div>

      {/* Middle Row: Difficulty & Status Filters */}
      <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-slate-700/50 text-xs">
        
        {/* Difficulty Tabs */}
        <div className="flex items-center gap-1">
          <span className="text-slate-400 font-medium mr-1.5 hidden sm:inline">Difficulty:</span>
          {['All', 'Easy', 'Medium', 'Hard'].map((diff) => {
            const active = selectedDifficulty === diff;
            let activeColor = 'bg-[#ffa116] text-slate-950 font-bold';
            if (diff === 'Easy') activeColor = active ? 'bg-emerald-500 text-slate-950 font-bold' : 'hover:text-emerald-400';
            if (diff === 'Medium') activeColor = active ? 'bg-amber-400 text-slate-950 font-bold' : 'hover:text-amber-400';
            if (diff === 'Hard') activeColor = active ? 'bg-rose-500 text-white font-bold' : 'hover:text-rose-400';

            return (
              <button
                key={diff}
                onClick={() => setSelectedDifficulty(diff)}
                className={`px-3 py-1.5 rounded-lg transition-all ${
                  active 
                    ? activeColor 
                    : 'bg-[#1e1e1e] text-slate-300 border border-slate-700/80 hover:border-slate-500'
                }`}
              >
                {diff}
              </button>
            );
          })}
        </div>

        {/* Status Selector */}
        <div className="flex items-center gap-1 flex-wrap">
          <span className="text-slate-400 font-medium mr-1.5 hidden sm:inline">Status:</span>
          {['All', 'To Do', 'In Progress', 'Solved', 'Needs Revision'].map((st) => {
            const active = selectedStatus === st;
            return (
              <button
                key={st}
                onClick={() => setSelectedStatus(st)}
                className={`px-2.5 py-1 rounded-lg text-xs font-medium transition-all ${
                  active 
                    ? 'bg-slate-100 text-slate-950 shadow-md font-bold' 
                    : 'bg-[#1e1e1e] text-slate-400 border border-slate-700/60 hover:text-white'
                }`}
              >
                {st}
              </button>
            );
          })}
        </div>

      </div>

      {/* Bottom Row: Company Tags & Topic Tags Pills */}
      <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-slate-700/50 text-xs">
        
        {/* Companies */}
        <div className="flex items-center gap-1.5 flex-wrap">
          <span className="text-slate-400 font-medium flex items-center gap-1 mr-1">
            <Building2 className="w-3.5 h-3.5 text-purple-400" />
            Company:
          </span>
          <button
            onClick={() => setSelectedCompany('')}
            className={`px-2 py-0.5 rounded-md ${
              !selectedCompany ? 'bg-purple-500/20 text-purple-300 border border-purple-500/40 font-semibold' : 'text-slate-400 hover:text-white'
            }`}
          >
            All
          </button>
          {POPULAR_COMPANIES.map((c) => {
            const active = selectedCompany === c.name;
            return (
              <button
                key={c.id}
                onClick={() => setSelectedCompany(active ? '' : c.name)}
                className={`px-2 py-0.5 rounded-md border text-[11px] transition-all ${
                  active 
                    ? `${c.bg} ${c.text} ${c.border} font-bold ring-1 ring-purple-500/50` 
                    : 'bg-[#1e1e1e] text-slate-400 border-slate-700 hover:border-slate-500 hover:text-slate-200'
                }`}
              >
                {c.name}
              </button>
            );
          })}
        </div>

        {/* Clear Filters Button */}
        {hasActiveFilters && (
          <button
            onClick={onResetFilters}
            className="text-xs text-rose-400 hover:text-rose-300 underline flex items-center gap-1 font-medium ml-auto"
          >
            <X className="w-3.5 h-3.5" />
            Clear All Filters
          </button>
        )}

      </div>

    </div>
  );
}
