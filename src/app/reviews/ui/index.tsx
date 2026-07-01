"use client"

import { Box, Container, Typography } from "@mui/material"
import { PAGE_TITLE, PAGE_DESCRIPTION, REVIEWS } from "../constants"
import { ReviewCard } from "./ReviewCard"

export function ReviewsPage() {
  return (
    <>
      <Box sx={{ py: { xs: 4, md: 10 }, bgcolor: "#f9f5f5", textAlign: "center" }}>
        <Container maxWidth="lg">
          <Typography
            variant="h3"
            sx={{
              fontWeight: 700,
              color: "#120000",
              mb: 1.5,
              fontSize: { xs: "1.5rem", sm: "1.75rem", md: "2.5rem" },
            }}
          >
            {PAGE_TITLE}
          </Typography>
          <Typography
            variant="body1"
            color="text.secondary"
            sx={{ maxWidth: 640, mx: "auto" }}
          >
            {PAGE_DESCRIPTION}
          </Typography>
        </Container>
      </Box>

      <Box sx={{ py: { xs: 4, md: 10 }, bgcolor: "#ffffff" }}>
        <Container maxWidth="lg">
          <Box
            sx={{
              display: "flex",
              flexWrap: "wrap",
              gap: 3,
              justifyContent: "center",
            }}
          >
            {REVIEWS.map((review, i) => (
              <Box
                key={i}
                sx={{
                  width: { xs: "100%", sm: "calc(50% - 12px)", lg: "calc(25% - 18px)" },
                  minWidth: { xs: 0, sm: 280 },
                }}
              >
                <ReviewCard review={review} index={i} />
              </Box>
            ))}
          </Box>
        </Container>
      </Box>
    </>
  )
}
