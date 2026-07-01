"use client"

import { Container, Typography } from "@mui/material"
import { PAGE_TITLE, PAGE_DESCRIPTION } from "../constants"

export function MaterialsPage() {
  return (
    <Container maxWidth="lg" sx={{ py: { xs: 3, md: 8 } }}>
      <Typography
        variant="h3"
        sx={{
          fontWeight: 700,
          mb: 3,
          color: "#120000",
          fontSize: { xs: "1.5rem", md: "2.5rem" },
        }}
      >
        {PAGE_TITLE}
      </Typography>
      <Typography variant="body1" color="text.secondary" sx={{ maxWidth: 720, mb: 4 }}>
        {PAGE_DESCRIPTION}
      </Typography>
    </Container>
  )
}
