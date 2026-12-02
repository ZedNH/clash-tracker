import React, { useState } from 'react';
import { X, Check } from 'lucide-react';
import { parseCoCJsonExport, createSampleCoCExportJson } from '../utils/jsonImporter';

export default function JsonImportModal({ isOpen, onClose, onImportSuccess, currentVillageState }) {
  const [jsonText, setJsonText] = useState('');
  const [error, setError] = useState('');
  const [copied, setCopied] = useState(false);

  if (!isOpen) return null;

  const handleImport = () => {
    setError('');
    try {
      const trimmed = jsonText.trim();
      if (!trimmed) {
        setError('Please paste your village JSON first.');
        return;
      }
      const raw = JSON.parse(trimmed);
      if (raw.clashForgeBackup) {
        onImportSuccess(raw);
        onClose();
        return;
      }
      const parsed = parseCoCJsonExport(trimmed);
      onImportSuccess(parsed);
      onClose();
    } catch (err) {
      setError(err.message || 'Invalid JSON.');
    }
  };

  const handleCopyBackup = () => {
    navigator.clipboard.writeText(JSON.stringify({ clashForgeBackup: true, ...currentVillageState }, null, 2));
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4">
      <div className="bg-white rounded-2xl max-w-lg w-full p-5 shadow-xl space-y-4 border border-slate-200">
        <div className="flex items-center justify-between">
          <h3 className="text-lg font-extrabold text-slate-900">Import Village from Game</h3>
          <button onClick={onClose} className="p-1 rounded-lg text-slate-400 hover:text-slate-700 cursor-pointer">
            <X className="w-5 h-5" />
          </button>
        </div>

        <p className="text-xs text-slate-600 bg-slate-50 border border-slate-200 rounded-xl p-3">
          In Clash of Clans: open <strong>Settings → More Settings → Data Export → Copy</strong>, then paste below.
        </p>

        <div className="flex items-center justify-between gap-2">
          <button
            type="button"
            onClick={() => {
              setError('');
              setJsonText(createSampleCoCExportJson());
            }}
            className="text-xs font-semibold text-amber-600 hover:underline cursor-pointer"
          >
            Try Sample TH15 Village
          </button>

          <button
            type="button"
            onClick={handleCopyBackup}
            className="text-xs font-semibold text-slate-600 hover:text-slate-900 flex items-center gap-1 cursor-pointer"
          >
            {copied ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : null}
            {copied ? 'Backup Copied!' : 'Copy My Backup'}
          </button>
        </div>

        <textarea
          rows={6}
          value={jsonText}
          onChange={(e) => setJsonText(e.target.value)}
          placeholder='Paste {"tag":"#...","buildings":[...]} here'
          className="w-full rounded-xl bg-slate-50 border border-slate-200 p-3 font-mono text-xs text-slate-800 focus:outline-none focus:border-amber-500"
        />

        {error && <p className="text-xs font-medium text-red-600">{error}</p>}

        <div className="flex justify-end gap-2">
          <button
            onClick={onClose}
            className="px-4 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold cursor-pointer"
          >
            Cancel
          </button>
          <button
            onClick={handleImport}
            className="px-5 py-2 rounded-xl bg-amber-500 hover:bg-amber-600 text-white text-xs font-bold cursor-pointer"
          >
            Import Village
          </button>
        </div>
      </div>
    </div>
  );
}
