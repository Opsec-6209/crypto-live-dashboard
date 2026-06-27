import SparklineChart from './SparklineChart';

const formatPrice = (price) => {
  if (price >= 1000) {
    return `$${price.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
  }
  if (price >= 1) {
    return `$${price.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
  }
  return `$${price.toFixed(4)}`;
};

const formatMarketCap = (cap) => {
  if (cap >= 1_000_000_000_000) return `$${(cap / 1_000_000_000_000).toFixed(2)}T`;
  if (cap >= 1_000_000_000) return `$${(cap / 1_000_000_000).toFixed(2)}B`;
  if (cap >= 1_000_000) return `$${(cap / 1_000_000).toFixed(2)}M`;
  return `$${cap.toLocaleString()}`;
};

export default function CryptoCard({ coin }) {
  const isPositive = coin.priceChange24h >= 0;

  return (
    <div className="group relative rounded-xl border border-white/[0.08] bg-white/[0.03] backdrop-blur-xl p-5 transition-all duration-300 hover:border-white/[0.15] hover:bg-white/[0.05] hover:shadow-[0_0_30px_rgba(139,92,246,0.08)]">
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-3">
          <div className="flex items-center justify-center w-10 h-10 rounded-full bg-white/[0.05] text-sm font-bold mono text-slate-300">
            {coin.symbol.slice(0, 2)}
          </div>
          <div>
            <h3 className="font-semibold text-slate-200 text-sm">{coin.name}</h3>
            <span className="text-xs text-slate-500 mono">{coin.symbol}</span>
          </div>
        </div>
        <div
          className={`flex items-center gap-1 text-sm font-semibold mono ${
            isPositive ? 'text-green-400' : 'text-red-400'
          }`}
        >
          <span className="text-xs">{isPositive ? '\u25B2' : '\u25BC'}</span>
          {isPositive ? '+' : ''}
          {coin.priceChange24h.toFixed(2)}%
        </div>
      </div>

      <div className="mb-3">
        <div className="text-2xl font-bold mono tracking-tight text-slate-100">
          {formatPrice(coin.currentPrice)}
        </div>
        <div className="text-xs text-slate-500 mt-0.5">
          MCap: {formatMarketCap(coin.marketCap)}
        </div>
      </div>

      <SparklineChart data={coin.priceHistory7d} isPositive={isPositive} />
    </div>
  );
}
