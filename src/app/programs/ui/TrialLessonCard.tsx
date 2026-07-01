"use client"

import { Box, Typography } from "@mui/material"
import CheckCircleIcon from "@mui/icons-material/CheckCircle"
import {
  TRIAL_BANNER_TITLE,
  TRIAL_FORMAT_TITLE,
  TRIAL_FORMAT_TIME,
  TRIAL_FORMAT_PRICE,
  TRIAL_FEATURES_TITLE,
  TRIAL_FEATURE_DIAG,
  TRIAL_FEATURE_REPORT,
  TRIAL_FEATURE_PROGRAM,
  TRIAL_IMPORTANT_TITLE,
  TRIAL_IMPORTANT_LINE1,
  TRIAL_IMPORTANT_LINE2,
  TRIAL_SUCCESS_PREFIX,
  TRIAL_SUCCESS_BECOMES,
  TRIAL_SUCCESS_FREE,
  TRIAL_SUCCESS_CONDITION,
} from "../constants"

const PAPER_BG = "#faf5f0"

function DecorativeBanner() {
  return (
    <Box
      sx={{
        position: "relative",
        textAlign: "center",
        py: 2.5,
        "&::before, &::after": {
          content: '""',
          position: "absolute",
          left: { xs: "5%", sm: "10%" },
          right: { xs: "5%", sm: "10%" },
          height: "1px",
          bgcolor: "#7d1616",
        },
        "&::before": { top: 0 },
        "&::after": { bottom: 0 },
      }}
    >
      <Typography
        variant="h4"
        sx={{
          fontFamily: '"Times New Roman", Georgia, serif',
          fontWeight: 700,
          color: "#7d1616",
          letterSpacing: "0.05em",
          textTransform: "uppercase",
          fontSize: { xs: "1.5rem", sm: "2rem" },
        }}
      >
        {TRIAL_BANNER_TITLE}
      </Typography>
    </Box>
  )
}

function InfoSection() {
  return (
    <Box sx={{ textAlign: "center", mb: 2.5 }}>
      <Typography
        variant="subtitle1"
        sx={{ fontWeight: 700, color: "#7d1616", mb: 1.5 }}
      >
        {TRIAL_FORMAT_TITLE}
      </Typography>
      <Typography variant="body1" sx={{ color: "#120000" }}>
        {TRIAL_FORMAT_TIME}
      </Typography>
      <Typography variant="body1" sx={{ color: "#120000" }}>
        {TRIAL_FORMAT_PRICE}
      </Typography>
    </Box>
  )
}

function FeaturesSection() {
  return (
    <Box sx={{ textAlign: "center", mb: 2.5 }}>
      <Typography
        variant="subtitle1"
        sx={{ fontWeight: 700, color: "#7d1616", mb: 1.5 }}
      >
        {TRIAL_FEATURES_TITLE}
      </Typography>
      <Typography variant="body1" sx={{ color: "#120000" }}>
        {TRIAL_FEATURE_DIAG}
      </Typography>
      <Typography variant="body1" sx={{ color: "#120000" }}>
        {TRIAL_FEATURE_REPORT}
      </Typography>
      <Typography variant="body1" sx={{ color: "#120000" }}>
        {TRIAL_FEATURE_PROGRAM}
      </Typography>
    </Box>
  )
}

function ImportantSection() {
  return (
    <Box sx={{ textAlign: "center", mb: 2.5 }}>
      <Typography
        variant="subtitle1"
        sx={{ fontWeight: 700, color: "#7d1616", mb: 1 }}
      >
        {TRIAL_IMPORTANT_TITLE}
      </Typography>
      <Typography variant="body1" sx={{ color: "#120000" }}>
        {TRIAL_IMPORTANT_LINE1}
        <br />
        {TRIAL_IMPORTANT_LINE2}
      </Typography>
    </Box>
  )
}

function SuccessMessage() {
  return (
    <Box sx={{ textAlign: "center", mt: 3 }}>
      <CheckCircleIcon sx={{ fontSize: 48, color: "#2e7d32", mb: 1 }} />
      <Typography variant="body1" sx={{ color: "#120000" }}>
        {TRIAL_SUCCESS_PREFIX}
        <br />
        {TRIAL_SUCCESS_BECOMES}{" "}
        <Typography
          component="span"
          sx={{ fontWeight: 700, color: "#7d1616" }}
        >
          {TRIAL_SUCCESS_FREE}
        </Typography>
        ,
        <br />
        {TRIAL_SUCCESS_CONDITION}
      </Typography>
    </Box>
  )
}

export function TrialLessonCard() {
  return (
    <Box
      sx={{
        bgcolor: PAPER_BG,
        p: { xs: 2.5, sm: 3, md: 4 },
        width: "100%",
        maxWidth: 460,
        mx: "auto",
        boxShadow: "0 2px 12px rgba(0,0,0,0.06)",
        position: "relative",
        "&::before": {
          content: '""',
          position: "absolute",
          inset: 0,
          opacity: 0.03,
          backgroundImage:
            "repeating-linear-gradient(0deg, transparent, transparent 2px, #120000 2px, #120000 3px)",
          pointerEvents: "none",
        },
      }}
    >
      <DecorativeBanner />
      <Box sx={{ mt: { xs: 2, md: 3 } }}>
        <InfoSection />
        <FeaturesSection />
        <ImportantSection />
        <SuccessMessage />
      </Box>
    </Box>
  )
}
