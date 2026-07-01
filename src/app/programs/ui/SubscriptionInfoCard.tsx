"use client"

import { Box, Typography } from "@mui/material"
import {
  SUB_RIBBON_TITLE,
  SUB_DURATION_LABEL,
  SUB_DURATION_VALUE,
  SUB_EXTRA_DAYS,
  SUB_EXPIRY_LABEL,
  SUB_EXPIRY_BURN,
  SUB_EXPIRY_INVALID,
} from "../constants"

const PAPER_BG = "#faf5f0"

function BackgroundDecoration() {
  return (
    <Box
      sx={{
        position: "absolute",
        inset: 0,
        overflow: "hidden",
        pointerEvents: "none",
        zIndex: 0,
      }}
    >
      <Box
        sx={{
          position: "absolute",
          top: "10%",
          left: "-20%",
          width: "140%",
          height: "30%",
          borderBottom: "2px solid #7d1616",
          borderRadius: "50%",
          opacity: 0.1,
          transform: "rotate(-5deg)",
        }}
      />
      <Box
        sx={{
          position: "absolute",
          bottom: "15%",
          right: "-25%",
          width: "150%",
          height: "35%",
          borderTop: "2px solid #7d1616",
          borderRadius: "50%",
          opacity: 0.08,
          transform: "rotate(8deg)",
        }}
      />
      <Box
        sx={{
          position: "absolute",
          top: "40%",
          left: "-30%",
          width: "160%",
          height: "20%",
          borderBottom: "1px solid #7d1616",
          borderRadius: "50%",
          opacity: 0.06,
          transform: "rotate(-12deg)",
        }}
      />
    </Box>
  )
}

function RibbonTitle() {
  return (
    <Box
      sx={{
        position: "relative",
        zIndex: 1,
        display: "inline-block",
        bgcolor: "#7d1616",
        color: "#ffffff",
        px: { xs: 3, sm: 4 },
        py: { xs: 1.25, sm: 1.5 },
        mb: { xs: 3, md: 4 },
        mx: "auto",
        textAlign: "center",
        "&::after": {
          content: '""',
          position: "absolute",
          top: 0,
          right: { xs: -10, sm: -12 },
          width: 0,
          height: 0,
          borderTop: { xs: "22px solid transparent", sm: "24px solid transparent" },
          borderBottom: { xs: "22px solid transparent", sm: "24px solid transparent" },
          borderLeft: { xs: "10px solid #5f1010", sm: "12px solid #5f1010" },
        },
        "&::before": {
          content: '""',
          position: "absolute",
          top: 0,
          left: { xs: -10, sm: -12 },
          width: 0,
          height: 0,
          borderTop: { xs: "22px solid transparent", sm: "24px solid transparent" },
          borderBottom: { xs: "22px solid transparent", sm: "24px solid transparent" },
          borderRight: { xs: "10px solid #5f1010", sm: "12px solid #5f1010" },
        },
      }}
    >
      <Typography
        variant="h5"
        sx={{
          fontWeight: 800,
          letterSpacing: "0.15em",
          fontSize: { xs: "1rem", sm: "1.15rem" },
        }}
      >
        {SUB_RIBBON_TITLE}
      </Typography>
    </Box>
  )
}

export function SubscriptionInfoCard() {
  return (
    <Box
      sx={{
        bgcolor: PAPER_BG,
        p: { xs: 2.5, sm: 3, md: 4 },
        pt: { xs: 3, sm: 4, md: 5 },
        width: "100%",
        maxWidth: 460,
        mx: "auto",
        boxShadow: "0 2px 12px rgba(0,0,0,0.06)",
        position: "relative",
        textAlign: "center",
        overflow: "hidden",
        "&::before": {
          content: '""',
          position: "absolute",
          inset: 0,
          opacity: 0.03,
          backgroundImage:
            "repeating-linear-gradient(0deg, transparent, transparent 2px, #120000 2px, #120000 3px)",
          pointerEvents: "none",
          zIndex: 1,
        },
      }}
    >
      <BackgroundDecoration />
      <Box sx={{ position: "relative", zIndex: 2 }}>
        <RibbonTitle />
        <Typography
          variant="body1"
          sx={{
            color: "#120000",
            fontSize: { xs: "0.875rem", sm: "0.95rem" },
            maxWidth: { xs: "100%", sm: 360 },
            mx: "auto",
          }}
        >
          {SUB_DURATION_LABEL}
        </Typography>
        <Typography
          variant="h3"
          sx={{
            fontWeight: 700,
            color: "#7d1616",
            my: 1.5,
            fontSize: { xs: "1.75rem", sm: "2rem", md: "2.5rem" },
          }}
        >
          {SUB_DURATION_VALUE}
        </Typography>
        <Typography
          variant="body1"
          sx={{
            color: "#120000",
            fontSize: { xs: "0.875rem", sm: "0.95rem" },
            mb: { xs: 3, md: 4 },
          }}
        >
          {SUB_EXTRA_DAYS}
        </Typography>
        <Box
          sx={{
            borderTop: "1px solid rgba(125,22,22,0.2)",
            pt: { xs: 2, md: 3 },
            maxWidth: { xs: "100%", sm: 320 },
            mx: "auto",
          }}
        >
          <Typography
            variant="body1"
            sx={{
              color: "#120000",
              fontSize: { xs: "0.875rem", sm: "0.95rem" },
            }}
          >
            {SUB_EXPIRY_LABEL}
          </Typography>
          <Typography
            variant="body1"
            sx={{
              fontWeight: 700,
              color: "#7d1616",
              fontSize: { xs: "0.9rem", sm: "1rem" },
            }}
          >
            {SUB_EXPIRY_BURN}
          </Typography>
          <Typography
            variant="body1"
            sx={{
              color: "#120000",
              fontSize: { xs: "0.875rem", sm: "0.95rem" },
            }}
          >
            {SUB_EXPIRY_INVALID}
          </Typography>
        </Box>
      </Box>
    </Box>
  )
}
