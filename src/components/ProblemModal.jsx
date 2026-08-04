import React, { useState, useEffect } from 'react';
import { 
  X, 
  Sparkles, 
  Plus, 
  Trash2, 
  Code2, 
  Building2, 
  Tag, 
  Link, 
  Cpu, 
  Check 
} from 'lucide-react';
import { POPULAR_COMPANIES, POPULAR_TOPICS } from '../data/popularCompanies';
import { INITIAL_PROBLEMS } from '../data/initialData';

export function ProblemModal({ isOpen, onClose, onSave, initialData }) {
  const [formData, setFormData] = useState({
    problemNumber: '',
    title: '',
    url: '',
    difficulty: 'Easy',
    status: 'To Do',
    topicTags: [],
    companyTags: [],
    timeComplexity: '',
    spaceComplexity: '',
    notes: '',
    codeSnippet: ''
  });

  const [newTopicInput, setNewTopicInput] = useState('');
  const [newCompanyInput, setNewCompanyInput] = useState('');

  useEffect(() => {
    if (initialData) {
      setFormData({
        problemNumber: initialData.problemNumber || '',
        title: initialData.title || '',
        url: initialData.url || '',
        difficulty: initialData.difficulty || 'Easy',
        status: initialData.status || 'To Do',
        topicTags: initialData.topicTags ? [...initialData.topicTags] : [],
        companyTags: initialData.companyTags ? [...initialData.companyTags] : [],
        timeComplexity: initialData.timeComplexity || '',
        spaceComplexity: initialData.spaceComplexity || '',
        notes: initialData.notes || '',
        codeSnippet: initialData.codeSnippet || ''
      });
    } else {
      setFormData({
        problemNumber: '',
        title: '',
        url: '',
        difficulty: 'Easy',
        status: 'To Do',
        topicTags: ['Array'],
        companyTags: [],
        timeComplexity: 'O(N)',
        spaceComplexity: 'O(1)',
        notes: '',
        codeSnippet: ''
      });
    }
  }, [initialData, isOpen]);

  if (!isOpen) return null;

  const handleTemplateSelect = (e) => {
    const selectedTitle = e.target.value;
    if (!selectedTitle) return;
    const template = INITIAL_PROBLEMS.find(p => p.title === selectedTitle);
    if (template) {
      setFormData({
        problemNumber: template.problemNumber,
        title: template.title,
        url: template.url,
        difficulty: template.difficulty,
        status: template.status,
        topicTags: [...template.topicTags],
        companyTags: [...template.companyTags],
        timeComplexity: template.timeComplexity,
        spaceComplexity: template.spaceComplexity,
        notes: template.notes,
        codeSnippet: template.codeSnippet
      });
    }
  };

  const toggleCompanyTag = (companyName) => {
    setFormData(prev => {
      const exists = prev.companyTags.includes(companyName);
      return {
        ...prev,
        companyTags: exists 
          ? prev.companyTags.filter(c => c !== companyName)
          : [...prev.companyTags, companyName]
      };
    });
  };

  const toggleTopicTag = (topicName) => {
    setFormData(prev => {
      const exists = prev.topicTags.includes(topicName);
      return {
        ...prev,
        topicTags: exists
          ? prev.topicTags.filter(t => t !== topicName)
          : [...prev.topicTags, topicName]
      };
    });
  };

  const handleAddCustomTopic = () => {
    if (newTopicInput.trim() && !formData.topicTags.includes(newTopicInput.trim())) {
      setFormData(prev => ({
        ...prev,
        topicTags: [...prev.topicTags, newTopicInput.trim()]
      }));
      setNewTopicInput('');
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.title.trim()) return;

    onSave({
      ...formData,
      problemNumber: formData.problemNumber ? Number(formData.problemNumber) : null
    });
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-fadeIn overflow-y-auto">
      <div className="bg-[#282828] border border-slate-700 rounded-2xl w-full max-w-2xl overflow-hidden shadow-2xl my-8">
        
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-slate-700 bg-[#1e1e1e]">
          <div className="flex items-center gap-2">
            <Code2 className="w-5 h-5 text-[#ffa116]" />
            <h3 className="text-lg font-bold text-white">
              {initialData ? 'Edit Problem Entry' : 'Add LeetCode Problem'}
            </h3>
          </div>
          <button onClick={onClose} className="text-slate-400 hover:text-white p-1 rounded-lg">
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Quick Pre-fill Template Helper */}
        {!initialData && (
          <div className="px-6 py-3 bg-[#202020] border-b border-slate-700/60 flex items-center justify-between gap-3 text-xs">
            <span className="text-slate-300 flex items-center gap-1.5 font-medium">
              <Sparkles className="w-4 h-4 text-[#ffa116]" />
              Quick Pre-fill Template:
            </span>
            <select
              onChange={handleTemplateSelect}
              defaultValue=""
              className="bg-[#1e1e1e] border border-slate-700 text-slate-200 rounded-lg px-3 py-1.5 focus:outline-none text-xs cursor-pointer font-medium"
            >
              <option value="" disabled>Select a popular LeetCode problem...</option>
              {INITIAL_PROBLEMS.map(p => (
                <option key={p.id} value={p.title}>
                  #{p.problemNumber} - {p.title} ({p.difficulty})
                </option>
              ))}
            </select>
          </div>
        )}

        {/* Form Body */}
        <form onSubmit={handleSubmit} className="p-6 space-y-5 text-xs max-h-[75vh] overflow-y-auto">
          
          {/* Row 1: Problem #, Title, URL */}
          <div className="grid grid-cols-1 sm:grid-cols-12 gap-3">
            <div className="sm:col-span-3">
              <label className="block text-slate-300 font-semibold mb-1">Problem #</label>
              <input
                type="number"
                value={formData.problemNumber}
                onChange={(e) => setFormData({ ...formData, problemNumber: e.target.value })}
                placeholder="e.g. 1"
                className="w-full bg-[#1e1e1e] border border-slate-700 rounded-xl px-3 py-2 text-white focus:outline-none focus:border-[#ffa116]"
              />
            </div>

            <div className="sm:col-span-9">
              <label className="block text-slate-300 font-semibold mb-1">Problem Title *</label>
              <input
                type="text"
                required
                value={formData.title}
                onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                placeholder="e.g. Two Sum"
                className="w-full bg-[#1e1e1e] border border-slate-700 rounded-xl px-3 py-2 text-white focus:outline-none focus:border-[#ffa116]"
              />
            </div>
          </div>

          <div>
            <label className="block text-slate-300 font-semibold mb-1">LeetCode URL</label>
            <div className="relative">
              <input
                type="url"
                value={formData.url}
                onChange={(e) => setFormData({ ...formData, url: e.target.value })}
                placeholder="https://leetcode.com/problems/..."
                className="w-full bg-[#1e1e1e] border border-slate-700 rounded-xl pl-9 pr-3 py-2 text-white focus:outline-none focus:border-[#ffa116]"
              />
              <Link className="w-4 h-4 text-slate-500 absolute left-3 top-2.5" />
            </div>
          </div>

          {/* Row 2: Difficulty & Status */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-slate-300 font-semibold mb-1">Difficulty</label>
              <select
                value={formData.difficulty}
                onChange={(e) => setFormData({ ...formData, difficulty: e.target.value })}
                className="w-full bg-[#1e1e1e] border border-slate-700 rounded-xl px-3 py-2 text-white focus:outline-none focus:border-[#ffa116] cursor-pointer"
              >
                <option value="Easy">Easy</option>
                <option value="Medium">Medium</option>
                <option value="Hard">Hard</option>
              </select>
            </div>

            <div>
              <label className="block text-slate-300 font-semibold mb-1">Status</label>
              <select
                value={formData.status}
                onChange={(e) => setFormData({ ...formData, status: e.target.value })}
                className="w-full bg-[#1e1e1e] border border-slate-700 rounded-xl px-3 py-2 text-white focus:outline-none focus:border-[#ffa116] cursor-pointer"
              >
                <option value="To Do">To Do</option>
                <option value="In Progress">In Progress</option>
                <option value="Solved">Solved</option>
                <option value="Needs Revision">Needs Revision</option>
              </select>
            </div>
          </div>

          {/* Row 3: Complexities */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-slate-300 font-semibold mb-1">Time Complexity</label>
              <input
                type="text"
                value={formData.timeComplexity}
                onChange={(e) => setFormData({ ...formData, timeComplexity: e.target.value })}
                placeholder="e.g. O(N log N)"
                className="w-full bg-[#1e1e1e] border border-slate-700 rounded-xl px-3 py-2 text-white font-mono focus:outline-none focus:border-[#ffa116]"
              />
            </div>
            <div>
              <label className="block text-slate-300 font-semibold mb-1">Space Complexity</label>
              <input
                type="text"
                value={formData.spaceComplexity}
                onChange={(e) => setFormData({ ...formData, spaceComplexity: e.target.value })}
                placeholder="e.g. O(1)"
                className="w-full bg-[#1e1e1e] border border-slate-700 rounded-xl px-3 py-2 text-white font-mono focus:outline-none focus:border-[#ffa116]"
              />
            </div>
          </div>

          {/* Company Tags Picker */}
          <div>
            <label className="block text-slate-300 font-semibold mb-1.5 flex items-center gap-1.5">
              <Building2 className="w-4 h-4 text-purple-400" />
              Company Tags
            </label>
            <div className="flex flex-wrap gap-1.5 mb-2">
              {POPULAR_COMPANIES.map(c => {
                const isSelected = formData.companyTags.includes(c.name);
                return (
                  <button
                    type="button"
                    key={c.id}
                    onClick={() => toggleCompanyTag(c.name)}
                    className={`px-2.5 py-1 rounded-lg border transition-all flex items-center gap-1 ${
                      isSelected
                        ? `${c.bg} ${c.text} ${c.border} font-bold ring-1 ring-purple-500/50`
                        : 'bg-[#1e1e1e] text-slate-400 border-slate-700 hover:text-white'
                    }`}
                  >
                    {isSelected && <Check className="w-3 h-3" />}
                    {c.name}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Topic Tags Picker */}
          <div>
            <label className="block text-slate-300 font-semibold mb-1.5 flex items-center gap-1.5">
              <Tag className="w-4 h-4 text-[#ffa116]" />
              Topic Tags
            </label>
            <div className="flex flex-wrap gap-1 mb-2 max-h-24 overflow-y-auto p-2 bg-[#1e1e1e] rounded-xl border border-slate-700/60">
              {POPULAR_TOPICS.map(topic => {
                const isSelected = formData.topicTags.includes(topic);
                return (
                  <button
                    type="button"
                    key={topic}
                    onClick={() => toggleTopicTag(topic)}
                    className={`px-2 py-0.5 rounded text-[11px] transition-all ${
                      isSelected
                        ? 'bg-[#ffa116] text-slate-950 font-bold'
                        : 'bg-[#282828] text-slate-400 hover:text-white border border-slate-700'
                    }`}
                  >
                    {topic}
                  </button>
                );
              })}
            </div>
            
            {/* Add Custom Tag */}
            <div className="flex gap-2">
              <input
                type="text"
                value={newTopicInput}
                onChange={(e) => setNewTopicInput(e.target.value)}
                placeholder="Add custom topic..."
                className="bg-[#1e1e1e] border border-slate-700 rounded-lg px-3 py-1.5 text-white focus:outline-none text-xs flex-1"
              />
              <button
                type="button"
                onClick={handleAddCustomTopic}
                className="px-3 py-1.5 bg-slate-700 hover:bg-slate-600 text-white rounded-lg font-semibold text-xs"
              >
                Add
              </button>
            </div>
          </div>

          {/* Solution Approach Notes */}
          <div>
            <label className="block text-slate-300 font-semibold mb-1">Solution Approach & Key Insights</label>
            <textarea
              rows={3}
              value={formData.notes}
              onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
              placeholder="Outline the core algorithm strategy, edge cases to watch out for..."
              className="w-full bg-[#1e1e1e] border border-slate-700 rounded-xl px-3 py-2 text-white focus:outline-none focus:border-[#ffa116] font-sans"
            />
          </div>

          {/* Code Snippet Editor */}
          <div>
            <label className="block text-slate-300 font-semibold mb-1">Code Solution Snippet</label>
            <textarea
              rows={5}
              value={formData.codeSnippet}
              onChange={(e) => setFormData({ ...formData, codeSnippet: e.target.value })}
              placeholder="Paste code solution snippet..."
              className="w-full bg-[#1e1e1e] border border-slate-700 rounded-xl px-3 py-2 text-emerald-400 font-mono focus:outline-none focus:border-[#ffa116] text-xs leading-relaxed"
            />
          </div>

          {/* Footer Actions */}
          <div className="pt-4 border-t border-slate-700 flex items-center justify-end gap-3">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 rounded-xl bg-slate-800 text-slate-300 hover:bg-slate-700 font-semibold transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-5 py-2 rounded-xl bg-[#ffa116] hover:bg-amber-500 text-slate-950 font-bold shadow-lg shadow-[#ffa116]/20 transition-all"
            >
              {initialData ? 'Update Problem' : 'Save Problem'}
            </button>
          </div>

        </form>

      </div>
    </div>
  );
}
