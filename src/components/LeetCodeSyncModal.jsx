import React, { useState } from 'react';
import { X, Search, User, Trophy, Award, CheckCircle, RefreshCw, Trash2, AlertCircle } from 'lucide-react';

export function LeetCodeSyncModal({ 
  isOpen, 
  onClose, 
  profileData, 
  onFetchProfile, 
  onClearProfile, 
  loading 
}) {
  const [usernameInput, setUsernameInput] = useState(profileData?.username || '');
  const [localErr, setLocalErr] = useState('');

  if (!isOpen) return null;

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!usernameInput.trim()) {
      setLocalErr('Please enter a valid LeetCode username.');
      return;
    }
    setLocalErr('');
    const result = await onFetchProfile(usernameInput.trim());
    if (!result) {
      setLocalErr('Could not retrieve statistics for this username.');
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-sm animate-fadeIn">
      <div className="bg-[#282828] border border-slate-700 rounded-2xl w-full max-w-lg overflow-hidden shadow-2xl">
        
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-slate-700 bg-[#1e1e1e]">
          <div className="flex items-center gap-2">
            <User className="w-5 h-5 text-[#ffa116]" />
            <h3 className="text-lg font-bold text-white">Sync LeetCode Profile</h3>
          </div>
          <button 
            onClick={onClose}
            className="text-slate-400 hover:text-white p-1 rounded-lg hover:bg-slate-800 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 space-y-6">
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1">
                LeetCode Handle / Username
              </label>
              <div className="relative">
                <input
                  type="text"
                  value={usernameInput}
                  onChange={(e) => setUsernameInput(e.target.value)}
                  placeholder="e.g. tourist, neetcoder, leetcode"
                  className="w-full px-4 py-2.5 pl-10 rounded-xl bg-[#1e1e1e] border border-slate-700 text-white placeholder-slate-500 focus:outline-none focus:border-[#ffa116] focus:ring-1 focus:ring-[#ffa116] text-sm"
                />
                <Search className="w-4 h-4 text-slate-500 absolute left-3.5 top-3.5" />
              </div>
              {localErr && (
                <p className="mt-1.5 text-xs text-rose-400 flex items-center gap-1">
                  <AlertCircle className="w-3.5 h-3.5" />
                  {localErr}
                </p>
              )}
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full py-2.5 px-4 rounded-xl bg-[#ffa116] hover:bg-amber-500 text-slate-950 font-bold text-sm transition-all flex items-center justify-center gap-2 shadow-lg shadow-[#ffa116]/20 disabled:opacity-50"
            >
              {loading ? (
                <>
                  <RefreshCw className="w-4 h-4 animate-spin" />
                  <span>Fetching Profile...</span>
                </>
              ) : (
                <>
                  <RefreshCw className="w-4 h-4" />
                  <span>Fetch & Sync Stats</span>
                </>
              )}
            </button>
          </form>

          {/* Connected Profile Details */}
          {profileData && (
            <div className="pt-4 border-t border-slate-700/60 space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <div className="flex items-center gap-2">
                    <h4 className="font-bold text-white text-base">@{profileData.username}</h4>
                    {profileData.isSynced && (
                      <span className="px-2 py-0.5 text-[10px] bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 rounded-md">
                        Synced
                      </span>
                    )}
                  </div>
                  <p className="text-xs text-slate-400 mt-0.5">Last updated: {profileData.lastUpdated}</p>
                </div>
                <button
                  onClick={onClearProfile}
                  className="px-3 py-1.5 text-xs text-rose-400 bg-rose-500/10 hover:bg-rose-500/20 border border-rose-500/20 rounded-lg flex items-center gap-1 transition-colors"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                  Unlink
                </button>
              </div>

              {/* Stats Grid */}
              <div className="grid grid-cols-3 gap-3">
                <div className="bg-[#1e1e1e] p-3 rounded-xl border border-slate-700/50 text-center">
                  <span className="text-[11px] font-medium text-emerald-400 block mb-1">Easy Solved</span>
                  <span className="text-lg font-extrabold text-white">{profileData.easySolved}</span>
                </div>
                <div className="bg-[#1e1e1e] p-3 rounded-xl border border-slate-700/50 text-center">
                  <span className="text-[11px] font-medium text-amber-400 block mb-1">Medium Solved</span>
                  <span className="text-lg font-extrabold text-white">{profileData.mediumSolved}</span>
                </div>
                <div className="bg-[#1e1e1e] p-3 rounded-xl border border-slate-700/50 text-center">
                  <span className="text-[11px] font-medium text-rose-400 block mb-1">Hard Solved</span>
                  <span className="text-lg font-extrabold text-white">{profileData.hardSolved}</span>
                </div>
              </div>

              <div className="bg-[#1e1e1e] p-4 rounded-xl border border-slate-700/50 flex items-center justify-between text-xs">
                <div className="flex items-center gap-2">
                  <Trophy className="w-4 h-4 text-amber-400" />
                  <span className="text-slate-300">Global Ranking:</span>
                </div>
                <span className="font-bold text-white font-mono">#{profileData.ranking?.toLocaleString() || 'N/A'}</span>
              </div>
            </div>
          )}

        </div>

      </div>
    </div>
  );
}
