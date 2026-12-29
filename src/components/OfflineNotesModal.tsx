import { useEffect, useState } from 'react';
import {
  Bell,
  Download,
  FileJson,
  HardDriveDownload,
  Plus,
  RefreshCw,
  Trash2,
  X,
} from 'lucide-react';
import {
  deleteOfflineNote,
  getOfflineDataStatus,
  listOfflineNotes,
  saveOfflineNote,
  type OfflineDataStatus,
  type OfflineNote,
} from '../utils/indexedDb';
import {
  registerPeriodicSync,
  requestBackgroundSync,
  sendLocalPushPreview,
  warmAllOfflineAssets,
} from '../utils/pwa';

interface OfflineNotesModalProps {
  open: boolean;
  initialTitle?: string;
  initialContent?: string;
  onClose: () => void;
  onToast: (message: string) => void;
  onExportBackup: () => void;
}

export function OfflineNotesModal({
  open,
  initialTitle = '',
  initialContent = '',
  onClose,
  onToast,
  onExportBackup,
}: OfflineNotesModalProps) {
  const [notes, setNotes] = useState<OfflineNote[]>([]);
  const [title, setTitle] = useState(initialTitle);
  const [content, setContent] = useState(initialContent);
  const [status, setStatus] = useState<OfflineDataStatus | null>(null);
  const [warming, setWarming] = useState(false);

  const reload = async () => {
    const [loadedNotes, loadedStatus] = await Promise.all([
      listOfflineNotes(),
      getOfflineDataStatus(),
    ]);
    setNotes(loadedNotes);
    setStatus(loadedStatus);
  };

  useEffect(() => {
    if (!open) return;
    if (initialTitle) setTitle(initialTitle);
    if (initialContent) setContent(initialContent);
    reload().catch(() => undefined);
  }, [open, initialTitle, initialContent]);

  if (!open) return null;

  const handleSaveNote = async () => {
    const cleanTitle = title.trim() || 'Nota Refleksi';
    const cleanContent = content.trim();
    if (!cleanContent) {
      onToast('Sila tulis isi nota terlebih dahulu.');
      return;
    }
    const now = new Date().toISOString();
    const note: OfflineNote = {
      id: `${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      title: cleanTitle,
      content: cleanContent,
      createdAt: now,
      updatedAt: now,
      source: 'local',
    };
    await saveOfflineNote(note);
    await requestBackgroundSync('note_saved', { id: note.id, title: note.title });
    setTitle('');
    setContent('');
    await reload();
    onToast('Nota disimpan dalam IndexedDB.');
  };

  const handleDeleteNote = async (id: string) => {
    await deleteOfflineNote(id);
    await requestBackgroundSync('note_deleted', { id });
    await reload();
    onToast('Nota dipadam.');
  };

  const handleWarmOffline = async () => {
    setWarming(true);
    try {
      const { seededCount } = await warmAllOfflineAssets();
      await registerPeriodicSync();
      await reload();
      onToast(`Data luar talian dikemas kini (${seededCount} arkib JSON sedia).`);
    } finally {
      setWarming(false);
    }
  };

  const handleTestNotification = async () => {
    const ok = await sendLocalPushPreview(
      'Intipati — Mod Luar Talian Sedia',
      'Nota dan data JSON anda tersimpan selamat pada peranti ini.',
      '/?action=new-note',
    );
    if (ok) {
      onToast('Notifikasi ujian dihantar.');
    } else {
      onToast('Kebenaran notifikasi tidak diaktifkan atau tidak disokong.');
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-slate-950/50 backdrop-blur-[2px] p-0 sm:p-4 no-print"
      role="dialog"
      aria-modal="true"
      aria-label="Nota & Data Luar Talian"
    >
      <div className="w-full max-w-lg max-h-[90vh] flex flex-col rounded-t-3xl sm:rounded-3xl bg-[#faf9f6] dark:bg-slate-900 border border-slate-200 dark:border-slate-700 shadow-2xl animate-sheet-up overflow-hidden">
        <div className="px-5 py-4 border-b border-slate-200/80 dark:border-slate-800 flex items-center justify-between gap-3">
          <div>
            <h2 className="text-base font-bold text-slate-900 dark:text-white">
              Nota &amp; Luar Talian
            </h2>
            <p className="text-[11px] text-slate-500 dark:text-slate-400">
              Simpan nota, muat turun JSON &amp; urus notifikasi peranti
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Tutup panel nota"
            className="min-h-[36px] min-w-[36px] rounded-xl flex items-center justify-center text-slate-500 hover:bg-slate-200/70 dark:hover:bg-slate-800"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-5 space-y-5">
          {/* Borang Nota Baharu (note_taking / share_target) */}
          <section className="space-y-2.5">
            <label className="block text-xs font-semibold text-slate-700 dark:text-slate-200">
              Nota Baharu
            </label>
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Tajuk ringkas (cth: Refleksi Profil)"
              className="w-full min-h-[42px] px-3.5 rounded-2xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs text-slate-900 dark:text-white placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-lavender-400"
            />
            <textarea
              rows={3}
              value={content}
              onChange={(e) => setContent(e.target.value)}
              placeholder="Tulis catatan atau dapatan di sini. Disimpan 100% luar talian dalam IndexedDB..."
              className="w-full p-3.5 rounded-2xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs text-slate-900 dark:text-white placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-lavender-400 resize-none"
            />
            <button
              type="button"
              onClick={handleSaveNote}
              className="w-full min-h-[42px] rounded-2xl bg-lavender-600 hover:bg-lavender-500 text-white text-xs font-semibold flex items-center justify-center gap-1.5 transition-colors"
            >
              <Plus className="w-4 h-4" />
              <span>Simpan Nota</span>
            </button>
          </section>

          {/* Senarai Nota */}
          <section className="space-y-2">
            <div className="flex items-center justify-between">
              <p className="text-xs font-semibold text-slate-700 dark:text-slate-200">
                Nota Tersimpan ({notes.length})
              </p>
              <button
                type="button"
                onClick={onExportBackup}
                className="inline-flex items-center gap-1 text-[11px] font-semibold text-lavender-600 dark:text-lavender-300 hover:underline"
              >
                <FileJson className="w-3.5 h-3.5" />
                <span>Eksport .intipati</span>
              </button>
            </div>
            {notes.length === 0 ? (
              <p className="text-xs text-slate-400 dark:text-slate-500 bg-white/70 dark:bg-slate-800/50 rounded-2xl px-3.5 py-3 border border-slate-200/70 dark:border-slate-800">
                Belum ada nota disimpan. Gunakan butang Nota Baharu atau fungsi Kongsi dari aplikasi lain.
              </p>
            ) : (
              <div className="space-y-2">
                {notes.map((n) => (
                  <div
                    key={n.id}
                    className="rounded-2xl bg-white dark:bg-slate-800 border border-slate-200/80 dark:border-slate-700 p-3 flex items-start justify-between gap-3"
                  >
                    <div className="min-w-0">
                      <p className="text-xs font-bold text-slate-900 dark:text-white truncate">
                        {n.title}
                      </p>
                      <p className="text-[11px] text-slate-600 dark:text-slate-300 mt-0.5 whitespace-pre-wrap break-words">
                        {n.content}
                      </p>
                      <p className="text-[10px] text-slate-400 mt-1">
                        {new Date(n.updatedAt).toLocaleString('ms-MY')}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => handleDeleteNote(n.id)}
                      aria-label={`Padam nota ${n.title}`}
                      className="min-h-[32px] min-w-[32px] rounded-xl flex items-center justify-center text-slate-400 hover:text-rose-600 hover:bg-rose-50 dark:hover:bg-rose-950/40 shrink-0"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                ))}
              </div>
            )}
          </section>

          {/* Tindakan Luar Talian, Segerak & Notifikasi */}
          <section className="pt-2 border-t border-slate-200/70 dark:border-slate-800 space-y-2.5">
            <p className="text-xs font-semibold text-slate-700 dark:text-slate-200">
              Storan Luar Talian &amp; Notifikasi
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              <button
                type="button"
                disabled={warming}
                onClick={handleWarmOffline}
                className="min-h-[42px] px-3 rounded-2xl bg-slate-900 dark:bg-slate-800 hover:opacity-90 text-white text-xs font-semibold flex items-center justify-center gap-1.5 border border-slate-800 dark:border-slate-700 disabled:opacity-60 transition-opacity"
              >
                {warming ? (
                  <RefreshCw className="w-3.5 h-3.5 animate-spin" />
                ) : (
                  <HardDriveDownload className="w-3.5 h-3.5" />
                )}
                <span>Muat Turun Data Offline</span>
              </button>
              <button
                type="button"
                onClick={handleTestNotification}
                className="min-h-[42px] px-3 rounded-2xl bg-white dark:bg-slate-800 hover:bg-slate-50 dark:hover:bg-slate-700 text-slate-800 dark:text-slate-100 text-xs font-semibold flex items-center justify-center gap-1.5 border border-slate-200 dark:border-slate-700 transition-colors"
              >
                <Bell className="w-3.5 h-3.5 text-lavender-500" />
                <span>Uji Notifikasi</span>
              </button>
            </div>
            {status && (
              <p className="text-[11px] text-slate-500 dark:text-slate-400 leading-relaxed">
                Arkib JSON dalam IndexedDB: <strong>{status.archiveKeys.length}</strong> rekod
                {status.pendingSyncCount > 0
                  ? ` · ${status.pendingSyncCount} tugasan menunggu segerak`
                  : ''}
                {status.lastWarmAt
                  ? ` · Kemas kini terakhir: ${new Date(status.lastWarmAt).toLocaleDateString('ms-MY')}`
                  : ''}
              </p>
            )}
            <button
              type="button"
              onClick={onExportBackup}
              className="w-full min-h-[38px] px-3 rounded-2xl border border-dashed border-slate-300 dark:border-slate-700 text-[11px] font-semibold text-slate-600 dark:text-slate-300 flex items-center justify-center gap-1.5 hover:bg-white/70 dark:hover:bg-slate-800/60"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Muat Turun Fail Sandaran (.intipati / JSON)</span>
            </button>
          </section>
        </div>
      </div>
    </div>
  );
}
