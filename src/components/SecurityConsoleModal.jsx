import React, { useState, useEffect, useRef } from 'react';
import { 
  Lock, Unlock, Key, Eye, EyeOff, Loader2, CheckCircle2, X, AlertCircle
} from 'lucide-react';
import { useProjectVisibility } from '../context/ProjectVisibilityContext';

export default function SecurityConsoleModal({ onToast }) {
  const { 
    isModalOpen, 
    closeUnlockModal, 
    showClientProjects, 
    unlockGlobally, 
    lockGlobally, 
    isSyncing 
  } = useProjectVisibility();

  const [inputCode, setInputCode] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [status, setStatus] = useState('idle'); // 'idle' | 'validating' | 'success' | 'error'
  const [errorMessage, setErrorMessage] = useState('');
  const inputRef = useRef(null);

  // Reset state whenever modal opens
  useEffect(() => {
    if (isModalOpen) {
      setInputCode('');
      setErrorMessage('');
      setStatus('idle');
      setShowPassword(false);

      setTimeout(() => {
        if (inputRef.current) {
          inputRef.current.focus();
        }
      }, 100);
    }
  }, [isModalOpen]);

  // Handle escape key
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (!isModalOpen) return;
      if (e.key === 'Escape') {
        closeUnlockModal();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isModalOpen, closeUnlockModal]);

  if (!isModalOpen) return null;

  const handleSubmit = async (e) => {
    if (e) e.preventDefault();
    if (!inputCode || isSyncing) return;

    setStatus('validating');
    setErrorMessage('');

    try {
      if (showClientProjects) {
        await lockGlobally(inputCode);
        setStatus('success');
        if (onToast) {
          onToast({ message: "Showcase locked globally." });
        }
      } else {
        await unlockGlobally(inputCode);
        setStatus('success');
        if (onToast) {
          onToast({ message: "Showcase unlocked globally!" });
        }
      }

      setTimeout(() => {
        closeUnlockModal();
      }, 700);

    } catch (err) {
      setStatus('error');
      setErrorMessage(err.message || 'Incorrect password');
    }
  };

  return (
    <div 
      className="fixed inset-0 z-[9999] flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm animate-in fade-in duration-150"
      onClick={(e) => {
        if (e.target === e.currentTarget) closeUnlockModal();
      }}
    >
      <div
        className="relative w-full max-w-sm rounded-2xl glass-panel shadow-2xl overflow-hidden text-zinc-900 dark:text-zinc-200"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Header */}
        <div className="flex items-center justify-between px-4 py-3 border-b border-zinc-900/[0.08] dark:border-white/[0.08]">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-[#e6192e]" />
            <span className="text-xs font-medium text-zinc-600 dark:text-zinc-400">
              {showClientProjects ? 'Lock Showcase' : 'Unlock Showcase'}
            </span>
          </div>

          <button
            onClick={closeUnlockModal}
            className="p-1 rounded-md text-zinc-500 dark:text-zinc-400 hover:text-zinc-950 dark:hover:text-white hover:bg-zinc-900/5 dark:hover:bg-white/10 transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Content */}
        <form onSubmit={handleSubmit} className="p-5 space-y-4">
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-xl glass-crimson text-[#e6192e]">
              {showClientProjects ? <Lock className="w-5 h-5" /> : <Unlock className="w-5 h-5" />}
            </div>
            <div>
              <h3 className="text-sm font-semibold text-zinc-950 dark:text-white">
                {showClientProjects ? 'Lock Client Showcase' : 'Unlock Client Showcase'}
              </h3>
              <p className="text-xs text-zinc-500 dark:text-zinc-400">
                {showClientProjects 
                  ? 'Enter password to lock globally' 
                  : 'Enter password to unlock globally'}
              </p>
            </div>
          </div>

          {/* Password Input */}
          <div className="space-y-1.5 pt-1">
            <div className="relative">
              <input
                ref={inputRef}
                type={showPassword ? 'text' : 'password'}
                value={inputCode}
                onChange={(e) => {
                  setInputCode(e.target.value);
                  if (status === 'error') setStatus('idle');
                }}
                disabled={isSyncing || status === 'success'}
                placeholder="Enter password..."
                className={`w-full px-3.5 py-2.5 pr-10 rounded-xl bg-white/85 dark:bg-[#0a0404]/90 border text-sm transition-colors outline-none ${
                  status === 'error'
                    ? 'border-rose-500/70 text-rose-700 dark:text-rose-200 focus:ring-1 focus:ring-rose-500/40'
                    : status === 'success'
                    ? 'border-emerald-500/70 text-emerald-700 dark:text-emerald-200'
                    : 'border-zinc-900/15 dark:border-white/10 text-zinc-950 dark:text-white focus:border-[#e6192e] focus:ring-1 focus:ring-[#e6192e]/30'
                }`}
                autoComplete="off"
              />

              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-zinc-400 hover:text-zinc-700 dark:hover:text-zinc-200 transition-colors"
              >
                {showPassword ? (
                  <EyeOff className="w-4 h-4" />
                ) : (
                  <Eye className="w-4 h-4" />
                )}
              </button>
            </div>

            {errorMessage && (
              <div className="text-xs text-rose-500 dark:text-rose-400 flex items-center gap-1.5 pt-1 animate-in fade-in">
                <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                <span>{errorMessage}</span>
              </div>
            )}
          </div>

          {/* Action Buttons */}
          <div className="flex items-center justify-end gap-2 pt-2">
            <button
              type="button"
              onClick={closeUnlockModal}
              disabled={isSyncing}
              className="px-3.5 py-2 rounded-xl glass-chip text-zinc-600 dark:text-zinc-400 hover:text-zinc-950 dark:hover:text-white text-xs transition-colors"
            >
              Cancel
            </button>

            <button
              type="submit"
              disabled={!inputCode || isSyncing || status === 'success'}
              className="px-4 py-2 rounded-xl text-xs font-semibold flex items-center gap-1.5 bg-[#e6192e] hover:bg-[#ff1e1e] text-white shadow-md transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isSyncing ? (
                <>
                  <Loader2 className="w-3.5 h-3.5 animate-spin" />
                  <span>Syncing...</span>
                </>
              ) : status === 'success' ? (
                <>
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  <span>Done</span>
                </>
              ) : showClientProjects ? (
                <>
                  <Lock className="w-3.5 h-3.5" />
                  <span>Lock</span>
                </>
              ) : (
                <>
                  <Unlock className="w-3.5 h-3.5" />
                  <span>Unlock</span>
                </>
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
