import React, { useState } from 'react';
import {
  Box,
  Card,
  CardContent,
  Typography,
  TextField,
  Select,
  MenuItem,
  FormControl,
  InputLabel,
  Button,
  Grid,
  CircularProgress,
  Tooltip,
  IconButton,
  Alert,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Chip
} from '@mui/material';
import { PlayArrow as PlayIcon, InfoOutlined as InfoIcon, Download as DownloadIcon } from '@mui/icons-material';
import { XAxis, YAxis, CartesianGrid, Tooltip as RechartsTooltip, Legend, ResponsiveContainer, Area, AreaChart } from 'recharts';

const Backtesting = () => {
  const [loading, setLoading] = useState(false);
  const [hasResults, setHasResults] = useState(false);
  const [error, setError] = useState(null);
  const [chartData, setChartData] = useState([]);
  const [metrics, setMetrics] = useState({});
  const [trades, setTrades] = useState([]);
  
  const [formData, setFormData] = useState({
    pair: 'btc-bitcoin',
    startDate: '2024-01-01',
    endDate: '2024-12-31',
    strategy: 'sma_crossover',
    initialCapital: 10000,
    shortPeriod: 20,
    longPeriod: 50,
    rsiPeriod: 14,
    rsiOverbought: 70,
    rsiOversold: 30
  });

  const strategies = [
    { value: 'sma_crossover', label: 'SMA Crossover', description: 'Buy when short SMA crosses above long SMA' },
    { value: 'ema_crossover', label: 'EMA Crossover', description: 'Buy when short EMA crosses above long EMA' },
    { value: 'rsi', label: 'RSI Strategy', description: 'Buy when RSI < 30, sell when RSI > 70' },
    { value: 'macd', label: 'MACD Signal', description: 'Buy/sell on MACD line crossovers' },
    { value: 'bollinger_bands', label: 'Bollinger Bands', description: 'Buy at lower band, sell at upper band' },
    { value: 'golden_cross', label: 'Golden Cross', description: '50-day MA crosses above 200-day MA' },
    { value: 'mean_reversion', label: 'Mean Reversion', description: 'Buy when price deviates below mean' },
    { value: 'momentum', label: 'Momentum', description: 'Buy when momentum is positive and increasing' }
  ];

  const cryptoPairs = [
    { value: 'btc-bitcoin', label: 'BTC/USD' },
    { value: 'eth-ethereum', label: 'ETH/USD' },
    { value: 'ada-cardano', label: 'ADA/USD' },
    { value: 'sol-solana', label: 'SOL/USD' },
    { value: 'dot-polkadot', label: 'DOT/USD' },
    { value: 'xrp-xrp', label: 'XRP/USD' },
    { value: 'doge-dogecoin', label: 'DOGE/USD' },
    { value: 'avax-avalanche', label: 'AVAX/USD' }
  ];

  const fetchHistoricalData = async () => {
    const startTimestamp = new Date(formData.startDate).getTime() / 1000;
    const endTimestamp = new Date(formData.endDate).getTime() / 1000;
    const coinId = formData.pair.split('-')[1];
    
    const response = await fetch(
      `https://api.coingecko.com/api/v3/coins/${coinId}/market_chart/range?vs_currency=usd&from=${startTimestamp}&to=${endTimestamp}`
    );

    if (!response.ok) throw new Error('Failed to fetch historical data. Please try with a shorter date range.');

    const data = await response.json();

    return data.prices.map(([timestamp, price]) => ({
      timestamp,
      date: new Date(timestamp).toISOString().split('T')[0],
      price
    }));
  };


  const calculateSMA = (data, period) => {
    const sma = [];
    for (let i = 0; i < data.length; i++) {
      if (i < period - 1) {
        sma.push(null);
      } else {
        const sum = data.slice(i - period + 1, i + 1).reduce((a, b) => a + b.price, 0);
        sma.push(sum / period);
      }
    }
    return sma;
  };

  const calculateEMA = (data, period) => {
    const ema = [];
    const multiplier = 2 / (period + 1);
    
    let emaValue = data.slice(0, period).reduce((a, b) => a + b.price, 0) / period;
    ema.push(...Array(period - 1).fill(null), emaValue);
    
    for (let i = period; i < data.length; i++) {
      emaValue = (data[i].price - emaValue) * multiplier + emaValue;
      ema.push(emaValue);
    }
    return ema;
  };

  const calculateRSI = (data, period) => {
    const rsi = Array(period).fill(null);
    const changes = data.slice(1).map((d, i) => d.price - data[i].price);
    
    for (let i = period; i < data.length; i++) {
      const recentChanges = changes.slice(i - period, i);
      const gains = recentChanges.filter(c => c > 0).reduce((a, b) => a + b, 0) / period;
      const losses = Math.abs(recentChanges.filter(c => c < 0).reduce((a, b) => a + b, 0)) / period;
      
      const rs = gains / (losses || 1);
      rsi.push(100 - (100 / (1 + rs)));
    }
    return rsi;
  };

  const runBacktest = (historicalData, strategy) => {
    let capital = formData.initialCapital;
    let position = 0;
    let trades = [];
    let portfolioValue = [];
    
    const shortMA = strategy === 'ema_crossover' 
      ? calculateEMA(historicalData, formData.shortPeriod)
      : calculateSMA(historicalData, formData.shortPeriod);
    const longMA = strategy === 'ema_crossover'
      ? calculateEMA(historicalData, formData.longPeriod)
      : calculateSMA(historicalData, formData.longPeriod);
    const rsi = calculateRSI(historicalData, formData.rsiPeriod);

    for (let i = 1; i < historicalData.length; i++) {
      const currentPrice = historicalData[i].price;
      let signal = null;

      switch (strategy) {
        case 'sma_crossover':
        case 'ema_crossover':
          if (shortMA[i] && longMA[i] && shortMA[i-1] && longMA[i-1]) {
            if (shortMA[i] > longMA[i] && shortMA[i-1] <= longMA[i-1] && position === 0) {
              signal = 'BUY';
            } else if (shortMA[i] < longMA[i] && shortMA[i-1] >= longMA[i-1] && position > 0) {
              signal = 'SELL';
            }
          }
          break;
        
        case 'rsi':
          if (rsi[i]) {
            if (rsi[i] < formData.rsiOversold && position === 0) {
              signal = 'BUY';
            } else if (rsi[i] > formData.rsiOverbought && position > 0) {
              signal = 'SELL';
            }
          }
          break;

        case 'bollinger_bands':
          const sma = calculateSMA(historicalData.slice(Math.max(0, i - 20), i + 1), 20);
          const stdDev = Math.sqrt(
            historicalData.slice(Math.max(0, i - 20), i + 1)
              .reduce((sum, d) => sum + Math.pow(d.price - sma[sma.length - 1], 2), 0) / 20
          );
          const lowerBand = sma[sma.length - 1] - 2 * stdDev;
          const upperBand = sma[sma.length - 1] + 2 * stdDev;
          
          if (currentPrice <= lowerBand && position === 0) signal = 'BUY';
          if (currentPrice >= upperBand && position > 0) signal = 'SELL';
          break;

        case 'golden_cross':
          const ma50 = calculateSMA(historicalData.slice(0, i + 1), 50);
          const ma200 = calculateSMA(historicalData.slice(0, i + 1), 200);
          if (ma50[i] && ma200[i] && ma50[i-1] && ma200[i-1]) {
            if (ma50[i] > ma200[i] && ma50[i-1] <= ma200[i-1] && position === 0) signal = 'BUY';
            if (ma50[i] < ma200[i] && ma50[i-1] >= ma200[i-1] && position > 0) signal = 'SELL';
          }
          break;

        case 'momentum':
          const momentum = i >= 10 ? currentPrice - historicalData[i - 10].price : 0;
          if (momentum > 0 && position === 0) signal = 'BUY';
          if (momentum < 0 && position > 0) signal = 'SELL';
          break;

        default:
          break;
      }

      if (signal === 'BUY') {
        position = capital / currentPrice;
        trades.push({
          date: historicalData[i].date,
          type: 'BUY',
          price: currentPrice,
          quantity: position,
          value: capital
        });
        capital = 0;
      } else if (signal === 'SELL') {
        capital = position * currentPrice;
        trades.push({
          date: historicalData[i].date,
          type: 'SELL',
          price: currentPrice,
          quantity: position,
          value: capital
        });
        position = 0;
      }

      const currentValue = capital + (position * currentPrice);
      portfolioValue.push({
        date: historicalData[i].date,
        value: currentValue,
        price: currentPrice,
        benchmark: (currentPrice / historicalData[0].price) * formData.initialCapital
      });
    }

    return { trades, portfolioValue };
  };

  const calculateMetrics = (portfolioValue, trades) => {
    const finalValue = portfolioValue[portfolioValue.length - 1].value;
    const totalReturn = ((finalValue - formData.initialCapital) / formData.initialCapital) * 100;
    
    let maxValue = formData.initialCapital;
    let maxDrawdown = 0;
    portfolioValue.forEach(p => {
      if (p.value > maxValue) maxValue = p.value;
      const drawdown = ((maxValue - p.value) / maxValue) * 100;
      if (drawdown > maxDrawdown) maxDrawdown = drawdown;
    });

    const winningTrades = trades.filter((t, i) => {
      if (t.type === 'SELL' && i > 0) {
        return t.price > trades[i - 1].price;
      }
      return false;
    });
    const winRate = trades.length > 0 ? (winningTrades.length / (trades.length / 2)) * 100 : 0;

    const returns = portfolioValue.slice(1).map((p, i) => 
      (p.value - portfolioValue[i].value) / portfolioValue[i].value
    );
    const avgReturn = returns.reduce((a, b) => a + b, 0) / returns.length;
    const stdDev = Math.sqrt(
      returns.reduce((sum, r) => sum + Math.pow(r - avgReturn, 2), 0) / returns.length
    );
    const sharpeRatio = (avgReturn / stdDev) * Math.sqrt(252);

    return {
      totalReturn: totalReturn.toFixed(2),
      finalValue: finalValue.toFixed(2),
      maxDrawdown: maxDrawdown.toFixed(2),
      winRate: winRate.toFixed(2),
      sharpeRatio: sharpeRatio.toFixed(2),
      totalTrades: trades.length,
      winningTrades: winningTrades.length,
      losingTrades: (trades.length / 2) - winningTrades.length
    };
  };

  const handleRunBacktest = async () => {
    setLoading(true);
    setError(null);
    setHasResults(false);

    try {
      const historicalData = await fetchHistoricalData();
      
      if (historicalData.length < formData.longPeriod) {
        throw new Error('Not enough historical data for the selected period');
      }

      const { trades, portfolioValue } = runBacktest(historicalData, formData.strategy);
      const calculatedMetrics = calculateMetrics(portfolioValue, trades);

      setChartData(portfolioValue);
      setMetrics(calculatedMetrics);
      setTrades(trades);
      setHasResults(true);
    } catch (err) {
      setError(err.message || 'Failed to run backtest');
    } finally {
      setLoading(false);
    }
  };

  const downloadPDF = () => {
    const strategyName = strategies.find(s => s.value === formData.strategy)?.label || formData.strategy;
    const pairName = cryptoPairs.find(p => p.value === formData.pair)?.label || formData.pair;
    
    let pdfContent = `BACKTESTING STRATEGY REPORT\n\n`;
    pdfContent += `Generated on: ${new Date().toLocaleString()}\n\n`;
    pdfContent += `CONFIGURATION\n`;
    pdfContent += `${'='.repeat(50)}\n`;
    pdfContent += `Trading Pair: ${pairName}\n`;
    pdfContent += `Strategy: ${strategyName}\n`;
    pdfContent += `Period: ${formData.startDate} to ${formData.endDate}\n`;
    pdfContent += `Initial Capital: $${formData.initialCapital.toLocaleString()}\n\n`;
    
    if (formData.strategy === 'sma_crossover' || formData.strategy === 'ema_crossover') {
      pdfContent += `Short Period: ${formData.shortPeriod}\n`;
      pdfContent += `Long Period: ${formData.longPeriod}\n\n`;
    }
    
    if (formData.strategy === 'rsi') {
      pdfContent += `RSI Period: ${formData.rsiPeriod}\n`;
      pdfContent += `Overbought Level: ${formData.rsiOverbought}\n`;
      pdfContent += `Oversold Level: ${formData.rsiOversold}\n\n`;
    }
    
    pdfContent += `PERFORMANCE METRICS\n`;
    pdfContent += `${'='.repeat(50)}\n`;
    pdfContent += `Total Return: ${metrics.totalReturn}%\n`;
    pdfContent += `Final Portfolio Value: $${metrics.finalValue}\n`;
    pdfContent += `Maximum Drawdown: ${metrics.maxDrawdown}%\n`;
    pdfContent += `Win Rate: ${metrics.winRate}%\n`;
    pdfContent += `Sharpe Ratio: ${metrics.sharpeRatio}\n`;
    pdfContent += `Total Trades: ${metrics.totalTrades}\n`;
    pdfContent += `Winning Trades: ${metrics.winningTrades}\n`;
    pdfContent += `Losing Trades: ${metrics.losingTrades}\n\n`;
    
    pdfContent += `TRADE HISTORY\n`;
    pdfContent += `${'='.repeat(50)}\n`;
    pdfContent += `Date          Type    Price       Quantity    Value\n`;
    pdfContent += `${'-'.repeat(50)}\n`;
    
    trades.forEach(trade => {
      pdfContent += `${trade.date}  ${trade.type.padEnd(6)}  $${trade.price.toFixed(2).padEnd(10)} ${trade.quantity.toFixed(6).padEnd(10)} $${trade.value.toFixed(2)}\n`;
    });
    
    const blob = new Blob([pdfContent], { type: 'text/plain' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `backtest-${strategyName.replace(/\s+/g, '-')}-${new Date().getTime()}.txt`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    window.URL.revokeObjectURL(url);
  };

  return (
    <Box sx={{ p: 4, bgcolor: '#0a0e27', minHeight: '100vh' }}>
      <Box sx={{ mb: 4 }}>
        <Typography variant="h4" sx={{ color: '#ffffff', fontWeight: 700 }}>Strategy Backtesting</Typography>
        <Typography sx={{ color: '#8b92b0', mt: 1 }}>Test trading strategies with real historical data from CoinGecko API</Typography>
      </Box>

      {error && (
        <Alert severity="error" sx={{ mb: 3 }}>
          {error}
        </Alert>
      )}

      <Card sx={{ mb: 4, borderRadius: 3, bgcolor: '#1a1f3a', boxShadow: '0 4px 16px rgba(0,0,0,0.3)' }}>
        <CardContent>
          <Typography sx={{ color: '#ffffff', fontWeight: 600, mb: 3 }}>Configuration</Typography>
          
          <Grid container spacing={3}>
            <Grid size={{ xs: 12, md: 3 }}>
              <FormControl fullWidth>
                <InputLabel sx={{ color:'#8b92b0' }}>Trading Pair</InputLabel>
                <Select
                  value={formData.pair}
                  onChange={(e) => setFormData({ ...formData, pair: e.target.value })}
                  sx={{
                    bgcolor: '#0f1629', color: '#ffffff',
                    '& .MuiOutlinedInput-notchedOutline': { borderColor: 'rgba(139,146,176,0.2)' }
                  }}
                >
                  {cryptoPairs.map(pair => (
                    <MenuItem key={pair.value} value={pair.value}>{pair.label}</MenuItem>
                  ))}
                </Select>
              </FormControl>
            </Grid>

            <Grid size={{ xs: 12, md: 3 }}>
              <TextField
                label="Start Date"
                type="date"
                value={formData.startDate}
                onChange={(e) => setFormData({ ...formData, startDate: e.target.value })}
                InputLabelProps={{ shrink: true }}
                fullWidth
                sx={{
                  bgcolor: '#0f1629', borderRadius: 1,
                  '& input': { color: '#ffffff' },
                  '& label': { color: '#8b92b0' },
                  '& .MuiOutlinedInput-notchedOutline': { borderColor: 'rgba(139,146,176,0.2)' }
                }}
              />
            </Grid>

            <Grid size={{ xs: 12, md: 3 }}>
              <TextField
                label="End Date"
                type="date"
                value={formData.endDate}
                onChange={(e) => setFormData({ ...formData, endDate: e.target.value })}
                InputLabelProps={{ shrink: true }}
                fullWidth
                sx={{
                  bgcolor: '#0f1629', borderRadius: 1,
                  '& input': { color: '#ffffff' },
                  '& label': { color: '#8b92b0' },
                  '& .MuiOutlinedInput-notchedOutline': { borderColor: 'rgba(139,146,176,0.2)' }
                }}
              />
            </Grid>

            <Grid size={{ xs: 12, md: 3 }}>
              <TextField
                label="Initial Capital ($)"
                type="number"
                value={formData.initialCapital}
                onChange={(e) => setFormData({ ...formData, initialCapital: parseFloat(e.target.value) })}
                fullWidth
                sx={{
                  bgcolor: '#0f1629', borderRadius: 1,
                  '& input': { color: '#ffffff' },
                  '& label': { color: '#8b92b0' },
                  '& .MuiOutlinedInput-notchedOutline': { borderColor: 'rgba(139,146,176,0.2)' }
                }}
              />
            </Grid>

            <Grid size={{ xs: 12 }}>
              <FormControl fullWidth>
                <InputLabel sx={{ color:'#8b92b0' }}>Strategy</InputLabel>
                <Select
                  value={formData.strategy}
                  onChange={(e) => setFormData({ ...formData, strategy: e.target.value })}
                  sx={{
                    bgcolor: '#0f1629', color: '#ffffff',
                    '& .MuiOutlinedInput-notchedOutline': { borderColor: 'rgba(139,146,176,0.2)' }
                  }}
                >
                  {strategies.map(strategy => (
                    <MenuItem key={strategy.value} value={strategy.value}>
                      <Box>
                        <Typography>{strategy.label}</Typography>
                        <Typography variant="caption" sx={{ color: '#8b92b0' }}>{strategy.description}</Typography>
                      </Box>
                    </MenuItem>
                  ))}
                </Select>
              </FormControl>
            </Grid>

            {(formData.strategy === 'sma_crossover' || formData.strategy === 'ema_crossover') && (
              <>
                <Grid size={{ xs: 12, md: 6 }}>
                  <TextField
                    label="Short Period"
                    type="number"
                    value={formData.shortPeriod}
                    onChange={(e) => setFormData({ ...formData, shortPeriod: parseInt(e.target.value) })}
                    fullWidth
                    sx={{
                      bgcolor: '#0f1629', borderRadius: 1,
                      '& input': { color: '#ffffff' },
                      '& label': { color: '#8b92b0' },
                      '& .MuiOutlinedInput-notchedOutline': { borderColor: 'rgba(139,146,176,0.2)' }
                    }}
                  />
                </Grid>
                <Grid size={{ xs: 12, md: 6 }}>
                  <TextField
                    label="Long Period"
                    type="number"
                    value={formData.longPeriod}
                    onChange={(e) => setFormData({ ...formData, longPeriod: parseInt(e.target.value) })}
                    fullWidth
                    sx={{
                      bgcolor: '#0f1629', borderRadius: 1,
                      '& input': { color: '#ffffff' },
                      '& label': { color: '#8b92b0' },
                      '& .MuiOutlinedInput-notchedOutline': { borderColor: 'rgba(139,146,176,0.2)' }
                    }}
                  />
                </Grid>
              </>
            )}

            {formData.strategy === 'rsi' && (
              <>
                <Grid size={{ xs: 12, md: 4 }}>
                  <TextField
                    label="RSI Period"
                    type="number"
                    value={formData.rsiPeriod}
                    onChange={(e) => setFormData({ ...formData, rsiPeriod: parseInt(e.target.value) })}
                    fullWidth
                    sx={{
                      bgcolor: '#0f1629', borderRadius: 1,
                      '& input': { color: '#ffffff' },
                      '& label': { color: '#8b92b0' },
                      '& .MuiOutlinedInput-notchedOutline': { borderColor: 'rgba(139,146,176,0.2)' }
                    }}
                  />
                </Grid>
                <Grid size={{ xs: 12, md: 4 }}>
                  <TextField
                    label="Overbought Level"
                    type="number"
                    value={formData.rsiOverbought}
                    onChange={(e) => setFormData({ ...formData, rsiOverbought: parseInt(e.target.value) })}
                    fullWidth
                    sx={{
                      bgcolor: '#0f1629', borderRadius: 1,
                      '& input': { color: '#ffffff' },
                      '& label': { color: '#8b92b0' },
                      '& .MuiOutlinedInput-notchedOutline': { borderColor: 'rgba(139,146,176,0.2)' }
                    }}
                  />
                </Grid>
                <Grid size={{ xs: 12, md: 4 }}>
                  <TextField
                    label="Oversold Level"
                    type="number"
                    value={formData.rsiOversold}
                    onChange={(e) => setFormData({ ...formData, rsiOversold: parseInt(e.target.value) })}
                    fullWidth
                    sx={{
                      bgcolor: '#0f1629', borderRadius: 1,
                      '& input': { color: '#ffffff' },
                      '& label': { color: '#8b92b0' },
                      '& .MuiOutlinedInput-notchedOutline': { borderColor: 'rgba(139,146,176,0.2)' }
                    }}
                  />
                </Grid>
              </>
            )}
          </Grid>

          <Box sx={{ mt: 3, display: 'flex', gap: 2 }}>
            <Button
              variant="contained"
              color="primary"
              startIcon={loading ? <CircularProgress size={20} color="inherit" /> : <PlayIcon />}
              onClick={handleRunBacktest}
              disabled={loading}
              sx={{ bgcolor: '#2563eb', '&:hover': { bgcolor: '#1d4ed8' } }}
            >
              {loading ? 'Running Backtest...' : 'Run Backtest'}
            </Button>
            
            {hasResults && (
              <Button
                variant="outlined"
                color="success"
                startIcon={<DownloadIcon />}
                onClick={downloadPDF}
                sx={{ 
                  borderColor: '#10b981', 
                  color: '#10b981',
                  '&:hover': { 
                    borderColor: '#059669', 
                    bgcolor: 'rgba(16, 185, 129, 0.08)' 
                  } 
                }}
              >
                Download Report
              </Button>
            )}
          </Box>
        </CardContent>
      </Card>

      {hasResults && (
        <>
          <Grid container spacing={3} sx={{ mb: 4 }}>
            <Grid size={{ xs: 12, md: 3 }}>
              <Card sx={{ borderRadius: 3, bgcolor: '#1a1f3a', boxShadow: '0 4px 16px rgba(0,0,0,0.3)', p:2 }}>
                <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb:1 }}>
                  <Typography sx={{ color:'#8b92b0', fontSize: '0.875rem' }}>Total Return</Typography>
                  <Tooltip title="Total profit/loss percentage">
                    <IconButton size="small" sx={{ color:'#8b92b0' }}><InfoIcon fontSize="small" /></IconButton>
                  </Tooltip>
                </Box>
                <Typography sx={{ color: metrics.totalReturn >= 0 ? '#10b981' : '#ef4444', fontWeight: 700, fontSize: '1.5rem' }}>
                  {metrics.totalReturn}%
                </Typography>
              </Card>
            </Grid>

            <Grid size={{ xs: 12, md: 3 }}>
              <Card sx={{ borderRadius: 3, bgcolor: '#1a1f3a', boxShadow: '0 4px 16px rgba(0,0,0,0.3)', p:2 }}>
                <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb:1 }}>
                  <Typography sx={{ color:'#8b92b0', fontSize: '0.875rem' }}>Final Value</Typography>
                  <Tooltip title="Portfolio value at end of backtest">
                    <IconButton size="small" sx={{ color:'#8b92b0' }}><InfoIcon fontSize="small" /></IconButton>
                  </Tooltip>
                </Box>
                <Typography sx={{ color:'#ffffff', fontWeight: 700, fontSize: '1.5rem' }}>${metrics.finalValue}</Typography>
              </Card>
            </Grid>

            <Grid size={{ xs: 12, md: 3 }}>
              <Card sx={{ borderRadius: 3, bgcolor: '#1a1f3a', boxShadow: '0 4px 16px rgba(0,0,0,0.3)', p:2 }}>
                <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb:1 }}>
                  <Typography sx={{ color:'#8b92b0', fontSize: '0.875rem' }}>Max Drawdown</Typography>
                  <Tooltip title="Maximum peak-to-trough loss">
                    <IconButton size="small" sx={{ color:'#8b92b0' }}><InfoIcon fontSize="small" /></IconButton>
                  </Tooltip>
                </Box>
                <Typography sx={{ color:'#ef4444', fontWeight: 700, fontSize: '1.5rem' }}>{metrics.maxDrawdown}%</Typography>
              </Card>
            </Grid>

            <Grid size={{ xs: 12, md: 3 }}>
              <Card sx={{ borderRadius: 3, bgcolor: '#1a1f3a', boxShadow: '0 4px 16px rgba(0,0,0,0.3)', p:2 }}>
                <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb:1 }}>
                  <Typography sx={{ color:'#8b92b0', fontSize: '0.875rem' }}>Win Rate</Typography>
                  <Tooltip title="Percentage of profitable trades">
                    <IconButton size="small" sx={{ color:'#8b92b0' }}><InfoIcon fontSize="small" /></IconButton>
                  </Tooltip>
                </Box>
                <Typography sx={{ color:'#ffffff', fontWeight: 700, fontSize: '1.5rem' }}>{metrics.winRate}%</Typography>
              </Card>
            </Grid>

            <Grid size={{ xs: 12, md: 3 }}>
              <Card sx={{ borderRadius: 3, bgcolor: '#1a1f3a', boxShadow: '0 4px 16px rgba(0,0,0,0.3)', p:2 }}>
                <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb:1 }}>
                  <Typography sx={{ color:'#8b92b0', fontSize: '0.875rem' }}>Sharpe Ratio</Typography>
                  <Tooltip title="Risk-adjusted return measure">
                    <IconButton size="small" sx={{ color:'#8b92b0' }}><InfoIcon fontSize="small" /></IconButton>
                  </Tooltip>
                </Box>
                <Typography sx={{ color:'#ffffff', fontWeight: 700, fontSize: '1.5rem' }}>{metrics.sharpeRatio}</Typography>
              </Card>
            </Grid>

            <Grid size={{ xs: 12, md: 3 }}>
              <Card sx={{ borderRadius: 3, bgcolor: '#1a1f3a', boxShadow: '0 4px 16px rgba(0,0,0,0.3)', p:2 }}>
                <Typography sx={{ color:'#8b92b0', fontSize: '0.875rem', mb:1 }}>Total Trades</Typography>
                <Typography sx={{ color:'#ffffff', fontWeight: 700, fontSize: '1.5rem' }}>{metrics.totalTrades}</Typography>
              </Card>
            </Grid>

            <Grid size={{ xs: 12, md: 3 }}>
              <Card sx={{ borderRadius: 3, bgcolor: '#1a1f3a', boxShadow: '0 4px 16px rgba(0,0,0,0.3)', p:2 }}>
                <Typography sx={{ color:'#8b92b0', fontSize: '0.875rem', mb:1 }}>Winning Trades</Typography>
                <Typography sx={{ color:'#10b981', fontWeight: 700, fontSize: '1.5rem' }}>{metrics.winningTrades}</Typography>
              </Card>
            </Grid>

            <Grid size={{ xs: 12, md: 3 }}>
              <Card sx={{ borderRadius: 3, bgcolor: '#1a1f3a', boxShadow: '0 4px 16px rgba(0,0,0,0.3)', p:2 }}>
                <Typography sx={{ color:'#8b92b0', fontSize: '0.875rem', mb:1 }}>Losing Trades</Typography>
                <Typography sx={{ color:'#ef4444', fontWeight: 700, fontSize: '1.5rem' }}>{metrics.losingTrades}</Typography>
              </Card>
            </Grid>
          </Grid>

          <Card sx={{ mb: 4, borderRadius: 3, bgcolor: '#1a1f3a', boxShadow: '0 4px 16px rgba(0,0,0,0.3)' }}>
            <CardContent>
              <Typography sx={{ color: '#ffffff', fontWeight: 700, mb: 2 }}>Portfolio Performance vs Buy & Hold</Typography>
              <ResponsiveContainer width="100%" height={400}>
                <AreaChart data={chartData}>
                  <defs>
                    <linearGradient id="strategyGradient" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.3}/>
                      <stop offset="95%" stopColor="#3b82f6" stopOpacity={0}/>
                    </linearGradient>
                    <linearGradient id="benchmarkGradient" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#10b981" stopOpacity={0.3}/>
                      <stop offset="95%" stopColor="#10b981" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid stroke="#2c2f4a" />
                  <XAxis dataKey="date" stroke="#8b92b0" />
                  <YAxis stroke="#8b92b0" />
                  <RechartsTooltip
                    contentStyle={{
                      backgroundColor: '#0f1629',
                      border: 'none',
                      borderRadius: '8px',
                      color: '#ffffff'
                    }}
                  />
                  <Legend />
                  <Area type="monotone" dataKey="value" stroke="#3b82f6" fill="url(#strategyGradient)" name="Strategy" strokeWidth={2} />
                  <Area type="monotone" dataKey="benchmark" stroke="#10b981" fill="url(#benchmarkGradient)" name="Buy & Hold" strokeWidth={2} />
                </AreaChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>

          <Card sx={{ borderRadius: 3, bgcolor: '#1a1f3a', boxShadow: '0 4px 16px rgba(0,0,0,0.3)' }}>
            <CardContent>
              <Typography sx={{ color: '#ffffff', fontWeight: 700, mb: 2 }}>Trade History</Typography>
              <TableContainer>
                <Table>
                  <TableHead>
                    <TableRow>
                      <TableCell sx={{ color: '#8b92b0', borderColor: '#2c2f4a' }}>Date</TableCell>
                      <TableCell sx={{ color: '#8b92b0', borderColor: '#2c2f4a' }}>Type</TableCell>
                      <TableCell sx={{ color: '#8b92b0', borderColor: '#2c2f4a' }}>Price</TableCell>
                      <TableCell sx={{ color: '#8b92b0', borderColor: '#2c2f4a' }}>Quantity</TableCell>
                      <TableCell sx={{ color: '#8b92b0', borderColor: '#2c2f4a' }}>Value</TableCell>
                    </TableRow>
                  </TableHead>
                  <TableBody>
                    {trades.map((trade, index) => (
                      <TableRow key={index}>
                        <TableCell sx={{ color: '#ffffff', borderColor: '#2c2f4a' }}>{trade.date}</TableCell>
                        <TableCell sx={{ borderColor: '#2c2f4a' }}>
                          <Chip 
                            label={trade.type} 
                            size="small"
                            sx={{ 
                              bgcolor: trade.type === 'BUY' ? '#10b98120' : '#ef444420',
                              color: trade.type === 'BUY' ? '#10b981' : '#ef4444'
                            }}
                          />
                        </TableCell>
                        <TableCell sx={{ color: '#ffffff', borderColor: '#2c2f4a' }}>${trade.price.toFixed(2)}</TableCell>
                        <TableCell sx={{ color: '#ffffff', borderColor: '#2c2f4a' }}>{trade.quantity.toFixed(6)}</TableCell>
                        <TableCell sx={{ color: '#ffffff', borderColor: '#2c2f4a' }}>${trade.value.toFixed(2)}</TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </TableContainer>
            </CardContent>
          </Card>
        </>
      )}
    </Box>
  );
};

export default Backtesting;
