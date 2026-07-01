"use client"

import { Box, Typography, Divider } from "@mui/material"
import {
  RULES_LOGO_TEXT,
  RULES_TITLE_LINE1,
  RULES_TITLE_LINE2,
  RULE_PROBNYE,
  RULE_PROBNYE_DESC1,
  RULE_PROBNYE_DESC2,
  RULE_OPLATA,
  RULE_OPLATA_DESC,
  RULE_OPLATA_LI1,
  RULE_OPLATA_LI2,
  RULE_OPLATA_LI3,
  RULE_VOZVRAT,
  RULE_VOZVRAT_DESC1,
  RULE_VOZVRAT_DESC2,
  RULE_PERENOS,
  RULE_PERENOS_DESC1,
  RULE_PERENOS_DESC2,
  RULE_PERENOS_DESC3,
  RULE_OPOZDANIE,
  RULE_OPOZDANIE_DESC1,
  RULE_OPOZDANIE_DESC2,
  RULE_DLITELNOST,
  RULE_DLITELNOST_DESC1,
  RULE_DLITELNOST_DESC2,
} from "../constants"

const PAPER_BG = "#faf5f0"

function Logo() {
  return (
    <Box
      sx={{
        width: { xs: 56, sm: 64 },
        height: { xs: 56, sm: 64 },
        borderRadius: "50%",
        bgcolor: "#7d1616",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        mx: "auto",
        mb: 2,
        color: "#ffffff",
        fontWeight: 700,
        fontSize: { xs: "0.65rem", sm: "0.75rem" },
        letterSpacing: "0.1em",
        lineHeight: 1.2,
        textAlign: "center",
        textTransform: "uppercase",
        boxShadow: "0 2px 8px rgba(125,22,22,0.2)",
      }}
    >
      {RULES_LOGO_TEXT}
    </Box>
  )
}

function Title() {
  return (
    <Typography
      variant="h5"
      sx={{
        fontWeight: 700,
        color: "#7d1616",
        textAlign: "center",
        mb: 3,
        fontSize: { xs: "1.1rem", sm: "1.35rem" },
      }}
    >
      {RULES_TITLE_LINE1}
      <br />
      {RULES_TITLE_LINE2}
    </Typography>
  )
}

const RULES = [
  {
    title: RULE_PROBNYE,
    desc: (
      <>
        {RULE_PROBNYE_DESC1}
        <br />
        {RULE_PROBNYE_DESC2}
      </>
    ),
  },
  {
    title: RULE_OPLATA,
    desc: (
      <>
        {RULE_OPLATA_DESC}
        <Box
          component="ul"
          sx={{
            mt: 0.5,
            mb: 0,
            pl: { xs: 1.5, sm: 2 },
            textAlign: "left",
            display: "inline-block",
          }}
        >
          <li>{RULE_OPLATA_LI1}</li>
          <li>{RULE_OPLATA_LI2}</li>
          <li>{RULE_OPLATA_LI3}</li>
        </Box>
      </>
    ),
  },
  {
    title: RULE_VOZVRAT,
    desc: (
      <>
        {RULE_VOZVRAT_DESC1}
        <br />
        {RULE_VOZVRAT_DESC2}
      </>
    ),
  },
  {
    title: RULE_PERENOS,
    desc: (
      <>
        {RULE_PERENOS_DESC1}
        <br />
        {RULE_PERENOS_DESC2}
        <br />
        {RULE_PERENOS_DESC3}
      </>
    ),
  },
  {
    title: RULE_OPOZDANIE,
    desc: (
      <>
        {RULE_OPOZDANIE_DESC1}
        <br />
        {RULE_OPOZDANIE_DESC2}
      </>
    ),
  },
  {
    title: RULE_DLITELNOST,
    desc: (
      <>
        {RULE_DLITELNOST_DESC1}
        <br />
        {RULE_DLITELNOST_DESC2}
      </>
    ),
  },
]

function RuleItem({
  title,
  desc,
  isLast,
}: {
  title: string
  desc: React.ReactNode
  isLast: boolean
}) {
  return (
    <Box sx={{ textAlign: "center", mb: isLast ? 0 : 2.5 }}>
      <Typography
        variant="subtitle2"
        sx={{
          fontWeight: 700,
          color: "#7d1616",
          mb: 0.5,
          fontSize: { xs: "0.8rem", sm: "0.9rem" },
          letterSpacing: "0.02em",
        }}
      >
        {title}
      </Typography>
      <Typography
        variant="body2"
        sx={{ color: "#120000", fontSize: { xs: "0.85rem", sm: "0.875rem" } }}
      >
        {desc}
      </Typography>
      {!isLast && (
        <Divider
          sx={{
            mt: 2,
            borderColor: "rgba(125,22,22,0.15)",
            maxWidth: 200,
            mx: "auto",
          }}
        />
      )}
    </Box>
  )
}

export function StudyRulesCard() {
  return (
    <Box
      sx={{
        bgcolor: PAPER_BG,
        p: { xs: 2.5, sm: 3, md: 4 },
        width: "100%",
        maxWidth: 500,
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
      <Logo />
      <Title />
      {RULES.map((rule, i) => (
        <RuleItem key={i} title={rule.title} desc={rule.desc} isLast={i === RULES.length - 1} />
      ))}
    </Box>
  )
}
