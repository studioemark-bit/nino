import React from 'react';
import { useApp } from '../context/AppContext';
import { FolderKanban, Save, X, AlertTriangle } from 'lucide-react';

export const SaveConfirmModal: React.FC = () => {
  const {
    showSaveConfirmModal,
    confirmSaveAndNavigate,
    discardAndNavigate,
    cancelNavigation,
    activeProject,
  } = useApp();

  if (!showSaveConfirmModal) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="w-full max-w-md bg-slate-900 border border-slate-800 rounded-2xl shadow-2xl p-6 space-y-5 text-slate-100 relative">
        <div className="flex items-center gap-3.5">
          <div className="w-12 h-12 rounded-2xl bg-amber-500/10 border border-amber-500/30 flex items-center justify-center text-amber-400 shrink-0">
            <FolderKanban className="w-6 h-6" />
          </div>
          <div>
            <h3 className="text-lg font-bold text-white">Save to Projects?</h3>
            <p className="text-xs text-slate-400 mt-0.5">
              You have in-progress edits for <span className="font-semibold text-slate-200">"{activeProject?.title || 'Current Project'}"</span>.
            </p>
          </div>
        </div>

        <p className="text-xs text-slate-300 leading-relaxed bg-slate-950/80 p-3.5 rounded-xl border border-slate-800/80">
          Nino continuously auto-saves your progress to local storage. Would you like to confirm and finalize this snapshot in your Projects library before leaving?
        </p>

        <div className="flex flex-col sm:flex-row gap-2.5 pt-2">
          <button
            id="save-dialog-confirm-btn"
            onClick={confirmSaveAndNavigate}
            className="flex-1 flex items-center justify-center gap-2 py-2.5 px-4 bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-bold rounded-xl shadow-lg shadow-indigo-900/30 active:scale-95 transition-all"
          >
            <Save className="w-4 h-4" />
            <span>Save to Projects</span>
          </button>

          <button
            id="save-dialog-discard-btn"
            onClick={discardAndNavigate}
            className="py-2.5 px-4 bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-semibold rounded-xl transition-all"
          >
            Don't Save
          </button>

          <button
            id="save-dialog-cancel-btn"
            onClick={cancelNavigation}
            className="py-2.5 px-4 bg-slate-950 hover:bg-slate-800 border border-slate-700 text-slate-400 hover:text-white text-xs font-medium rounded-xl transition-all"
          >
            Cancel
          </button>
        </div>
      </div>
    </div>
  );
};
