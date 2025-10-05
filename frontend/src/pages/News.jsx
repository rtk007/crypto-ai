import React, { useState, useEffect } from 'react';
import { 
  Box, 
  Card, 
  CardContent, 
  Typography, 
  CircularProgress, 
  IconButton, 
  Grid, 
  CardMedia 
} from '@mui/material';
import { Refresh as RefreshIcon } from '@mui/icons-material';

const News = () => {
  const [news, setNews] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchNews = async () => {
    setLoading(true);
    try {
      const response = await fetch('https://dev.to/api/articles?tag=crypto&per_page=12');
      const data = await response.json();
      setNews(data || []);
    } catch (error) {
      console.error('Error fetching news:', error);
    }
    setLoading(false);
  };

  useEffect(() => {
    fetchNews();
  }, []);

  const formatDateTime = dateStr => {
    const date = new Date(dateStr);
    return `${date.toLocaleDateString()} ${date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}`;
  };

  const placeholderImage = 'https://via.placeholder.com/400x200?text=Crypto+News';

  return (
    <Box sx={{ minHeight: '100vh', bgcolor: '#0a0e27', p: 4 }}>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 4 }}>
        <Typography variant="h4" sx={{ color: '#ffffff', fontWeight: 700 }}>
          Crypto & Blockchain News
        </Typography>
        <IconButton 
          onClick={fetchNews} 
          disabled={loading} 
          sx={{ 
            bgcolor: '#2563eb', 
            color: 'white', 
            '&:hover': { bgcolor: '#1d4ed8' }, 
            '&:disabled': { bgcolor: '#374151', opacity: 0.5 } 
          }}
        >
          <RefreshIcon sx={{ animation: loading ? 'spin 1s linear infinite' : 'none' }} />
        </IconButton>
      </Box>

      {loading ? (
        <Box sx={{ display: 'flex', justifyContent: 'center', py: 10 }}>
          <CircularProgress sx={{ color: '#2563eb' }} size={50} />
        </Box>
      ) : news.length === 0 ? (
        <Typography sx={{ color: '#8b92b0' }}>No news available</Typography>
      ) : (
        <Grid container spacing={3} justifyContent="center">
          {news.map((article, i) => (
            <Grid item key={i}>
              <Card 
                sx={{ 
                  bgcolor: '#1a1f3a', 
                  borderRadius: 3, 
                  overflow: 'hidden',
                  width: 350,        // fixed width
                  height: 420,       // fixed height
                  display: 'flex',
                  flexDirection: 'column',
                  '&:hover': { transform: 'translateY(-3px)', transition: '0.2s' } 
                }}
              >
                <CardMedia
                  component="img"
                  height="200"               // fixed image height
                  image={article.cover_image || placeholderImage}
                  alt={article.title}
                />
                <CardContent sx={{ flexGrow: 1 }}>
                  <Typography sx={{ color: '#2563eb', fontWeight: 600, fontSize: '0.875rem' }}>
                    {article.user.name}
                  </Typography>
                  <Typography sx={{ color: 'white', fontWeight: 700, fontSize: '0.9375rem', mt: 1, overflow: 'hidden', textOverflow: 'ellipsis', display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical' }}>
                    <a href={article.url} target="_blank" rel="noopener noreferrer" style={{ color:'white', textDecoration:'none' }}>
                      {article.title}
                    </a>
                  </Typography>
                  <Typography sx={{ color: '#8b92b0', fontSize: '0.75rem', mt: 0.5 }}>
                    {formatDateTime(article.published_at)}
                  </Typography>
                  {article.description && (
                    <Typography sx={{ color:'#c0c0c0', fontSize:'0.8125rem', mt:1, overflow: 'hidden', textOverflow: 'ellipsis', display: '-webkit-box', WebkitLineClamp: 3, WebkitBoxOrient: 'vertical' }}>
                      {article.description}
                    </Typography>
                  )}
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>
      )}

      <style>{`
        @keyframes spin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }
      `}</style>
    </Box>
  );
};

export default News;
