import React, { useRef } from 'react';
import { 
  Code2, 
  Flame, 
  Plus, 
  UserCheck, 
  UserPlus, 
  Download, 
  Upload, 
  RotateCcw, 
  CheckCircle2,
  Sparkles
} from 'lucide-react';

export function Navbar({ 
  profileData, 
  onOpenSyncModal, 
  onOpenAddModal, 
  onExportData, 
  onImportData, 
  onResetData, 
  streakCount 
}) {
  const fileInputRef = useRef(null);

  const handleFileChange = (e) => {
    const file = e.target.files?.[0];
    if (file) {
      onImportData(file);
      e.target.value = '';
    }
  };

  return (
    <header className="sticky top-0 z-40 bg-[#1a1a1a]/90 backdrop-blur-md border-b border-[#282828] shadow-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
        
        {/* Left: Branding */}
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-[#ffa116] to-amber-400 flex items-center justify-center shadow-lg shadow-[#ffa116]/20">
            <Code2 className="w-6 h-6 text-black font-bold" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="font-extrabold text-lg sm:text-xl text-white tracking-tight">
                Leet<span className="text-[#ffa116]">Tracker</span>
              </span>
              <span className="hidden sm:inline-block px-2 py-0.5 text-[10px] font-semibold bg-[#ffa116]/10 text-[#ffa116] border border-[#ffa116]/30 rounded-full">
                PRO
              </span>
            </div>
            <p className="text-xs text-slate-400 hidden sm:block">Coding Interview Prep & Practice Tracker</p>
          </div>
        </div>

        {/* Middle: Streak Badge */}
        <div className="hidden md:flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#282828] border border-amber-500/20 text-xs text-amber-400 font-medium">
          <Flame className="w-4 h-4 text-[#ffa116] animate-pulse fill-[#ffa116]" />
          <span>{streakCount} Day Streak</span>
        </div>

        {/* Right: Actions */}
        <div className="flex items-center gap-2 sm:gap-3">
          
          {/* User Sync Button */}
          <button
            onClick={onOpenSyncModal}
            className={`flex items-center gap-2 px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${
              profileData 
                ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/30 hover:bg-emerald-500/20'
                : 'bg-[#282828] text-slate-300 border border-slate-700 hover:border-[#ffa116]/50 hover:text-[#ffa116]'
            }`}
            title="Sync LeetCode Profile"
          >
            {profileData ? (
              <>
                <UserCheck className="w-4 h-4 text-emerald-400" />
                <span className="hidden sm:inline font-mono">@{profileData.username}</span>
              </>
            ) : (
              <>
                <UserPlus className="w-4 h-4 text-[#ffa116]" />
                <span className="hidden sm:inline">Sync Profile</span>
              </>
            )}
          </button>

          {/* Backup / Export Import Actions */}
          <div className="hidden lg:flex items-center gap-1 border-l border-[#282828] pl-2">
            <button
              onClick={onExportData}
              className="p-2 text-slate-400 hover:text-white hover:bg-[#282828] rounded-lg transition-colors"
              title="Export Data Backup (JSON)"
            >
              <Download className="w-4 h-4" />
            </button>
            <button
              onClick={() => fileInputRef.current?.click()}
              className="p-2 text-slate-400 hover:text-white hover:bg-[#282828] rounded-lg transition-colors"
              title="Import Data Backup (JSON)"
            >
              <Upload className="w-4 h-4" />
            </button>
            <input 
              type="file" 
              ref={fileInputRef} 
              onChange={handleFileChange} 
              accept=".json" 
              className="hidden" 
            />
            <button
              onClick={onResetData}
              className="p-2 text-slate-400 hover:text-rose-400 hover:bg-rose-500/10 rounded-lg transition-colors"
              title="Reset Sample Data"
            >
              <RotateCcw className="w-4 h-4" />
            </button>
          </div>

          {/* Add Problem CTA */}
          <button
            onClick={onOpenAddModal}
            className="flex items-center gap-2 px-3 sm:px-4 py-2 rounded-lg bg-gradient-to-r from-[#ffa116] to-amber-500 text-slate-950 font-semibold text-xs sm:text-sm hover:brightness-110 active:scale-95 transition-all shadow-md shadow-[#ffa116]/20"
          >
            <Plus className="w-4 h-4 stroke-[3]" />
            <span>Add Problem</span>
          </button>

        </div>
      </div>
    </header>
  );
}
