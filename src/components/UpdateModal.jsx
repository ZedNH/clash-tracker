import React, { useState } from 'react';
import { X, RefreshCw, Download, CheckCircle2, Smartphone } from 'lucide-react';
import {
  isNativeAndroid,
  applyInAppGitHubUpdate,
  resetToBundledVersion,
  GITHUB_APK_URL,
} from '../utils/appUpdater';

export default function UpdateModal({
  isOpen,
  onClose,
  updateState,
  onRecheck,
}) {
  const [installing, setInstalling] = useState(false);
  const [error, setError] = useState('');

  if (!isOpen) return null;

  const { local, remote, hasUpdate, checking } = updateState;
  const native = isNativeAndroid();

  const handleApplyOta = async () => {
    setError('');
    setInstalling(true);
    try {
      await applyInAppGitHubUpdate(remote);
    } catch (err) {
      setError(err?.message || 'Update download failed. Check internet connection or download APK below.');
      setInstalling(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-black/50 backdrop-blur-[2px] p-0 sm:p-4"
      onClick={onClose}
    >
      <div
        className="bg-white w-full sm:max-w-md rounded-t-3xl sm:rounded-3xl border border-slate-200 shadow-2xl p-5 space-y-4"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Smartphone className="w-5 h-5 text-amber-500" />
            <h3 className="text-lg font-extrabold text-slate-900">App Updates</h3>
          </div>
          <button onClick={onClose} className="p-1.5 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-600 cursor-pointer">
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Version Comparison */}
        <div className="bg-slate-50 border border-slate-200 rounded-2xl p-4 space-y-2 text-xs">
          <div className="flex justify-between">
            <span className="text-slate-500">Installed Version:</span>
            <strong className="text-slate-900">
              v{local?.version || '1.0.0'} (Build #{local?.buildNumber || 1})
            </strong>
          </div>
          <div className="flex justify-between">
            <span className="text-slate-500">Latest on GitHub:</span>
            <strong className={hasUpdate ? 'text-amber-600' : 'text-emerald-600'}>
              {checking
                ? 'Checking...'
                : remote
                ? `v${remote.version} (Build #${remote.buildNumber})`
                : 'Offline / Not Checked'}
            </strong>
          </div>
        </div>

        {/* Status Message */}
        {hasUpdate && remote ? (
          <div className="bg-amber-50 border border-amber-200 rounded-2xl p-3.5 space-y-1.5">
            <div className="text-xs font-extrabold text-amber-800">New Update Ready!</div>
            <p className="text-xs text-amber-900/80">{remote.changelog || 'New game data & UI improvements available.'}</p>
          </div>
        ) : (
          <div className="bg-emerald-50 border border-emerald-200 rounded-2xl p-3.5 flex items-center gap-2 text-xs font-semibold text-emerald-800">
            <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
            <span>You are on the latest version!</span>
          </div>
        )}

        {error && (
          <div className="text-xs text-red-600 bg-red-50 border border-red-200 rounded-xl p-3">
            {error}
          </div>
        )}

        {/* Action Buttons */}
        <div className="space-y-2">
          {hasUpdate && (
            <button
              onClick={handleApplyOta}
              disabled={installing}
              className="w-full py-3 rounded-xl bg-amber-500 hover:bg-amber-600 disabled:opacity-60 text-white text-sm font-extrabold flex items-center justify-center gap-2 cursor-pointer"
            >
              <RefreshCw className={`w-4 h-4 ${installing ? 'animate-spin' : ''}`} />
              {installing ? 'Downloading & Updating App...' : 'Update Inside App Now'}
            </button>
          )}

          <div className="grid grid-cols-2 gap-2">
            <button
              onClick={onRecheck}
              disabled={checking || installing}
              className="py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-bold flex items-center justify-center gap-1.5 cursor-pointer"
            >
              <RefreshCw className={`w-3.5 h-3.5 ${checking ? 'animate-spin' : ''}`} />
              Check GitHub
            </button>

            <a
              href={remote?.apkUrl || GITHUB_APK_URL}
              target="_blank"
              rel="noreferrer"
              className="py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold flex items-center justify-center gap-1.5"
            >
              <Download className="w-3.5 h-3.5" />
              Download APK
            </a>
          </div>

          {native && (
            <button
              onClick={resetToBundledVersion}
              className="w-full py-1.5 text-[11px] font-medium text-slate-400 hover:text-slate-600 cursor-pointer"
            >
              Reset to built-in APK bundle
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
