import React, { useState, useEffect } from "react";
import {
  Box,
  ListItemButton,
  Card,
  Typography,
  Avatar,
  IconButton,
  Chip,
  CircularProgress,
} from "@mui/material";
import {
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
  Area,
  ComposedChart,
} from "recharts";
import TrendingUpIcon from "@mui/icons-material/TrendingUp";
import StarBorderIcon from "@mui/icons-material/StarBorder";

const MarketStats = () => {
  const [coins, setCoins] = useState([]);
  const [selectedCoin, setSelectedCoin] = useState(null);
  const [chartData, setChartData] = useState([]);
  const [loading, setLoading] = useState(true);

  // Fetch top coins
  const fetchCoins = async () => {
    try {
      const res = await fetch(
        "https://api.coingecko.com/api/v3/coins/markets?vs_currency=usd&order=market_cap_desc&per_page=8&page=1&sparkline=false"
      );
      const data = await res.json();
      setCoins(data);
      setSelectedCoin(data[0]);
    } catch (err) {
      console.error("Error fetching coins:", err);
    }
  };

  // Fetch chart data for selected coin
  const fetchCoinChart = async (coinId) => {
    setLoading(true);
    try {
      const res = await fetch(
        `https://api.coingecko.com/api/v3/coins/${coinId}/market_chart?vs_currency=usd&days=30`
      );
      const data = await res.json();
      const formatted = data.prices.map(([timestamp, price]) => ({
        day: new Date(timestamp).getDate(),
        price,
      }));
      setChartData(formatted);
    } catch (err) {
      console.error("Error fetching chart:", err);
    }
    setLoading(false);
  };

  useEffect(() => {
    fetchCoins();
  }, []);

  useEffect(() => {
    if (selectedCoin) {
      fetchCoinChart(selectedCoin.id);
    }
  }, [selectedCoin]);

  const formatPrice = (price) =>
    price >= 1
      ? `$${price.toLocaleString(undefined, {
          minimumFractionDigits: 2,
          maximumFractionDigits: 2,
        })}`
      : `$${price.toFixed(6)}`;

  return (
    <Box
      sx={{
        display: "flex",
        height: "100%",
        width: "100%",
        bgcolor: "#0a0d1f",
        overflow: "hidden",
      }}
    >
      {/* Left panel */}
      <Box
        sx={{
          width: "300px",
          bgcolor: "#0f1535",
          borderRight: "1px solid #1f2745",
          display: "flex",
          flexDirection: "column",
          p: 2,
        }}
      >
        <Typography
          variant="h5"
          sx={{
            color: "#fff",
            mb: 2,
            fontWeight: 700,
            display: "flex",
            alignItems: "center",
            gap: 1,
          }}
        >
          <TrendingUpIcon sx={{ color: "#3b82f6" }} />
          Market Watch
        </Typography>

        <Box sx={{ flex: 1 }}>
          {coins.map((coin) => (
            <ListItemButton
              key={coin.id}
              onClick={() => setSelectedCoin(coin)}
              sx={{
                mb: 0.5,
                borderRadius: 1,
                bgcolor:
                  selectedCoin?.id === coin.id
                    ? "rgba(59, 130, 246, 0.1)"
                    : "transparent",
                transition: "all 0.2s",
                "&:hover": { bgcolor: "rgba(59, 130, 246, 0.05)" },
              }}
            >
              <Avatar src={coin.image} sx={{ mr: 2, width: 30, height: 30 }} />
              <Box sx={{ flex: 1 }}>
                <Box
                  sx={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                  }}
                >
                  <Typography sx={{ color: "white", fontWeight: 600 }}>
                    {coin.name}
                  </Typography>
                  <Chip
                    size="small"
                    label={`${coin.price_change_percentage_24h?.toFixed(2)}%`}
                    sx={{
                      bgcolor:
                        coin.price_change_percentage_24h > 0
                          ? "rgba(34, 197, 94, 0.2)"
                          : "rgba(239, 68, 68, 0.2)",
                      color:
                        coin.price_change_percentage_24h > 0
                          ? "#22c55e"
                          : "#ef4444",
                    }}
                  />
                </Box>
                <Typography sx={{ color: "#94a3b8", fontSize: "0.875rem" }}>
                  {formatPrice(coin.current_price)}
                </Typography>
              </Box>
            </ListItemButton>
          ))}
        </Box>
      </Box>

      {/* Right panel */}
      <Box
        sx={{
          flex: 1,
          p: 3,
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
        }}
      >
        {selectedCoin ? (
          <>
            {/* Header */}
            <Box
              sx={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                mb: 1,
              }}
            >
              <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
                <Avatar
                  src={selectedCoin.image}
                  sx={{ width: 50, height: 50 }}
                />
                <Box>
                  <Typography
                    variant="h4"
                    sx={{ color: "white", fontWeight: 700 }}
                  >
                    {selectedCoin.name}
                  </Typography>
                  <Typography sx={{ color: "#94a3b8" }}>
                    {selectedCoin.symbol.toUpperCase()}
                  </Typography>
                </Box>
              </Box>
              <IconButton sx={{ color: "#3b82f6" }}>
                <StarBorderIcon />
              </IconButton>
            </Box>

            {/* Stats cards */}
            <Box
              sx={{
                display: "grid",
                gridTemplateColumns: "repeat(4, 1fr)",
                gap: 2,
              }}
            >
              {[
                { label: "Price", value: formatPrice(selectedCoin.current_price) },
                {
                  label: "24h Change",
                  value: `${selectedCoin.price_change_percentage_24h?.toFixed(
                    2
                  )}%`,
                },
                {
                  label: "Market Cap",
                  value: `$${(
                    selectedCoin.market_cap / 1e9
                  ).toFixed(2)}B`,
                },
                {
                  label: "Volume",
                  value: `$${(selectedCoin.total_volume / 1e9).toFixed(2)}B`,
                },
              ].map((stat, i) => (
                <Card
                  key={i}
                  sx={{
                    bgcolor: "#131a36",
                    p: 1.5,
                    display: "flex",
                    flexDirection: "column",
                    justifyContent: "center",
                    alignItems: "center",
                  }}
                >
                  <Typography sx={{ color: "#94a3b8", fontSize: "0.875rem" }}>
                    {stat.label}
                  </Typography>
                  <Typography
                    sx={{
                      color: "white",
                      fontSize: "1.2rem",
                      fontWeight: 700,
                      mt: 0.5,
                    }}
                  >
                    {stat.value}
                  </Typography>
                </Card>
              ))}
            </Box>

            {/* Chart */}
            <Box sx={{ flex: 1, mt: 2 }}>
              {loading ? (
                <Box
                  sx={{
                    height: "100%",
                    display: "flex",
                    justifyContent: "center",
                    alignItems: "center",
                  }}
                >
                  <CircularProgress sx={{ color: "#3b82f6" }} />
                </Box>
              ) : (
                <Card
                  sx={{
                    bgcolor: "#131a36",
                    p: 2,
                    height: "100%",
                    display: "flex",
                    flexDirection: "column",
                  }}
                >
                  <Typography
                    variant="h6"
                    sx={{ color: "white", mb: 2, textAlign: "left" }}
                  >
                    30-Day Price History
                  </Typography>
                  <Box sx={{ flex: 1 }}>
                    <ResponsiveContainer width="100%" height="100%">
                      <ComposedChart data={chartData}>
                        <defs>
                          <linearGradient
                            id="colorPrice"
                            x1="0"
                            y1="0"
                            x2="0"
                            y2="1"
                          >
                            <stop
                              offset="5%"
                              stopColor="#3b82f6"
                              stopOpacity={0.2}
                            />
                            <stop
                              offset="95%"
                              stopColor="#3b82f6"
                              stopOpacity={0}
                            />
                          </linearGradient>
                        </defs>
                        <CartesianGrid
                          strokeDasharray="3 3"
                          stroke="#1f2937"
                        />
                        <XAxis dataKey="day" stroke="#94a3b8" />
                        <YAxis stroke="#94a3b8" />
                        <Tooltip
                          contentStyle={{
                            backgroundColor: "#1e293b",
                            border: "none",
                            borderRadius: 8,
                            color: "white",
                          }}
                          formatter={(value) => formatPrice(value)}
                        />
                        <Area
                          type="monotone"
                          dataKey="price"
                          stroke="#3b82f6"
                          fillOpacity={1}
                          fill="url(#colorPrice)"
                        />
                        <Line
                          type="monotone"
                          dataKey="price"
                          stroke="#60a5fa"
                          strokeWidth={2}
                          dot={false}
                        />
                      </ComposedChart>
                    </ResponsiveContainer>
                  </Box>
                </Card>
              )}
            </Box>
          </>
        ) : (
          <Typography sx={{ color: "white" }}>Loading...</Typography>
        )}
      </Box>
    </Box>
  );
};

export default MarketStats;
