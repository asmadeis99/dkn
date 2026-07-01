"use client"

import { Box, Typography, Rating } from "@mui/material"
import FormatQuoteIcon from "@mui/icons-material/FormatQuote"
import type { Review } from "../model"

export function ReviewCard({ review }: { review: Review; index: number }) {
  return (
    <Box
      sx={{
        bgcolor: "#ffffff",
        borderRadius: 3,
        p: { xs: 2.5, sm: 3 },
        boxShadow: "0 4px 20px rgba(125,22,22,0.1)",
        transition: "transform 0.2s, box-shadow 0.2s",
        "&:hover": {
          transform: "translateY(-4px)",
          boxShadow: "0 8px 30px rgba(125,22,22,0.15)",
        },
        display: "flex",
        flexDirection: "column",
        position: "relative",
        overflow: "hidden",
        height: "100%",
      }}
    >
      <FormatQuoteIcon
        sx={{
          position: "absolute",
          top: 8,
          right: 12,
          fontSize: { xs: "2.5rem", sm: "3rem" },
          color: "rgba(125,22,22,0.08)",
          transform: "rotate(180deg)",
        }}
      />

      <Box sx={{ display: "flex", alignItems: "center", mb: 2, gap: 1.5 }}>
        <Box
          sx={{
            width: { xs: 40, sm: 48 },
            height: { xs: 40, sm: 48 },
            borderRadius: "50%",
            bgcolor: "#7d1616",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            color: "#ffffff",
            fontWeight: 700,
            fontSize: { xs: "0.8rem", sm: "0.9rem" },
            flexShrink: 0,
          }}
        >
          {review.initials}
        </Box>
        <Box sx={{ minWidth: 0 }}>
          <Typography
            variant="subtitle2"
            sx={{ fontWeight: 700, color: "#120000", fontSize: { xs: "0.85rem", sm: "0.875rem" } }}
          >
            {review.name}
          </Typography>
          <Rating
            value={review.rating}
            readOnly
            size="small"
            sx={{
              "& .MuiRating-iconFilled": { color: "#7d1616" },
            }}
          />
        </Box>
      </Box>

      <Typography
        variant="body2"
        sx={{
          color: "text.secondary",
          flexGrow: 1,
          mb: 1.5,
          fontStyle: "italic",
          fontSize: { xs: "0.85rem", sm: "0.875rem" },
        }}
      >
        "{review.text}"
      </Typography>

      <Typography
        variant="caption"
        sx={{
          color: "rgba(18,0,0,0.4)",
          textAlign: "right",
        }}
      >
        {review.date}
      </Typography>
    </Box>
  )
}
