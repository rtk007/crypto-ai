import React, { useState, useEffect } from 'react';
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
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  CircularProgress,
  InputAdornment,
  Grid,
  Chip,
  IconButton
} from '@mui/material';
import { 
  Refresh as RefreshIcon,
  Search as SearchIcon,
  TrendingUp as TrendingUpIcon,
  TrendingDown as TrendingDownIcon,
  AttachMoney as AttachMoneyIcon,
  ShowChart as ShowChartIcon
} from '@mui/icons-material';
import { LineChart, Line, ResponsiveContainer } from 'recharts';

// Mock data for mini graphs
const mockWormData = Array.from({ length: 10 }, (_, i) => ({ value: Math.random() * 100 }));

const Dashboard = () => {
  const [cryptos, setCryptos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [sortBy, setSortBy] = useState('rank');
  const [currentPage, setCurrentPage] = useState(1);
  const coinsPerPage = 10;

  useEffect(() => { fetchCryptos(); }, []);

  const fetchCryptos = async () => {
    setLoading(true);
    try {
      const response = await fetch('https://api.coinpaprika.com/v1/tickers?limit=30');
      const data = await response.json();
      setCryptos(data);
    } catch (error) { console.error('Error fetching data:', error); }
    setLoading(false);
  };

  const filteredCryptos = cryptos
    .filter(c => c.name.toLowerCase().includes(searchTerm.toLowerCase()) || c.symbol.toLowerCase().includes(searchTerm.toLowerCase()))
    .sort((a, b) => {
      if (sortBy === 'rank') return a.rank - b.rank;
      if (sortBy === 'price') return b.quotes.USD.price - a.quotes.USD.price;
      if (sortBy === 'change') return b.quotes.USD.percent_change_24h - a.quotes.USD.percent_change_24h;
      if (sortBy === 'volume') return b.quotes.USD.volume_24h - a.quotes.USD.volume_24h;
      return 0;
    });

  // Pagination
  const indexOfLastCoin = currentPage * coinsPerPage;
  const indexOfFirstCoin = indexOfLastCoin - coinsPerPage;
  const currentCoins = filteredCryptos.slice(indexOfFirstCoin, indexOfLastCoin);
  const totalPages = Math.ceil(filteredCryptos.length / coinsPerPage);

  // Format functions
  const formatPrice = price => price >= 1 ? `$${price.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}` : `$${price.toFixed(6)}`;
  const formatVolume = volume => volume >= 1e9 ? `$${(volume / 1e9).toFixed(2)}B` : volume >= 1e6 ? `$${(volume / 1e6).toFixed(2)}M` : `$${(volume / 1e3).toFixed(2)}K`;

  const totalMarketCap = cryptos.reduce((sum, c) => sum + (c.quotes.USD.market_cap || 0), 0);
  const total24hVolume = cryptos.reduce((sum, c) => sum + (c.quotes.USD.volume_24h || 0), 0);
  const avgChange = cryptos.length ? cryptos.reduce((sum, c) => sum + c.quotes.USD.percent_change_24h, 0) / cryptos.length : 0;

  return (
    <Box sx={{ display: 'flex', minHeight: '100vh', bgcolor: '#0a0e27' }}>

      <Box sx={{ flex: 1 }}>
        {/* Header */}
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 4 }}>
          <Box>
            <Typography variant="h4" sx={{ fontWeight: 700, color: '#ffffff', mb: 0.5, letterSpacing: '-0.5px' }}>
              Crypto Dashboard
            </Typography>
            <Typography variant="body2" sx={{ color: '#8b92b0' }}>
              Real-time cryptocurrency market data
            </Typography>
          </Box>
          <IconButton 
            onClick={fetchCryptos} 
            disabled={loading} 
            sx={{ 
              bgcolor: '#2563eb', color: 'white', width: 48, height: 48,
              '&:hover': { bgcolor: '#1d4ed8', transform: 'scale(1.05)' },
              '&:disabled': { bgcolor: '#374151', opacity: 0.5 },
              transition: 'all 0.2s'
            }}
          >
            <RefreshIcon sx={{ animation: loading ? 'spin 1s linear infinite' : 'none' }} />
          </IconButton>
        </Box>

          <Grid container spacing={3} sx={{ mb: 4, justifyContent: 'center', width: '100%', mx: 'auto' }}>
            <Grid item xs={12} sm={6} md={3} sx={{ minWidth: '250px', maxWidth: '300px' }}>
              <Card sx={{ 
                bgcolor: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                color: 'white', 
                borderRadius: 3, 
                boxShadow: '0 8px 24px rgba(102, 126, 234, 0.25)',
                height: '160px',
                margin:'4px',
                transition: 'transform 0.2s',
                '&:hover': { transform: 'translateY(-4px)' }
              }}>
                <CardContent sx={{ p: 3 }}>
            <Box sx={{ display:'flex', justifyContent:'space-between', alignItems:'flex-start', mb: 2 }}>
              <Typography variant="body2" sx={{ opacity: 0.9, fontWeight: 500 }}>
                Total Market Cap
              </Typography>
              <AttachMoneyIcon sx={{ opacity: 0.9 }}/>
            </Box>
            <Typography variant="h4" sx={{ fontWeight: 700, letterSpacing: '-0.5px' }}>
              {formatVolume(totalMarketCap)}
            </Typography>
                </CardContent>
              </Card>
            </Grid>

            <Grid item xs={12} sm={6} md={3} sx={{ minWidth: '250px', maxWidth: '300px' }}>
              <Card sx={{ 
                bgcolor: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)',
                background: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)',
                color: 'white', 
                borderRadius: 3, 
                boxShadow: '0 8px 24px rgba(240, 147, 251, 0.25)',
                height: '160px',
                transition: 'transform 0.2s',
                '&:hover': { transform: 'translateY(-4px)' }
              }}>
                <CardContent sx={{ p: 3 }}>
            <Box sx={{ display:'flex', justifyContent:'space-between', alignItems:'flex-start', mb: 2 }}>
              <Typography variant="body2" sx={{ opacity: 0.9, fontWeight: 500 }}>
                24h Volume
              </Typography>
              <ShowChartIcon sx={{ opacity: 0.9 }}/>
            </Box>
            <Typography variant="h4" sx={{ fontWeight: 700, letterSpacing: '-0.5px' }}>
              {formatVolume(total24hVolume)}
            </Typography>
                </CardContent>
              </Card>
            </Grid>

            <Grid item xs={12} sm={6} md={3} sx={{ minWidth: '250px', maxWidth: '300px' }}>
              <Card sx={{ 
                bgcolor: avgChange >= 0 ? 'linear-gradient(135deg, #4ade80 0%, #22c55e 100%)' : 'linear-gradient(135deg, #f87171 0%, #ef4444 100%)',
                background: avgChange >= 0 ? 'linear-gradient(135deg, #4ade80 0%, #22c55e 100%)' : 'linear-gradient(135deg, #f87171 0%, #ef4444 100%)',
                color: 'white', 
                borderRadius: 3, 
                boxShadow: avgChange >= 0 ? '0 8px 24px rgba(74, 222, 128, 0.25)' : '0 8px 24px rgba(248, 113, 113, 0.25)',
                height: '160px',
                transition: 'transform 0.2s',
                '&:hover': { transform: 'translateY(-4px)' }
              }}>
                <CardContent sx={{ p: 3 }}>
            <Box sx={{ display:'flex', justifyContent:'space-between', alignItems:'flex-start', mb: 2 }}>
              <Typography variant="body2" sx={{ opacity: 0.9, fontWeight: 500 }}>
                Avg 24h Change
              </Typography>
              {avgChange >= 0 ? <TrendingUpIcon sx={{ opacity: 0.9 }}/> : <TrendingDownIcon sx={{ opacity: 0.9 }}/>}
            </Box>
            <Typography variant="h4" sx={{ fontWeight: 700, letterSpacing: '-0.5px' }}>
              {avgChange.toFixed(2)}%
            </Typography>
                </CardContent>
              </Card>
            </Grid>

            <Grid item xs={12} sm={6} md={3} sx={{ minWidth: '250px', maxWidth: '300px' }}>
              <Card sx={{ 
                bgcolor: 'linear-gradient(135deg, #fa709a 0%, #fee140 100%)',
                background: 'linear-gradient(135deg, #fa709a 0%, #fee140 100%)',
                color: 'white', 
                borderRadius: 3, 
                boxShadow: '0 8px 24px rgba(250, 112, 154, 0.25)',
                height: '160px',
                transition: 'transform 0.2s',
                '&:hover': { transform: 'translateY(-4px)' }
              }}>
                <CardContent sx={{ p: 3 }}>
            <Box sx={{ display:'flex', justifyContent:'space-between', alignItems:'flex-start', mb: 2 }}>
              <Typography variant="body2" sx={{ opacity: 0.9, fontWeight: 500 }}>
                Active Coins
              </Typography>
              <ShowChartIcon sx={{ opacity: 0.9 }}/>
            </Box>
            <Typography variant="h4" sx={{ fontWeight: 700, letterSpacing: '-0.5px' }}>
              {cryptos.length}
            </Typography>
                </CardContent>
              </Card>
            </Grid>
          </Grid>

          {/* Search & Sort */}
        <Box sx={{ mb: 3, display: 'flex', gap: 2, alignItems: 'center' }}>
          <TextField 
            fullWidth placeholder="Search cryptocurrencies..." 
            value={searchTerm} onChange={e=>setSearchTerm(e.target.value)}
            InputProps={{ startAdornment: (<InputAdornment position="start"><SearchIcon sx={{ color: '#8b92b0' }}/></InputAdornment>) }}
            sx={{ flex:1, '& .MuiOutlinedInput-root': { bgcolor:'#1a1f3a', borderRadius:2, color:'white', '& fieldset':{ borderColor:'rgba(139,146,176,0.2)' }, '&:hover fieldset':{ borderColor:'rgba(139,146,176,0.3)' }, '&.Mui-focused fieldset':{ borderColor:'#2563eb' }}}}
          />
          <FormControl sx={{ minWidth:200 }}>
            <InputLabel sx={{ color:'#8b92b0', '&.Mui-focused':{ color:'#2563eb' } }}>Sort By</InputLabel>
            <Select 
              value={sortBy} label="Sort By" onChange={e=>setSortBy(e.target.value)} 
              sx={{ bgcolor:'#1a1f3a', borderRadius:2, color:'white', '& .MuiOutlinedInput-notchedOutline':{ borderColor:'rgba(139,146,176,0.2)' }, '&:hover .MuiOutlinedInput-notchedOutline':{ borderColor:'rgba(139,146,176,0.3)' }, '&.Mui-focused .MuiOutlinedInput-notchedOutline':{ borderColor:'#2563eb' }}}
            >
              <MenuItem value="rank">Rank</MenuItem>
              <MenuItem value="price">Price</MenuItem>
              <MenuItem value="change">24h Change</MenuItem>
              <MenuItem value="volume">Volume</MenuItem>
            </Select>
          </FormControl>
        </Box>

        {/* Crypto Table */}
        <Card sx={{ bgcolor:'#1a1f3a', borderRadius:3, boxShadow:'0 4px 16px rgba(0,0,0,0.3)', border:'1px solid rgba(139,146,176,0.1)', overflow:'hidden' }}>
          <CardContent sx={{ p:0 }}>
            {loading ? (
              <Box sx={{ display:'flex', justifyContent:'center', py:10 }}>
                <CircularProgress sx={{ color:'#2563eb' }} size={50} />
              </Box>
            ) : (
              <TableContainer>
                <Table>
                  <TableHead>
                    <TableRow sx={{ bgcolor:'#0f1629' }}>
                      {['#','Name','Price','24h Change','24h Volume','Market Cap','Trend'].map((h,i)=>(
                        <TableCell key={i} sx={{ color:'#fff', fontWeight:700, fontSize:'0.875rem', borderBottom:'1px solid rgba(139,146,176,0.1)', py:2 }}>{h}</TableCell>
                      ))}
                    </TableRow>
                  </TableHead>
                  <TableBody>
                    {currentCoins.map(c=>(
                      <TableRow key={c.id} sx={{ '&:hover':{ bgcolor:'#0f1629' }, transition:'background-color 0.2s' }}>
                        <TableCell sx={{ color:'#8b92b0', fontWeight:500, borderBottom:'1px solid rgba(139,146,176,0.08)', py:2.5 }}>{c.rank}</TableCell>
                        <TableCell sx={{ borderBottom:'1px solid rgba(139,146,176,0.08)', py:2.5 }}>
                          <Box sx={{ display:'flex', alignItems:'center', gap:1.5 }}>
                            <Box sx={{ width:36, height:36, borderRadius:'50%', bgcolor:'#2563eb', display:'flex', alignItems:'center', justifyContent:'center', fontWeight:700, fontSize:'0.875rem', color:'white', flexShrink:0 }}>
                              {c.symbol.charAt(0)}
                            </Box>
                            <Box>
                              <Typography sx={{ color:'#fff', fontWeight:600, fontSize:'0.9375rem' }}>{c.name}</Typography>
                              <Typography sx={{ color:'#8b92b0', fontSize:'0.8125rem' }}>{c.symbol}</Typography>
                            </Box>
                          </Box>
                        </TableCell>
                        <TableCell alignItems="center" sx={{ color:'#fff', fontWeight:600, fontSize:'0.9375rem', borderBottom:'1px solid rgba(139,146,176,0.08)', py:2.5 }}>{formatPrice(c.quotes.USD.price)}</TableCell>
                        <TableCell alignItems="center" sx={{ borderBottom:'1px solid rgba(139,146,176,0.08)', py:2.5 }}>
                          <Chip label={`${Math.abs(c.quotes.USD.percent_change_24h).toFixed(2)}%`} size="small" sx={{
                            bgcolor: c.quotes.USD.percent_change_24h >= 0 ? 'rgba(74,222,128,0.15)' : 'rgba(248,113,113,0.15)',
                            color: c.quotes.USD.percent_change_24h >= 0 ? '#4ade80' : '#f87171',
                            fontWeight:600,
                            border: c.quotes.USD.percent_change_24h >= 0 ? '1px solid rgba(74,222,128,0.3)' : '1px solid rgba(248,113,113,0.3)',
                            '& .MuiChip-icon': { color: c.quotes.USD.percent_change_24h >= 0 ? '#4ade80' : '#f87171' }
                          }} icon={c.quotes.USD.percent_change_24h>=0?<TrendingUpIcon/>:<TrendingDownIcon/>}/>
                        </TableCell>
                        <TableCell alignItems="center" sx={{ color:'#8b92b0', fontSize:'0.9375rem', borderBottom:'1px solid rgba(139,146,176,0.08)', py:2.5 }}>{formatVolume(c.quotes.USD.volume_24h)}</TableCell>
                        <TableCell alignItems="center" sx={{ color:'#8b92b0', fontSize:'0.9375rem', borderBottom:'1px solid rgba(139,146,176,0.08)', py:2.5 }}>{formatVolume(c.quotes.USD.market_cap)}</TableCell>
                        <TableCell align="center" sx={{ width:120, borderBottom:'1px solid rgba(139,146,176,0.08)', py:2.5 }}>
                          <ResponsiveContainer width="100%" height={40}>
                            <LineChart data={mockWormData}>
                              <Line type="monotone" dataKey="value" stroke={c.quotes.USD.percent_change_24h >=0 ? '#4ade80' : '#f87171'} strokeWidth={2} dot={false}/>
                            </LineChart>
                          </ResponsiveContainer>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </TableContainer>
            )}
          </CardContent>
        </Card>

        {/* Pagination */}
        <Box sx={{ display:'flex', justifyContent:'center', alignItems:'center', mt:3, gap:1 }}>
          <IconButton disabled={currentPage===1} onClick={()=>setCurrentPage(prev=>prev-1)} sx={{ color:'white' }}>◀</IconButton>
          <Typography sx={{ color:'white' }}>{currentPage} / {totalPages}</Typography>
          <IconButton disabled={currentPage===totalPages} onClick={()=>setCurrentPage(prev=>prev+1)} sx={{ color:'white' }}>▶</IconButton>
        </Box>
      </Box>

      <style>{`
        @keyframes spin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }
      `}</style>
    </Box>
  );
};

export default Dashboard;
