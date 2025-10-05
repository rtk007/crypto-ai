import React from "react";
import {
  AppBar,
  Toolbar,
  Typography,
  Box,
  Button,
  Container,
  Card,
  CardContent,
  Avatar,
  Divider,
  Grid,
  IconButton,
  alpha,
} from "@mui/material";
import {
  Rocket,
  Security,
  TrendingUp,
  Twitter,
  LinkedIn,
  Facebook,
  Speed,
  AutoAwesome,
  ShowChart,
  AccountBalanceWallet,
  FormatQuote,
} from "@mui/icons-material";
import { useNavigate } from "react-router-dom";

const GetStarted = () => {
  const navigate = useNavigate();

  const features = [
    {
      icon: <Speed sx={{ fontSize: 48 }} />,
      title: "Real-Time Analysis",
      description: "Lightning-fast market data and insights powered by advanced AI algorithms",
    },
    {
      icon: <AutoAwesome sx={{ fontSize: 48 }} />,
      title: "AI Predictions",
      description: "Smart predictions based on machine learning and historical data patterns",
    },
    {
      icon: <ShowChart sx={{ fontSize: 48 }} />,
      title: "Market Trends",
      description: "Stay ahead with comprehensive trend analysis and market intelligence",
    },
    {
      icon: <Security sx={{ fontSize: 48 }} />,
      title: "Secure & Reliable",
      description: "Enterprise-grade security with 99.9% uptime guarantee",
    },
  ];

  const testimonials = [
    { name: "John Doe", role: "Day Trader", text: "Best crypto AI assistant I've ever used! The predictions are incredibly accurate." },
    { name: "Jane Smith", role: "Portfolio Manager", text: "Amazing insights and real-time analysis. Increased my returns by 40%." },
    { name: "Mike Johnson", role: "Crypto Investor", text: "Changed the way I trade crypto. The AI insights are game-changing." },
  ];


  return (
    <Box sx={{ bgcolor: "#0a1929", color: "#fff", minHeight: "100vh" }}>
      {/* Header */}
      <AppBar
        position="fixed"
        elevation={0}
        sx={{
          bgcolor: alpha("#0a1929", 0.9),
          backdropFilter: "blur(20px)",
          borderBottom: `1px solid ${alpha("#42a5f5", 0.1)}`,
        }}
      >
        <Toolbar sx={{ justifyContent: "space-between", py: 1 }}>
          <Box sx={{ display: "flex", alignItems: "center", gap: 1.5 }}>
            <Box
              component="img"
              src="https://i.pinimg.com/1200x/bc/f8/5f/bcf85f7482dddbd379f44a26949f2cb8.jpg"
              alt="CryptoTradeMate Logo"
              sx={{
                width: 40,
                height: 40,
                borderRadius: 2,
                objectFit: "cover",
              }}
            />
            <Typography
              variant="h6"
              fontWeight="bold"
              sx={{
                background: "linear-gradient(45deg, #42a5f5 30%, #64b5f6 90%)",
                backgroundClip: "text",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                letterSpacing: 0.5,
              }}
            >
              CryptoTradeMate
            </Typography>
          </Box>
          <Box sx={{ display: "flex", gap: 1, alignItems: "center" }}>
            <Button
              sx={{
                color: "#fff",
                textTransform: "none",
                "&:hover": { bgcolor: alpha("#42a5f5", 0.1) },
              }}
            >
              Features
            </Button>
            <Button
              sx={{
                color: "#fff",
                textTransform: "none",
                "&:hover": { bgcolor: alpha("#42a5f5", 0.1) },
              }}
            >
              Pricing
            </Button>
            <Button
              variant="contained"
              onClick={() => navigate("/signup")}
              sx={{
                background: "linear-gradient(45deg, #42a5f5 30%, #1976d2 90%)",
                boxShadow: `0 4px 20px ${alpha("#42a5f5", 0.4)}`,
                borderRadius: "20px",
                px: 3,
                textTransform: "none",
                "&:hover": {
                  background: "linear-gradient(45deg, #1976d2 30%, #42a5f5 90%)",
                  boxShadow: `0 6px 25px ${alpha("#42a5f5", 0.5)}`,
                },
              }}
            >
              Get Started
            </Button>
          </Box>
        </Toolbar>
      </AppBar>

      {/* Hero Section with Banner Image */}
      <Box
        sx={{
          position: "relative",
          minHeight: "100vh",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          textAlign: "center",
          pt: { xs: 12, md: 8 },
          pb: 8,
          px: 2,
          backgroundImage: "url('https://i.pinimg.com/1200x/0d/e2/41/0de241ad498dc908f116fc7d4d872a99.jpg')",
          backgroundSize: "cover",
          backgroundPosition: "center",
          backgroundRepeat: "no-repeat",
          "&::before": {
            content: '""',
            position: "absolute",
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            background: `linear-gradient(to bottom, ${alpha("#0a1929", 0.85)}, ${alpha("#0a1929", 0.7)})`,
            pointerEvents: "none",
          },
        }}
      >
        <Container maxWidth="lg" sx={{ position: "relative", zIndex: 1 }}>
         
          <Typography
            variant="h1"
            gutterBottom
            fontWeight="800"
            sx={{
              fontSize: { xs: "2.5rem", sm: "3.5rem", md: "4.5rem" },
              background: "linear-gradient(45deg, #fff 30%, #42a5f5 90%)",
              backgroundClip: "text",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              mb: 3,
              lineHeight: 1.2,
              textShadow: "0 0 40px rgba(66, 165, 245, 0.3)",
            }}
          >
            The Future of Crypto
            <br />
            Trading is Here
          </Typography>
          <Typography
            variant="h6"
            sx={{
              maxWidth: 700,
              mx: "auto",
              mb: 5,
              lineHeight: 1.8,
              color: alpha("#fff", 0.95),
              fontSize: { xs: "1rem", md: "1.25rem" },
              textShadow: "0 2px 10px rgba(0, 0, 0, 0.5)",
            }}
          >
            Harness the power of artificial intelligence to make smarter trading decisions.
            Real-time insights, predictive analytics, and automated strategies at your fingertips.
          </Typography>
          <Box sx={{ display: "flex", gap: 2, justifyContent: "center", flexWrap: "wrap", mb: 8 }}>
            <Button
              variant="contained"
              size="large"
              startIcon={<Rocket />}
              onClick={() => navigate("/signup")}
              sx={{
                background: "linear-gradient(45deg, #42a5f5 30%, #1976d2 90%)",
                boxShadow: `0 8px 30px ${alpha("#42a5f5", 0.5)}`,
                borderRadius: "30px",
                py: 1.5,
                px: 4,
                fontSize: "1.1rem",
                textTransform: "none",
                "&:hover": {
                  background: "linear-gradient(45deg, #1976d2 30%, #42a5f5 90%)",
                  transform: "translateY(-2px)",
                  boxShadow: `0 12px 40px ${alpha("#42a5f5", 0.6)}`,
                },
                transition: "all 0.3s ease",
              }}
            >
              Start Free Trial
            </Button>
            <Button
              variant="outlined"
              size="large"
              startIcon={<TrendingUp />}
              sx={{
                borderColor: alpha("#42a5f5", 0.6),
                color: "#42a5f5",
                borderRadius: "30px",
                py: 1.5,
                px: 4,
                fontSize: "1.1rem",
                borderWidth: 2,
                textTransform: "none",
                backdropFilter: "blur(10px)",
                bgcolor: alpha("#0a1929", 0.3),
                "&:hover": {
                  borderColor: "#42a5f5",
                  bgcolor: alpha("#42a5f5", 0.15),
                  borderWidth: 2,
                  transform: "translateY(-2px)",
                },
                transition: "all 0.3s ease",
              }}
            >
              View Demo
            </Button>
          </Box>

         
        </Container>
      </Box>

      {/* Features Section */}
      <Container maxWidth="xl" sx={{ py: 12 }}>
        <Box sx={{ textAlign: "center", mb: 8 }}>
          <Typography
            variant="h2"
            gutterBottom
            fontWeight="bold"
            sx={{
              fontSize: { xs: "2rem", md: "3rem" },
              background: "linear-gradient(45deg, #fff 30%, #42a5f5 90%)",
              backgroundClip: "text",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
            }}
          >
            Powerful Features
          </Typography>
          <Typography
            variant="h6"
            sx={{ color: alpha("#fff", 0.7), maxWidth: 600, mx: "auto" }}
          >
            Everything you need to dominate the crypto market
          </Typography>
        </Box>

        {/* Centered Features Cards */}
        <Box
          sx={{
            display: "flex",
            gap: 3,
            justifyContent: "center",
            flexWrap: "wrap",
            px: 2,
          }}
        >
          {features.map((feature, i) => (
            <Card
              key={i}
              sx={{
                width: 300,
                bgcolor: alpha("#0d2137", 0.8),
                borderRadius: 4,
                border: `1px solid ${alpha("#42a5f5", 0.2)}`,
                transition: "all 0.4s ease",
                position: "relative",
                overflow: "hidden",
                display: "flex",
                flexDirection: "column",
                "&:hover": {
                  transform: "translateY(-10px)",
                  boxShadow: `0 20px 60px ${alpha("#42a5f5", 0.3)}`,
                  border: `1px solid ${alpha("#42a5f5", 0.5)}`,
                  "& .feature-icon": {
                    transform: "scale(1.1) rotate(5deg)",
                  },
                },
                "&::before": {
                  content: '""',
                  position: "absolute",
                  top: 0,
                  left: 0,
                  right: 0,
                  height: "4px",
                  background: "linear-gradient(90deg, #42a5f5, #1976d2)",
                  opacity: 0,
                  transition: "opacity 0.4s ease",
                },
                "&:hover::before": {
                  opacity: 1,
                },
              }}
            >
              <CardContent sx={{ p: 4, flexGrow: 1, display: "flex", flexDirection: "column" }}>
                <Box
                  className="feature-icon"
                  sx={{
                    display: "inline-flex",
                    p: 2,
                    borderRadius: 3,
                    bgcolor: alpha("#42a5f5", 0.1),
                    color: "#42a5f5",
                    mb: 3,
                    transition: "all 0.4s ease",
                    width: "fit-content",
                  }}
                >
                  {feature.icon}
                </Box>
                <Typography
                  variant="h5"
                  gutterBottom
                  fontWeight="bold"
                  sx={{ color: "#fff", mb: 2, minHeight: 64 }}
                >
                  {feature.title}
                </Typography>
                <Typography variant="body1" sx={{ color: alpha("#fff", 0.7), lineHeight: 1.8, flexGrow: 1 }}>
                  {feature.description}
                </Typography>
              </CardContent>
            </Card>
          ))}
        </Box>
      </Container>

      {/* Testimonials */}
      <Box sx={{ bgcolor: alpha("#0d2137", 0.5), py: 12 }}>
        <Container maxWidth="xl">
          <Box sx={{ textAlign: "center", mb: 8 }}>
            <Typography
              variant="h2"
              gutterBottom
              fontWeight="bold"
              sx={{
                fontSize: { xs: "2rem", md: "3rem" },
                background: "linear-gradient(45deg, #fff 30%, #42a5f5 90%)",
                backgroundClip: "text",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
              }}
            >
              Trusted by Traders Worldwide
            </Typography>
            <Typography
              variant="h6"
              sx={{ color: alpha("#fff", 0.7) }}
            >
              See what our community has to say
            </Typography>
          </Box>

          {/* Single Row Grid for Testimonials */}
          <Box
            sx={{
              display: "flex",
              gap: 4,
              justifyContent: "center",
              flexWrap: { xs: "wrap", md: "nowrap" },
            }}
          >
            {testimonials.map((t, i) => (
              <Card
                key={i}
                sx={{
                  minWidth: 350,
                  maxWidth: 350,
                  minHeight: 320,
                  bgcolor: alpha("#0a1929", 0.8),
                  borderRadius: 4,
                  border: `1px solid ${alpha("#42a5f5", 0.2)}`,
                  transition: "all 0.4s ease",
                  position: "relative",
                  overflow: "hidden",
                  display: "flex",
                  flexDirection: "column",
                  "&:hover": {
                    transform: "translateY(-10px)",
                    boxShadow: `0 20px 60px ${alpha("#42a5f5", 0.3)}`,
                    border: `1px solid ${alpha("#42a5f5", 0.5)}`,
                  },
                }}
              >
                <CardContent sx={{ p: 4, flexGrow: 1, display: "flex", flexDirection: "column" }}>
                  <FormatQuote
                    sx={{
                      fontSize: 48,
                      color: alpha("#42a5f5", 0.3),
                      mb: 2,
                    }}
                  />
                  <Typography
                    variant="body1"
                    sx={{ mb: 3, color: alpha("#fff", 0.9), lineHeight: 1.8, flexGrow: 1, minHeight: 96 }}
                  >
                    {t.text}
                  </Typography>
                  <Divider sx={{ borderColor: alpha("#42a5f5", 0.2), mb: 3 }} />
                  <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
                    <Avatar
                      sx={{
                        bgcolor: alpha("#42a5f5", 0.2),
                        border: `2px solid ${alpha("#42a5f5", 0.5)}`,
                        width: 56,
                        height: 56,
                      }}
                    >
                      {t.name.charAt(0)}
                    </Avatar>
                    <Box>
                      <Typography variant="h6" sx={{ color: "#42a5f5", fontWeight: "bold" }}>
                        {t.name}
                      </Typography>
                      <Typography variant="body2" sx={{ color: alpha("#fff", 0.6) }}>
                        {t.role}
                      </Typography>
                    </Box>
                  </Box>
                </CardContent>
              </Card>
            ))}
          </Box>
        </Container>
      </Box>

      {/* CTA Section */}
      <Container sx={{ py: 12 }}>
        <Box
          sx={{
            textAlign: "center",
            p: { xs: 4, md: 8 },
            borderRadius: 6,
            background: `linear-gradient(135deg, ${alpha("#42a5f5", 0.1)} 0%, ${alpha("#1976d2", 0.05)} 100%)`,
            border: `2px solid ${alpha("#42a5f5", 0.3)}`,
            position: "relative",
            overflow: "hidden",
            "&::before": {
              content: '""',
              position: "absolute",
              top: "-50%",
              left: "-50%",
              width: "200%",
              height: "200%",
              background: `radial-gradient(circle, ${alpha("#42a5f5", 0.1)} 0%, transparent 70%)`,
              pointerEvents: "none",
            },
          }}
        >
          <AccountBalanceWallet sx={{ fontSize: 64, color: "#42a5f5", mb: 3, position: "relative", zIndex: 1 }} />
          <Typography
            variant="h3"
            gutterBottom
            fontWeight="bold"
            sx={{
              fontSize: { xs: "1.8rem", md: "2.5rem" },
              color: "#fff",
              position: "relative",
              zIndex: 1,
            }}
          >
            Ready to Transform Your Trading?
          </Typography>
          <Typography
            variant="h6"
            sx={{ mb: 4, color: alpha("#fff", 0.7), position: "relative", zIndex: 1 }}
          >
            Join thousands of traders using AI to maximize their profits
          </Typography>
          <Button
            variant="contained"
            size="large"
            startIcon={<Rocket />}
            onClick={() => navigate("/signup")}
            sx={{
              background: "linear-gradient(45deg, #42a5f5 30%, #1976d2 90%)",
              boxShadow: `0 8px 30px ${alpha("#42a5f5", 0.4)}`,
              borderRadius: "30px",
              py: 2,
              px: 5,
              fontSize: "1.2rem",
              position: "relative",
              zIndex: 1,
              textTransform: "none",
              "&:hover": {
                background: "linear-gradient(45deg, #1976d2 30%, #42a5f5 90%)",
                transform: "translateY(-2px)",
                boxShadow: `0 12px 40px ${alpha("#42a5f5", 0.5)}`,
              },
              transition: "all 0.3s ease",
            }}
          >
            Start Your Free Trial
          </Button>
        </Box>
      </Container>

      {/* Footer */}
      <Box
        sx={{
          bgcolor: alpha("#061320", 0.8),
          borderTop: `1px solid ${alpha("#42a5f5", 0.1)}`,
          py: 8,
        }}
      >
        <Container>
          <Grid container spacing={4} sx={{ mb: 4 }}>
            <Grid item xs={12} md={4}>
              <Box sx={{ display: "flex", alignItems: "center", gap: 1.5, mb: 2 }}>
                <Box
                  component="img"
                  src="https://i.pinimg.com/1200x/bc/f8/5f/bcf85f7482dddbd379f44a26949f2cb8.jpg"
                  alt="CryptoTradeMate Logo"
                  sx={{
                    width: 32,
                    height: 32,
                    borderRadius: 1,
                    objectFit: "cover",
                  }}
                />
                <Typography variant="h6" fontWeight="bold" color="#42a5f5">
                  CryptoTradeMate
                </Typography>
              </Box>
              <Typography variant="body2" sx={{ color: alpha("#fff", 0.6), mb: 3 }}>
                Empowering traders with intelligent insights and automated strategies for the crypto market.
              </Typography>
              <Box sx={{ display: "flex", gap: 1 }}>
                <IconButton
                  sx={{
                    color: alpha("#fff", 0.7),
                    bgcolor: alpha("#42a5f5", 0.1),
                    "&:hover": {
                      bgcolor: alpha("#42a5f5", 0.2),
                      color: "#42a5f5",
                    },
                  }}
                >
                  <Twitter />
                </IconButton>
                <IconButton
                  sx={{
                    color: alpha("#fff", 0.7),
                    bgcolor: alpha("#42a5f5", 0.1),
                    "&:hover": {
                      bgcolor: alpha("#42a5f5", 0.2),
                      color: "#42a5f5",
                    },
                  }}
                >
                  <LinkedIn />
                </IconButton>
                <IconButton
                  sx={{
                    color: alpha("#fff", 0.7),
                    bgcolor: alpha("#42a5f5", 0.1),
                    "&:hover": {
                      bgcolor: alpha("#42a5f5", 0.2),
                      color: "#42a5f5",
                    },
                  }}
                >
                  <Facebook />
                </IconButton>
              </Box>
            </Grid>

            <Grid item xs={12} sm={6} md={2}>
              <Typography variant="h6" color="#42a5f5" gutterBottom fontWeight="bold">
                Product
              </Typography>
              <Box sx={{ display: "flex", flexDirection: "column", gap: 1 }}>
                {["Features", "Pricing", "API", "Documentation"].map((item) => (
                  <Typography
                    key={item}
                    variant="body2"
                    sx={{
                      color: alpha("#fff", 0.6),
                      cursor: "pointer",
                      "&:hover": { color: "#42a5f5" },
                      transition: "color 0.3s ease",
                    }}
                  >
                    {item}
                  </Typography>
                ))}
              </Box>
            </Grid>

            <Grid item xs={12} sm={6} md={2}>
              <Typography variant="h6" color="#42a5f5" gutterBottom fontWeight="bold">
                Company
              </Typography>
              <Box sx={{ display: "flex", flexDirection: "column", gap: 1 }}>
                {["About", "Blog", "Careers", "Contact"].map((item) => (
                  <Typography
                    key={item}
                    variant="body2"
                    sx={{
                      color: alpha("#fff", 0.6),
                      cursor: "pointer",
                      "&:hover": { color: "#42a5f5" },
                      transition: "color 0.3s ease",
                    }}
                  >
                    {item}
                  </Typography>
                ))}
              </Box>
            </Grid>

            <Grid item xs={12} sm={6} md={2}>
              <Typography variant="h6" color="#42a5f5" gutterBottom fontWeight="bold">
                Resources
              </Typography>
              <Box sx={{ display: "flex", flexDirection: "column", gap: 1 }}>
                {["Help Center", "Tutorials", "Community", "Updates"].map((item) => (
                  <Typography
                    key={item}
                    variant="body2"
                    sx={{
                      color: alpha("#fff", 0.6),
                      cursor: "pointer",
                      "&:hover": { color: "#42a5f5" },
                      transition: "color 0.3s ease",
                    }}
                  >
                    {item}
                  </Typography>
                ))}
              </Box>
            </Grid>

            <Grid item xs={12} sm={6} md={2}>
              <Typography variant="h6" color="#42a5f5" gutterBottom fontWeight="bold">
                Legal
              </Typography>
              <Box sx={{ display: "flex", flexDirection: "column", gap: 1 }}>
                {["Privacy", "Terms", "Security", "Compliance"].map((item) => (
                  <Typography
                    key={item}
                    variant="body2"
                    sx={{
                      color: alpha("#fff", 0.6),
                      cursor: "pointer",
                      "&:hover": { color: "#42a5f5" },
                      transition: "color 0.3s ease",
                    }}
                  >
                    {item}
                  </Typography>
                ))}
              </Box>
            </Grid>
          </Grid>

          <Divider sx={{ borderColor: alpha("#42a5f5", 0.1), my: 4 }} />

          <Box
            sx={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              flexWrap: "wrap",
              gap: 2,
            }}
          >
            <Typography variant="body2" sx={{ color: alpha("#fff", 0.5) }}>
              © 2025 CryptoTradeMate. All rights reserved.
            </Typography>
            <Typography variant="body2" sx={{ color: alpha("#fff", 0.5) }}>
              Built with ❤️ for traders worldwide
            </Typography>
          </Box>
        </Container>
      </Box>
    </Box>
  );
};

export default GetStarted;