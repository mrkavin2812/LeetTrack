import React, { useState, useMemo } from 'react';
import confetti from 'canvas-confetti';
import { useLocalStorage } from './hooks/useLocalStorage';
import { useLeetCodeProfile } from './hooks/useLeetCodeProfile';
import { INITIAL_PROBLEMS } from './data/initialData';

import { Navbar } from './components/Navbar';
import { StatsOverview } from './components/StatsOverview';
import { FilterBar } from './components/FilterBar';
import { ProblemCard } from './components/ProblemCard';
import { ProblemTable } from './components/ProblemTable';
import { ProblemModal } from './components/ProblemModal';
import { ProblemDetailDrawer } from './components/ProblemDetailDrawer';
import { LeetCodeSyncModal } from './components/LeetCodeSyncModal';
import { ConfirmDialog } from './components/ConfirmDialog';
import { Code2, Plus, Sparkles, Inbox } from 'lucide-react';

export default function App() {
  // LocalStorage state
  const [problems, setProblems] = useLocalStorage('lc_tracker_problems', INITIAL_PROBLEMS);
  const [streakCount, setStreakCount] = useLocalStorage('lc_tracker_streak', 5);

  // LeetCode User Sync Profile Hook
  const { profileData, loading: profileLoading, fetchProfile, clearProfile } = useLeetCodeProfile();

  // Filters & Layout State
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedDifficulty, setSelectedDifficulty] = useState('All');
  const [selectedStatus, setSelectedStatus] = useState('All');
  const [selectedCompany, setSelectedCompany] = useState('');
  const [selectedTopic, setSelectedTopic] = useState('');
  const [sortBy, setSortBy] = useState('problemNumber');
  const [viewMode, setViewMode] = useState('grid');

  // Modals state
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [isSyncModalOpen, setIsSyncModalOpen] = useState(false);
  const [editingProblem, setEditingProblem] = useState(null);
  const [viewingProblem, setViewingProblem] = useState(null);
  
  // Deletion confirm state
  const [deletingId, setDeletingId] = useState(null);
  const [isResetConfirmOpen, setIsResetConfirmOpen] = useState(false);

  // Trigger celebration effect
  const triggerConfetti = () => {
    confetti({
      particleCount: 80,
      spread: 70,
      origin: { y: 0.6 }
    });
  };

  // Handle problem Save (Create / Edit)
  const handleSaveProblem = (formData) => {
    const todayStr = new Date().toISOString().split('T')[0];

    if (editingProblem) {
      setProblems(prev => prev.map(p => {
        if (p.id === editingProblem.id) {
          const wasSolvedBefore = p.status === 'Solved';
          const isSolvedNow = formData.status === 'Solved';
          if (!wasSolvedBefore && isSolvedNow) {
            triggerConfetti();
          }
          return {
            ...p,
            ...formData,
            lastRevised: todayStr
          };
        }
        return p;
      }));
    } else {
      const newProblem = {
        id: `lc-${Date.now()}`,
        createdAt: todayStr,
        lastRevised: todayStr,
        ...formData
      };
      if (formData.status === 'Solved') {
        triggerConfetti();
      }
      setProblems(prev => [newProblem, ...prev]);
    }

    setIsAddModalOpen(false);
    setEditingProblem(null);
  };

  // Quick Status change directly from card/table/drawer
  const handleStatusChange = (id, newStatus) => {
    const todayStr = new Date().toISOString().split('T')[0];
    setProblems(prev => prev.map(p => {
      if (p.id === id) {
        if (p.status !== 'Solved' && newStatus === 'Solved') {
          triggerConfetti();
        }
        return {
          ...p,
          status: newStatus,
          lastRevised: todayStr
        };
      }
      return p;
    }));
  };

  // Delete problem
  const handleDeleteProblem = (id) => {
    setProblems(prev => prev.filter(p => p.id !== id));
  };

  // Reset sample data
  const handleResetData = () => {
    setProblems(INITIAL_PROBLEMS);
    setStreakCount(5);
  };

  // Export JSON backup
  const handleExportData = () => {
    const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(problems, null, 2));
    const downloadAnchor = document.createElement('a');
    downloadAnchor.setAttribute("href", dataStr);
    downloadAnchor.setAttribute("download", `leetcode_tracker_backup_${new Date().toISOString().split('T')[0]}.json`);
    document.body.appendChild(downloadAnchor);
    downloadAnchor.click();
    downloadAnchor.remove();
  };

  // Import JSON backup
  const handleImportData = (file) => {
    const reader = new FileReader();
    reader.onload = (e) => {
      try {
        const imported = JSON.parse(e.target.result);
        if (Array.isArray(imported)) {
          setProblems(imported);
          alert('Successfully imported LeetCode problems backup!');
        } else {
          alert('Invalid backup format. Must be an array of problems.');
        }
      } catch (err) {
        alert('Failed to parse JSON file.');
      }
    };
    reader.readAsText(file);
  };

  // Reset all active filters
  const handleResetFilters = () => {
    setSearchQuery('');
    setSelectedDifficulty('All');
    setSelectedStatus('All');
    setSelectedCompany('');
    setSelectedTopic('');
  };

  // Filter & Sort Logic
  const filteredProblems = useMemo(() => {
    return problems.filter(p => {
      // Search query filter
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase();
        const matchesTitle = p.title?.toLowerCase().includes(q);
        const matchesNum = p.problemNumber?.toString().includes(q);
        const matchesNotes = p.notes?.toLowerCase().includes(q);
        const matchesTags = p.topicTags?.some(t => t.toLowerCase().includes(q));
        if (!matchesTitle && !matchesNum && !matchesNotes && !matchesTags) return false;
      }

      // Difficulty filter
      if (selectedDifficulty !== 'All' && p.difficulty !== selectedDifficulty) return false;

      // Status filter
      if (selectedStatus !== 'All' && p.status !== selectedStatus) return false;

      // Company filter
      if (selectedCompany && !p.companyTags?.some(c => c.toLowerCase() === selectedCompany.toLowerCase())) return false;

      // Topic filter
      if (selectedTopic && !p.topicTags?.includes(selectedTopic)) return false;

      return true;
    }).sort((a, b) => {
      if (sortBy === 'problemNumber') {
        return (a.problemNumber || 99999) - (b.problemNumber || 99999);
      }
      if (sortBy === 'difficulty') {
        const order = { 'Easy': 1, 'Medium': 2, 'Hard': 3 };
        return (order[a.difficulty] || 0) - (order[b.difficulty] || 0);
      }
      if (sortBy === 'lastRevised') {
        return new Date(b.lastRevised || 0) - new Date(a.lastRevised || 0);
      }
      if (sortBy === 'title') {
        return a.title.localeCompare(b.title);
      }
      return 0;
    });
  }, [problems, searchQuery, selectedDifficulty, selectedStatus, selectedCompany, selectedTopic, sortBy]);

  return (
    <div className="min-h-screen bg-[#1a1a1a] text-slate-100 flex flex-col font-sans">
      
      {/* Navigation Header */}
      <Navbar
        profileData={profileData}
        onOpenSyncModal={() => setIsSyncModalOpen(true)}
        onOpenAddModal={() => {
          setEditingProblem(null);
          setIsAddModalOpen(true);
        }}
        onExportData={handleExportData}
        onImportData={handleImportData}
        onResetData={() => setIsResetConfirmOpen(true)}
        streakCount={streakCount}
      />

      {/* Main App Container */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6">
        
        {/* Dashboard Analytics Header */}
        <StatsOverview
          problems={problems}
          profileData={profileData}
          streakCount={streakCount}
        />

        {/* Filter Controls Bar */}
        <FilterBar
          searchQuery={searchQuery}
          setSearchQuery={setSearchQuery}
          selectedDifficulty={selectedDifficulty}
          setSelectedDifficulty={setSelectedDifficulty}
          selectedStatus={selectedStatus}
          setSelectedStatus={setSelectedStatus}
          selectedCompany={selectedCompany}
          setSelectedCompany={setSelectedCompany}
          selectedTopic={selectedTopic}
          setSelectedTopic={setSelectedTopic}
          sortBy={sortBy}
          setSortBy={setSortBy}
          viewMode={viewMode}
          setViewMode={setViewMode}
          onResetFilters={handleResetFilters}
        />

        {/* Problem List Content */}
        {filteredProblems.length > 0 ? (
          viewMode === 'grid' ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {filteredProblems.map(problem => (
                <ProblemCard
                  key={problem.id}
                  problem={problem}
                  onViewDetail={(p) => setViewingProblem(p)}
                  onEdit={(p) => {
                    setEditingProblem(p);
                    setIsAddModalOpen(true);
                  }}
                  onDelete={(id) => setDeletingId(id)}
                  onStatusChange={handleStatusChange}
                />
              ))}
            </div>
          ) : (
            <ProblemTable
              problems={filteredProblems}
              onViewDetail={(p) => setViewingProblem(p)}
              onEdit={(p) => {
                setEditingProblem(p);
                setIsAddModalOpen(true);
              }}
              onDelete={(id) => setDeletingId(id)}
              onStatusChange={handleStatusChange}
            />
          )
        ) : (
          /* Empty State */
          <div className="bg-[#282828] border border-slate-700/60 rounded-2xl p-12 text-center space-y-4 my-8">
            <div className="w-14 h-14 rounded-2xl bg-[#1e1e1e] border border-slate-700 flex items-center justify-center mx-auto text-slate-500">
              <Inbox className="w-7 h-7" />
            </div>
            <div>
              <h3 className="text-lg font-bold text-white">No LeetCode problems found</h3>
              <p className="text-xs text-slate-400 mt-1 max-w-sm mx-auto">
                No problems match your current search or filter criteria. Try resetting filters or add a new problem to get started.
              </p>
            </div>
            <div className="flex items-center justify-center gap-3 pt-2">
              <button
                onClick={handleResetFilters}
                className="px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-semibold"
              >
                Reset Filters
              </button>
              <button
                onClick={() => {
                  setEditingProblem(null);
                  setIsAddModalOpen(true);
                }}
                className="px-4 py-2 rounded-xl bg-[#ffa116] hover:bg-amber-500 text-slate-950 text-xs font-bold shadow-md shadow-[#ffa116]/20"
              >
                Add New Problem
              </button>
            </div>
          </div>
        )}

      </main>

      {/* Footer */}
      <footer className="border-t border-[#282828] py-6 text-center text-xs text-slate-500">
        <p>© 2026 LeetCode Tracker PRO • Built for Coding Interview Preparation</p>
      </footer>

      {/* Modals & Drawers */}
      <ProblemModal
        isOpen={isAddModalOpen}
        onClose={() => {
          setIsAddModalOpen(false);
          setEditingProblem(null);
        }}
        onSave={handleSaveProblem}
        initialData={editingProblem}
      />

      <ProblemDetailDrawer
        problem={viewingProblem}
        onClose={() => setViewingProblem(null)}
        onEdit={(p) => {
          setViewingProblem(null);
          setEditingProblem(p);
          setIsAddModalOpen(true);
        }}
        onStatusChange={handleStatusChange}
      />

      <LeetCodeSyncModal
        isOpen={isSyncModalOpen}
        onClose={() => setIsSyncModalOpen(false)}
        profileData={profileData}
        onFetchProfile={fetchProfile}
        onClearProfile={clearProfile}
        loading={profileLoading}
      />

      <ConfirmDialog
        isOpen={Boolean(deletingId)}
        onClose={() => setDeletingId(null)}
        onConfirm={() => deletingId && handleDeleteProblem(deletingId)}
        title="Delete Problem Entry"
        message="Are you sure you want to remove this problem from your tracking list? This action cannot be undone."
      />

      <ConfirmDialog
        isOpen={isResetConfirmOpen}
        onClose={() => setIsResetConfirmOpen(false)}
        onConfirm={handleResetData}
        title="Reset to Initial Sample Data"
        message="This will overwrite your current problem tracking list with the default sample dataset. Make sure to export a JSON backup first if needed!"
      />

    </div>
  );
}
