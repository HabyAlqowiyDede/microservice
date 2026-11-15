// src/components/AsyncView.jsx

// Menampilkan status memuat atau error,
// dan isi halaman hanya kalau data sudah siap.
export default function AsyncView({ loading, error, onRetry, children }) {
  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center rounded-lg border border-stone-200/80 bg-white/70 py-16 text-center">
        <div className="mb-3 h-7 w-7 animate-spin rounded-full border-2 border-emerald-200 border-t-emerald-700" />
        <p className="text-sm font-medium text-stone-600">Memuat...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="alert alert-error rounded-lg border border-rose-200 bg-rose-50/80 p-6 text-center">
        <p className="text-sm font-medium text-rose-800">{error.message}</p>

        <button
          type="button"
          onClick={onRetry}
          className="mt-4 rounded-lg bg-rose-700 px-4 py-2 text-xs font-semibold uppercase tracking-wider text-white transition hover:bg-rose-800"
        >
          Coba lagi
        </button>
      </div>
    );
  }

  return children;
}
