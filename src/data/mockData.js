const generatePriceHistory = (basePrice, volatility, days = 7) => {
  const history = [];
  let price = basePrice;
  for (let i = 0; i < days; i++) {
    const change = (Math.random() - 0.48) * volatility * price;
    price = Math.max(price + change, basePrice * 0.7);
    history.push(parseFloat(price.toFixed(2)));
  }
  return history;
};

const coins = [
  {
    id: 'bitcoin',
    name: 'Bitcoin',
    symbol: 'BTC',
    currentPrice: 68234.50,
    marketCap: 1340000000000,
    priceChange24h: 2.34,
    priceHistory7d: [65100, 66200, 64900, 67800, 69100, 67500, 68234.50],
  },
  {
    id: 'ethereum',
    name: 'Ethereum',
    symbol: 'ETH',
    currentPrice: 3421.82,
    marketCap: 411000000000,
    priceChange24h: -1.27,
    priceHistory7d: [3520, 3480, 3540, 3390, 3320, 3380, 3421.82],
  },
  {
    id: 'solana',
    name: 'Solana',
    symbol: 'SOL',
    currentPrice: 142.67,
    marketCap: 68000000000,
    priceChange24h: 5.81,
    priceHistory7d: [128, 134, 131, 138, 145, 139, 142.67],
  },
  {
    id: 'ripple',
    name: 'XRP',
    symbol: 'XRP',
    currentPrice: 0.6234,
    marketCap: 34000000000,
    priceChange24h: 0.89,
    priceHistory7d: [0.61, 0.63, 0.60, 0.64, 0.62, 0.61, 0.6234],
  },
  {
    id: 'cardano',
    name: 'Cardano',
    symbol: 'ADA',
    currentPrice: 0.4521,
    marketCap: 16200000000,
    priceChange24h: -3.42,
    priceHistory7d: [0.47, 0.46, 0.48, 0.45, 0.43, 0.44, 0.4521],
  },
  {
    id: 'dogecoin',
    name: 'Dogecoin',
    symbol: 'DOGE',
    currentPrice: 0.1243,
    marketCap: 18000000000,
    priceChange24h: 7.21,
    priceHistory7d: [0.112, 0.118, 0.115, 0.121, 0.126, 0.119, 0.1243],
  },
];

export default coins;
