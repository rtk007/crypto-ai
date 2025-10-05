import React, { useState, useEffect, useRef } from 'react';
import {
  Box,
  TextField,
  IconButton,
  Typography,
  Avatar,
  CircularProgress,
  Paper,
  Chip
} from '@mui/material';
import {
  Send as SendIcon,
  Person as PersonIcon,
  Delete as DeleteIcon,
  AttachFile as AttachFileIcon
} from '@mui/icons-material';

const Ai = () => {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [documents, setDocuments] = useState([]);
  const [selectedCrypto, setSelectedCrypto] = useState('bitcoin');
  const [cryptoData, setCryptoData] = useState(null);
  const [amount, setAmount] = useState(1);
  const messagesEndRef = useRef(null);
  const [selectedCurrency, setSelectedCurrency] = useState('INR'); // default currency

  const fileInputRef = useRef(null);

  const apiKey = process.env.REACT_APP_GROK_API_KEY;

  const cryptoOptions = [
    { id: 'bitcoin', symbol: 'BTC', name: 'Bitcoin' },
    { id: 'ethereum', symbol: 'ETH', name: 'Ethereum' },
    { id: 'tether', symbol: 'USDT', name: 'Tether' },
    { id: 'binancecoin', symbol: 'BNB', name: 'Binance Coin' },
    { id: 'solana', symbol: 'SOL', name: 'Solana' },
    { id: 'ripple', symbol: 'XRP', name: 'XRP' },
    { id: 'cardano', symbol: 'ADA', name: 'Cardano' },
    { id: 'dogecoin', symbol: 'DOGE', name: 'Dogecoin' }
  ];

  const currencies = [
    { code: 'USD', symbol: '$', name: 'US Dollar', flag: '🇺🇸', rate: 1 },
    { code: 'EUR', symbol: '€', name: 'Euro', flag: '🇪🇺', rate: 0.92 },
    { code: 'GBP', symbol: '£', name: 'British Pound', flag: '🇬🇧', rate: 0.79 },
    { code: 'INR', symbol: '₹', name: 'Indian Rupee', flag: '🇮🇳', rate: 83.5 },
    { code: 'JPY', symbol: '¥', name: 'Japanese Yen', flag: '🇯🇵', rate: 148.5 },
    { code: 'AUD', symbol: 'A$', name: 'Australian Dollar', flag: '🇦🇺', rate: 1.52 },
    { code: 'CAD', symbol: 'C$', name: 'Canadian Dollar', flag: '🇨🇦', rate: 1.36 }
  ];

  const fetchCryptoPrice = async () => {
    try {
      const response = await fetch(
        `https://api.coingecko.com/api/v3/simple/price?ids=${selectedCrypto}&vs_currencies=usd,eur,gbp,inr,jpy,aud,cad&include_market_cap=true&include_24hr_vol=true&include_24hr_change=true`
      );
      const data = await response.json();
      
      if (data[selectedCrypto]) {
        setCryptoData({
          usd: data[selectedCrypto].usd,
          eur: data[selectedCrypto].eur,
          gbp: data[selectedCrypto].gbp,
          inr: data[selectedCrypto].inr,
          jpy: data[selectedCrypto].jpy,
          aud: data[selectedCrypto].aud,
          cad: data[selectedCrypto].cad,
          market_cap: data[selectedCrypto].usd_market_cap,
          volume_24h: data[selectedCrypto].usd_24h_vol,
          change_24h: data[selectedCrypto].usd_24h_change
        });
      }
    } catch (err) {
      console.error('Failed to fetch crypto price:', err);
    }
  };

  useEffect(() => {
    fetchCryptoPrice();
    const interval = setInterval(fetchCryptoPrice, 30000);
    return () => clearInterval(interval);
  }, [selectedCrypto]);

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleFileUpload = async (event) => {
    const files = Array.from(event.target.files);
    
    for (const file of files) {
      try {
        const text = await extractTextFromFile(file);
        setDocuments(prev => [...prev, {
          name: file.name,
          content: text,
          size: file.size
        }]);
      } catch (err) {
        setError(`Failed to read ${file.name}: ${err.message}`);
      }
    }
    
    event.target.value = '';
  };

  const extractTextFromFile = (file) => {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = (e) => resolve(e.target.result);
      reader.onerror = () => reject(new Error('Failed to read file'));
      reader.readAsText(file);
    });
  };

  const handleRemoveDocument = (index) => {
    setDocuments(prev => prev.filter((_, i) => i !== index));
  };

  const handleSendMessage = async () => {
    if (!input.trim() || loading) return;

    let messageContent = input.trim();
    
    if (documents.length > 0) {
      const documentContext = documents.map(doc => 
        `[Document: ${doc.name}]\n${doc.content}`
      ).join('\n\n---\n\n');
      
      messageContent = `Context from uploaded documents:\n\n${documentContext}\n\n---\n\nUser question: ${messageContent}`;
    }

    const userMessage = { role: 'user', content: input.trim(), hasDocuments: documents.length > 0 };
    setMessages(prev => [...prev, userMessage]);
    setInput('');
    setLoading(true);
    setError(null);

    try {
      const chatHistory = messages.map(msg => ({
        role: msg.role,
        content: msg.content
      }));

      const response = await fetch('https://api.groq.com/openai/v1/chat/completions', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${apiKey}`
        },
        body: JSON.stringify({
          model: 'llama-3.3-70b-versatile',
          messages: [...chatHistory, { role: 'user', content: messageContent }],
          temperature: 0.7,
          max_tokens: 2048
        })
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error?.message || 'Failed to get response from AI');
      }

      const assistantMessage = {
        role: 'assistant',
        content: data.choices[0].message.content
      };

      setMessages(prev => [...prev, assistantMessage]);
    } catch (err) {
      console.error('Error:', err);
      setError(err.message);
      setMessages(prev => prev.slice(0, -1));
    } finally {
      setLoading(false);
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  const handleClearChat = () => {
    setMessages([]);
    setDocuments([]);
    setError(null);
  };

  return (
    <Box sx={{ display: 'flex', height: '100%', bgcolor: '#0a0e27', overflow: 'hidden' }}>
      {/* Main Chat */}
      <Box sx={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
        {/* Header */}
        <Box sx={{
          px: 3,
          py: 2,
          borderBottom: '1px solid rgba(139,146,176,0.1)',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center'
        }}>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
            <Avatar 
              src="https://i.pinimg.com/1200x/bc/f8/5f/bcf85f7482dddbd379f44a26949f2cb8.jpg"
              sx={{ width: 32, height: 32 }}
            />
            <Box>
              <Typography sx={{ color: '#ffffff', fontSize: '0.9375rem', fontWeight: 600 }}>AI Assistant</Typography>
              <Typography sx={{ color: '#8b92b0', fontSize: '0.75rem' }}>Online</Typography>
            </Box>
          </Box>
          <IconButton onClick={handleClearChat} size="small" sx={{ color: '#8b92b0', '&:hover': { color: '#ef4444' } }}>
            <DeleteIcon fontSize="small" />
          </IconButton>
        </Box>

        {/* Documents */}
        {documents.length > 0 && (
          <Box sx={{ px: 3, py: 1.5, bgcolor: 'rgba(37,99,235,0.05)', borderBottom: '1px solid rgba(139,146,176,0.1)', display: 'flex', gap: 1, flexWrap: 'wrap' }}>
            {documents.map((doc, index) => (
              <Chip
                key={index}
                label={doc.name}
                size="small"
                onDelete={() => handleRemoveDocument(index)}
                sx={{ bgcolor: '#1a1f3a', color: '#ffffff', '& .MuiChip-deleteIcon': { color: '#8b92b0', '&:hover': { color: '#ef4444' } } }}
              />
            ))}
          </Box>
        )}

        {/* Messages */}
        <Box sx={{ flex: 1, overflowY: 'auto', px: 3, py: 2 }}>
          {messages.length === 0 ? (
            <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', height: '100%', gap: 2 }}>
              <Avatar src="https://i.pinimg.com/1200x/bc/f8/5f/bcf85f7482dddbd379f44a26949f2cb8.jpg" sx={{ width: 80, height: 80 }} />
              <Typography sx={{ color: '#ffffff', fontSize: '1.25rem', fontWeight: 600 }}>How can I help you today?</Typography>
              <Typography sx={{ color: '#8b92b0', fontSize: '0.875rem' }}>Ask anything or upload documents to analyze</Typography>
            </Box>
          ) : (
            <>
              {messages.map((message, index) => (
                <Box key={index} sx={{ display: 'flex', justifyContent: message.role === 'user' ? 'flex-end' : 'flex-start', mb: 2.5 }}>
                  <Box sx={{ display: 'flex', gap: 1.5, maxWidth: '80%', flexDirection: message.role === 'user' ? 'row-reverse' : 'row' }}>
                    <Avatar
                      src={message.role === 'user' ? undefined : 'https://i.pinimg.com/1200x/bc/f8/5f/bcf85f7482dddbd379f44a26949f2cb8.jpg'}
                      sx={{ bgcolor: message.role === 'user' ? '#2563eb' : 'transparent', width: 32, height: 32 }}
                    >
                      {message.role === 'user' && <PersonIcon sx={{ fontSize: 18 }} />}
                    </Avatar>
                    <Paper elevation={0} sx={{ bgcolor: message.role === 'user' ? '#2563eb' : '#1a1f3a', px: 2.5, py: 1.5, borderRadius: 3 }}>
                      <Typography sx={{ color: '#ffffff', fontSize: '0.9375rem', lineHeight: 1.6, whiteSpace: 'pre-wrap', wordBreak: 'break-word' }}>
                        {message.content}
                      </Typography>
                    </Paper>
                  </Box>
                </Box>
              ))}
              
              {loading && (
                <Box sx={{ display: 'flex', gap: 1.5, mb: 2.5 }}>
                  <Avatar src="https://i.pinimg.com/1200x/bc/f8/5f/bcf85f7482dddbd379f44a26949f2cb8.jpg" sx={{ width: 32, height: 32 }} />
                  <Paper elevation={0} sx={{ bgcolor: '#1a1f3a', px: 2.5, py: 1.5, borderRadius: 3 }}>
                    <Box sx={{ display: 'flex', gap: 1, alignItems: 'center' }}>
                      <CircularProgress size={14} sx={{ color: '#2563eb' }} />
                      <Typography sx={{ color: '#8b92b0', fontSize: '0.875rem' }}>Typing...</Typography>
                    </Box>
                  </Paper>
                </Box>
              )}

              {error && (
                <Paper sx={{ bgcolor: 'rgba(239,68,68,0.1)', p: 2, borderRadius: 2, border: '1px solid #ef4444', mb: 2 }}>
                  <Typography sx={{ color: '#ef4444', fontSize: '0.875rem' }}>{error}</Typography>
                </Paper>
              )}
              
              <div ref={messagesEndRef} />
            </>
          )}
        </Box>

        {/* Input */}
        <Box sx={{ p: 1,gcolor: '#0f1629', borderTop: '1px solid rgba(139,146,176,0.1)' }}>
          <Box sx={{ display: 'flex', gap: 1, alignItems: 'flex-end' }}>
            <input
              ref={fileInputRef}
              type="file"
              multiple
              accept=".txt,.pdf,.doc,.docx,.md"
              onChange={handleFileUpload}
              style={{ display: 'none' }}
            />
            

            <IconButton
              onClick={() => fileInputRef.current?.click()}
              size="small"
              sx={{ color: '#8b92b0', '&:hover': { color: '#2563eb', bgcolor: 'rgba(37,99,235,0.1)' } }}
            >
              <AttachFileIcon fontSize="small" />
            </IconButton>
            <TextField
              fullWidth
              multiline
              maxRows={3}
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyPress={handleKeyPress}
              placeholder="Message AI Assistant..."
              disabled={loading}
              sx={{
                '& .MuiOutlinedInput-root': {
                  bgcolor: '#1a1f3a',
                  color: '#ffffff',
                  borderRadius: 2.5,
                  '& fieldset': { borderColor: 'transparent' },
                  '&:hover fieldset': { borderColor: 'rgba(139,146,176,0.2)' },
                  '&.Mui-focused fieldset': { borderColor: '#2563eb' },
                  '& textarea': { py: 1.5, px: 2, fontSize: '0.9375rem' }
                },
                '& .MuiInputBase-input::placeholder': { color: '#8b92b0', opacity: 0.7 }
              }}
            />
            
            <IconButton
              onClick={handleSendMessage}
              disabled={!input.trim() || loading}
              sx={{
                bgcolor: '#2563eb',
                color: 'white',
                '&:hover': { bgcolor: '#1d4ed8' },
                '&:disabled': { bgcolor: '#374151', opacity: 0.5 }
              }}
            >
              <SendIcon fontSize="small" />
            </IconButton>
          </Box>
        </Box>
      </Box>

      {/* Crypto Converter */}
      <Box sx={{ width: 320, height: '100%', bgcolor: '#0f1629', borderLeft: '1px solid rgba(139,146,176,0.1)', display: 'flex', flexDirection: 'column' }}>
  {/* Header */}
  <Box sx={{ p: 2.5, borderBottom: '1px solid rgba(139,146,176,0.1)' }}>
    <Typography sx={{ color: '#ffffff', fontWeight: 700, fontSize: '1rem' }}>💱 Crypto Converter</Typography>
  </Box>

  {/* Content */}
  <Box sx={{ flex: 1, overflowY: 'auto', p: 2.5 }}>
    {/* Cryptocurrency Selector */}
    <Box sx={{ mb: 2.5 }}>
      <Typography sx={{ color: '#8b92b0', fontSize: '0.8125rem', mb: 1, fontWeight: 500 }}>Cryptocurrency</Typography>
      <select
        value={selectedCrypto}
        onChange={(e) => setSelectedCrypto(e.target.value)}
        style={{
          width: '100%',
          padding: '12px',
          backgroundColor: '#1a1f3a',
          color: '#ffffff',
          border: '1px solid rgba(139,146,176,0.2)',
          borderRadius: '10px',
          fontSize: '0.875rem',
          outline: 'none',
          cursor: 'pointer'
        }}
      >
        {cryptoOptions.map(crypto => (
          <option key={crypto.id} value={crypto.id}>{crypto.symbol} - {crypto.name}</option>
        ))}
      </select>
    </Box>

    {/* Amount */}
    <Box sx={{ mb: 2.5 }}>
      <Typography sx={{ color: '#8b92b0', fontSize: '0.8125rem', mb: 1, fontWeight: 500 }}>Amount</Typography>
      <TextField
        type="number"
        value={amount}
        onChange={(e) => setAmount(parseFloat(e.target.value) || 0)}
        fullWidth
        sx={{
          '& .MuiOutlinedInput-root': {
            bgcolor: '#1a1f3a',
            color: '#ffffff',
            borderRadius: 2.5,
            '& fieldset': { borderColor: 'rgba(139,146,176,0.2)' },
            '&:hover fieldset': { borderColor: 'rgba(139,146,176,0.3)' },
            '&.Mui-focused fieldset': { borderColor: '#2563eb' }
          },
          '& input': { fontSize: '0.9375rem', py: 1.5, fontWeight: 600 }
        }}
      />
      <Box sx={{ display: 'flex', gap: 1, mt: 1.5, flexWrap: 'wrap' }}>
        {[0.1, 1, 10, 100].map(val => (
          <Chip
            key={val}
            label={val}
            size="small"
            onClick={() => setAmount(val)}
            sx={{
              bgcolor: amount === val ? '#2563eb' : '#1a1f3a',
              color: '#ffffff',
              cursor: 'pointer',
              fontSize: '0.75rem',
              fontWeight: 600,
              border: '1px solid rgba(139,146,176,0.2)',
              '&:hover': { bgcolor: amount === val ? '#1d4ed8' : 'rgba(37,99,235,0.3)' }
            }}
          />
        ))}
      </Box>
    </Box>

    {/* Target Currency Selector */}
    <Box sx={{ mb: 2.5 }}>
      <Typography sx={{ color: '#8b92b0', fontSize: '0.8125rem', mb: 1, fontWeight: 500 }}>Convert To</Typography>
      <select
        value={selectedCurrency}
        onChange={(e) => setSelectedCurrency(e.target.value)}
        style={{
          width: '100%',
          padding: '12px',
          backgroundColor: '#1a1f3a',
          color: '#ffffff',
          border: '1px solid rgba(139,146,176,0.2)',
          borderRadius: '10px',
          fontSize: '0.875rem',
          outline: 'none',
          cursor: 'pointer'
        }}
      >
        {currencies.map(c => <option key={c.code} value={c.code}>{c.code} - {c.name}</option>)}
      </select>
    </Box>

    {/* Conversion Result */}
    {cryptoData && selectedCurrency && (
      <Box sx={{ mb: 2.5, p: 2, bgcolor: '#1a1f3a', borderRadius: 2, border: '1px solid rgba(139,146,176,0.1)' }}>
        <Typography sx={{ color: '#8b92b0', fontSize: '0.75rem', mb: 0.5 }}>
          {currencies.find(c => c.code === selectedCurrency)?.name}
        </Typography>
        <Typography sx={{ color: '#ffffff', fontSize: '1.25rem', fontWeight: 700 }}>
          {currencies.find(c => c.code === selectedCurrency)?.symbol}
          {(cryptoData[selectedCurrency.toLowerCase()] * amount).toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
        </Typography>
      </Box>
    )}

    {/* 24h Change */}
    {cryptoData && (
      <Box sx={{ textAlign: 'center', p: 1.75, bgcolor: '#1a1f3a', borderRadius: 2 }}>
        <Typography sx={{ color: '#8b92b0', fontSize: '0.75rem', mb: 1 }}>24h Change</Typography>
        <Chip
          label={`${cryptoData.change_24h >= 0 ? '+' : ''}${cryptoData.change_24h.toFixed(2)}%`}
          sx={{
            bgcolor: cryptoData.change_24h >= 0 ? 'rgba(16,185,129,0.15)' : 'rgba(239,68,68,0.15)',
            color: cryptoData.change_24h >= 0 ? '#10b981' : '#ef4444',
            fontWeight: 700,
            fontSize: '0.875rem',
            border: cryptoData.change_24h >= 0 ? '1px solid rgba(16,185,129,0.3)' : '1px solid rgba(239,68,68,0.3)'
          }}
        />
      </Box>
    )}

    {!cryptoData && (
      <Box sx={{ textAlign: 'center', py: 4 }}>
        <CircularProgress size={24} sx={{ color: '#2563eb' }} />
        <Typography sx={{ color: '#8b92b0', fontSize: '0.75rem', mt: 2 }}>Loading...</Typography>
      </Box>
    )}
  </Box>
</Box>

    </Box>
  );
};

export default Ai;
