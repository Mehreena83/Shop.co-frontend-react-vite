import { Box, Typography } from "@mui/material";

const brands = [
  {
    name: "VERSACE",
    style: {
      fontFamily: "Arial, sans-serif",
      fontWeight: 500,
      letterSpacing: "1px",
    },
  },
  {
    name: "ZARA",
    style: {
      fontFamily: "'Times New Roman', serif",
      fontWeight: 700,
      letterSpacing: "-1px",
    },
  },
  {
    name: "GUCCI",
    style: {
      fontFamily: "'Georgia', serif",
      fontWeight: 500,
      letterSpacing: "2px",
    },
  },
  {
    name: "PRADA",
    style: {
      fontFamily: "'Times New Roman', serif",
      fontWeight: 700,
      letterSpacing: "3px",
    },
  },
  {
    name: "Calvin Klein",
    style: {
      fontFamily: "Helvetica, Arial, sans-serif",
      fontWeight: 300,
      letterSpacing: "0px",
    },
  },
];

export default function BrandStrip() {
  return (
    <Box
      sx={{
        position: "relative",
        bgcolor: "#000",
        py: 3.5,
        overflow: "hidden",
      }}
    >
      {/* Left Fade */}
      <Box
        sx={{
          position: "absolute",
          left: 0,
          top: 0,
          width: "120px",
          height: "100%",
          zIndex: 2,
          background: "linear-gradient(to right, #000 0%, transparent 100%)",
        }}
      />

      {/* Right Fade */}
      <Box
        sx={{
          position: "absolute",
          right: 0,
          top: 0,
          width: "120px",
          height: "100%",
          zIndex: 2,
          background: "linear-gradient(to left, #000 0%, transparent 100%)",
        }}
      />

      <Box
        sx={{
          display: "flex",
          width: "max-content",
          animation: "marquee 22s linear infinite",

          "@keyframes marquee": {
            from: {
              transform: "translateX(0)",
            },
            to: {
              transform: "translateX(-50%)",
            },
          },

          "&:hover": {
            animationPlayState: "paused",
          },
        }}
      >
        {[...brands, ...brands].map((brand, index) => (
          <Box
            key={index}
            sx={{
              display: "flex",
              alignItems: "center",
            }}
          >
            <Typography
              sx={{
                color: "rgba(255,255,255,0.9)",
                fontSize: {
                  xs: "24px",
                  md: "36px",
                },
                whiteSpace: "nowrap",
                transition: "0.3s",
                px: { xs: 4, md: 6 },

                "&:hover": {
                  color: "#fff",
                  transform: "translateY(-2px)",
                },

                ...brand.style,
              }}
            >
              {brand.name}
            </Typography>

            <Typography
              sx={{
                color: "rgba(255,255,255,0.2)",
                fontSize: "24px",
              }}
            >
              •
            </Typography>
          </Box>
        ))}
      </Box>
    </Box>
  );
}
