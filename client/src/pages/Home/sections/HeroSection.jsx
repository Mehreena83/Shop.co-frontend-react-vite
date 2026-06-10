import { Box, Typography, Button, Grid } from "@mui/material";
import { useNavigate } from "react-router-dom";
import herosImage from "../../../assets/herosection.jpg";

export default function HeroSection() {
  const navigate = useNavigate();

  return (
    <Box
      sx={{
        minHeight: "100vh",
        background:
          "linear-gradient(135deg,#f8f8f8 0%,#efefef 50%,#f8f8f8 100%)",
        px: {
          xs: 2,
          sm: 4,
          md: 8,
        },
        py: {
          xs: 4,
          md: 0,
        },
        position: "relative",
        overflow: "hidden",
        display: "flex",
        alignItems: "center",
      }}
    >
      <Grid container alignItems="center">
        {/* LEFT CONTENT */}
        <Grid item xs={12} md={5}>
          <Box
            sx={{
              animation: "fadeUp 1s ease",
              "@keyframes fadeUp": {
                from: {
                  opacity: 0,
                  transform: "translateY(30px)",
                },
                to: {
                  opacity: 1,
                  transform: "translateY(0)",
                },
              },
            }}
          >
            <Box
              sx={{
                display: "inline-flex",
                alignItems: "center",
                gap: 1.5,
                mb: 2.5,
                px: 2,
                py: 1,
                borderRadius: "999px",
                backgroundColor: "rgba(0,0,0,0.04)",
                border: "1px solid rgba(0,0,0,0.08)",
                mt: 3,
              }}
            >
              <Box
                sx={{
                  width: "8px",
                  height: "8px",
                  borderRadius: "50%",
                  backgroundColor: "#000",
                }}
              />

              <Typography
                sx={{
                  fontSize: "13px",
                  fontWeight: 700,
                  letterSpacing: "4px",
                  color: "#555",
                  textTransform: "uppercase",
                }}
              >
                New Collection 2026
              </Typography>
            </Box>

            <Typography
              sx={{
                fontSize: {
                  xs: "42px",
                  sm: "58px",
                  md: "76px",
                },
                fontWeight: 900,
                lineHeight: 0.95,
                letterSpacing: "-3px",
                textAlign: {
                  xs: "center",
                  md: "left",
                },
              }}
            >
              FIND CLOTHES
              <br />
              THAT MATCHES
              <br />
              YOUR STYLE
            </Typography>

            <Typography
              sx={{
                mt: 3,
                color: "#666",
                maxWidth: "520px",
                fontSize: "15px",
                lineHeight: 1.8,
                mx: {
                  xs: "auto",
                  md: 0,
                },
                textAlign: {
                  xs: "center",
                  md: "left",
                },
              }}
            >
              Browse through our diverse range of meticulously crafted garments,
              designed to bring out your individuality and cater to your sense
              of style.
            </Typography>

            <Box
              sx={{
                display: "flex",
                justifyContent: {
                  xs: "center",
                  md: "flex-start",
                },
              }}
            >
              <Button
                onClick={() => navigate("/shop")}
                sx={{
                  mt: 4,
                  width: "220px",
                  height: "56px",
                  borderRadius: "999px",
                  backgroundColor: "#000",
                  color: "#fff",
                  fontSize: "16px",
                  fontWeight: 600,
                  textTransform: "none",
                  transition: ".3s",

                  "&:hover": {
                    backgroundColor: "#111",
                    transform: "translateY(-4px)",
                    boxShadow: "0 15px 30px rgba(0,0,0,.15)",
                  },
                }}
              >
                Shop Now →
              </Button>
            </Box>

            {/* STATS */}
            <Box
              sx={{
                mt: 7,
                display: "flex",
                justifyContent: {
                  xs: "center",
                  md: "flex-start",
                },
                flexWrap: "wrap",
                gap: {
                  xs: 4,
                  md: 0,
                },
                textAlign: {
                  xs: "center",
                  md: "left",
                },
              }}
            >
              <Box>
                <Typography
                  sx={{
                    fontSize: {
                      xs: "32px",
                      md: "42px",
                    },
                    fontWeight: 900,
                  }}
                >
                  200+
                </Typography>

                <Typography color="#777" fontSize="14px">
                  International Brands
                </Typography>
              </Box>

              <Box
                sx={{
                  width: "1px",
                  height: "50px",
                  backgroundColor: "#ddd",
                  mx: 4,
                  display: {
                    xs: "none",
                    md: "block",
                  },
                }}
              />

              <Box>
                <Typography
                  sx={{
                    fontSize: {
                      xs: "32px",
                      md: "42px",
                    },
                    fontWeight: 900,
                  }}
                >
                  2,000+
                </Typography>

                <Typography color="#777" fontSize="14px">
                  High-Quality Products
                </Typography>
              </Box>

              <Box
                sx={{
                  width: "1px",
                  height: "50px",
                  backgroundColor: "#ddd",
                  mx: 4,
                  display: {
                    xs: "none",
                    md: "block",
                  },
                }}
              />

              <Box>
                <Typography
                  sx={{
                    fontSize: {
                      xs: "32px",
                      md: "42px",
                    },
                    fontWeight: 900,
                  }}
                >
                  30,000+
                </Typography>

                <Typography color="#777" fontSize="14px">
                  Happy Customers
                </Typography>
              </Box>
            </Box>
          </Box>
        </Grid>

        {/* RIGHT IMAGE */}
        <Grid item xs={12} md={7}>
          <Box
            sx={{
              position: "relative",
              height: {
                xs: "450px",
                md: "800px",
              },
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
            }}
          >
            {/* Glow Effect */}
            <Box
              sx={{
                position: "absolute",
                width: {
                  xs: "300px",
                  md: "550px",
                },
                height: {
                  xs: "300px",
                  md: "550px",
                },
                borderRadius: "50%",
                background:
                  "radial-gradient(circle, rgba(0,0,0,0.08), transparent 70%)",
                zIndex: 0,
              }}
            />

            <Box
              component="img"
              src={herosImage}
              alt="hero"
              sx={{
                width: "100%",
                maxWidth: "800px",
                height: "100%",
                objectFit: "contain",
                zIndex: 1,

              }}
            />

            {/* BIG STAR */}
            <Box
              sx={{
                position: "absolute",
                top: "12%",
                right: "6%",
                fontSize: {
                  xs: "50px",
                  md: "80px",
                },
                lineHeight: 1,
                color: "#000",
                zIndex: 2,
                animation: "float 4s ease-in-out infinite",

                "@keyframes float": {
                  "0%": {
                    transform: "translateY(0px)",
                  },
                  "50%": {
                    transform: "translateY(-10px)",
                  },
                  "100%": {
                    transform: "translateY(0px)",
                  },
                },
              }}
            >
              ✦
            </Box>

            {/* SMALL STAR */}
            <Box
              sx={{
                position: "absolute",
                top: "35%",
                left: "8%",
                fontSize: {
                  xs: "25px",
                  md: "40px",
                },
                lineHeight: 1,
                color: "#000",
                zIndex: 2,
                animation: "float 3s ease-in-out infinite",
              }}
            >
              ✦
            </Box>
          </Box>
        </Grid>
      </Grid>
    </Box>
  );
}
