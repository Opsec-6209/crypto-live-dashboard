import { useState, useEffect } from 'react';
import Header from './components/Header';
import CryptoCard from './components/CryptoCard';
import useCryptoData from './hooks/useCryptoData';

function SkeletonCard() {
  return (
    <div className="rounded-xl border border-white/[0.08] bg-white/[0.03] p-5 animate-pulse">
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-white/[0.06]" />
          <div className="space-y-2">
            <div className="h-3 w-20 rounded bg-white/[0.06]" />
            <div className="h-2 w-10 rounded bg-white/[0.04]" />
          </div>
        </div>
        <div className="h-5 w-14 rounded bg-white/[0.06]" />
      </div>
      <div className="space-y-2 mb-3">
        <div className="h-7 w-28 rounded bg-white/[0.06]" />
        <div className="h-3 w-20 rounded bg-white/[0.04]" />
      </div>
      <div className="h-10 rounded bg-white/[0.04]" />
    </div>
  );
}

function ErrorMessage({ message, onRetry }) {
  return (
    <div className="flex flex-col items-center justify-center py-20 text-center">
      <div className="text-4xl mb-4">&#x26A0;</div>
      <h2 className="text-lg font-semibold text-slate-300 mb-2">
        Connection Error
      </h2>
      <p className="text-sm text-slate-500 mb-6 max-w-md">{message}</p>
      <button
        onClick={onRetry}
        className="px-5 py-2 rounded-lg bg-white/[0.08] border border-white/[0.1] text-sm font-medium text-slate-300 hover:bg-white/[0.12] hover:border-white/[0.2] transition-all duration-200"
      >
        Retry
      </button>
    </div>
  );
}

export default function App() {
  const { data, loading, error } = useCryptoData();
  const [retryKey, setRetryKey] = useState(0);

  const handleRetry = () => {
    setRetryKey((k) => k + 1);
    window.location.reload();
  };

  useEffect(() => {
    document.title = loading ? 'Loading...' : 'Crypto Live Dashboard';
  }, [loading]);

  return (
    <div className="min-h-screen bg-slate-950">
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-40 w-96 h-96 rounded-full bg-violet-500/[0.03] blur-3xl" />
        <div className="absolute -bottom-40 -left-40 w-96 h-96 rounded-full bg-cyan-500/[0.03] blur-3xl" />
      </div>

      <main className="relative max-w-6xl mx-auto px-4 py-8 sm:px-6 lg:px-8">
        <Header />

        {error && <ErrorMessage message={error} onRetry={handleRetry} />}

        {loading && !error && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {Array.from({ length: 6 }).map((_, i) => (
              <SkeletonCard key={i} />
            ))}
          </div>
        )}

        {!loading && !error && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {data.map((coin) => (
              <CryptoCard key={coin.id} coin={coin} />
            ))}
          </div>
        )}
      </main>
    </div>
  );
}
