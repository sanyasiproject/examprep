import React, { useRef, useState } from 'react';

const PREFIX = 'examprep_';
const SKIP = ['examprep_theme'];

// All saved app data (progress, favourites, history) as a plain object
function collect() {
  const data = {};
  Object.keys(localStorage)
    .filter(k => k.startsWith(PREFIX) && !SKIP.includes(k))
    .forEach(k => { data[k] = localStorage.getItem(k); });
  return data;
}

// Export / import of saved progress as a JSON file
function ProgressBackup() {
  const fileRef = useRef(null);
  const [message, setMessage] = useState('');

  const exportProgress = () => {
    const payload = { app: 'examprep', version: 1, exportedAt: new Date().toISOString(), data: collect() };
    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `examprep-progress-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
    setMessage(`Exported ${Object.keys(payload.data).length} saved items.`);
  };

  const importProgress = async (e) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;
    try {
      const payload = JSON.parse(await file.text());
      const entries = Object.entries(payload?.data || {}).filter(([k, v]) => k.startsWith(PREFIX) && typeof v === 'string');
      if (payload?.app !== 'examprep' || entries.length === 0) {
        setMessage('That file is not an ExamPrep progress backup.');
        return;
      }
      if (!window.confirm(`Replace your current progress with the ${entries.length} items from this backup?`)) return;
      Object.keys(collect()).forEach(k => localStorage.removeItem(k));
      entries.forEach(([k, v]) => localStorage.setItem(k, v));
      window.location.reload();
    } catch {
      setMessage('Could not read that file.');
    }
  };

  return (
    <div className="db-backup">
      <div className="db-backup-text">
        <strong>Backup</strong>
        <span>Progress is saved only in this browser. Export it to keep a copy or move to another device.</span>
      </div>
      <div className="db-backup-actions">
        <button className="db-backup-btn" onClick={exportProgress}>⬇ Export</button>
        <button className="db-backup-btn" onClick={() => fileRef.current?.click()}>⬆ Import</button>
        <input ref={fileRef} type="file" accept="application/json,.json" hidden onChange={importProgress} />
      </div>
      {message && <p className="db-backup-msg">{message}</p>}
    </div>
  );
}

export default ProgressBackup;
